"use client";

import { PropsWithChildren, useEffect, useRef, useState } from "react";

interface Dimensions {
  width: number;
  height: number;
}

interface MousePosition {
  x: number;
  y: number;
}

export default function DarkGridBackground({ children }: PropsWithChildren) {
  const [dimensions, setDimensions] = useState<Dimensions>({ width: 0, height: 0 });
  const [mouse, setMouse] = useState<MousePosition>({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const rafRef = useRef<number>(0);

  const gridSize = 60;
  const cols = Math.ceil((dimensions.width || 0) / gridSize);
  const rows = Math.ceil((dimensions.height || 0) / gridSize);

  useEffect(() => {
    setMounted(true);
    const update = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!dimensions.width) return;
    let t = 0;
    const animate = () => {
      t += 0.005;
      setMouse({
        x: dimensions.width / 2 + Math.cos(t) * dimensions.width * 0.3,
        y: dimensions.height / 2 + Math.sin(t * 0.7) * dimensions.height * 0.3,
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [dimensions]);

  if (!mounted) {
    return (
      <div className="relative min-h-screen w-full bg-brand-navy">
        <div className="relative z-10">{children}</div>
      </div>
    );
  }

  const distance = (x1: number, y1: number, x2: number, y2: number) =>
    Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

  return (
    <div
      className="relative min-h-screen w-full bg-brand-navy overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/0 via-brand-navy/10 to-brand-navy/20 pointer-events-none" />

      <div className="absolute inset-0">
        <svg
          width="100%"
          height="100%"
          className="[mask-image:radial-gradient(circle_at_center,white,transparent)]"
        >
          {Array.from({ length: rows }).map((_, row) =>
            Array.from({ length: cols }).map((_, col) => {
              const x = col * gridSize;
              const y = row * gridSize;
              const d = distance(x + gridSize / 2, y + gridSize / 2, mouse.x, mouse.y);
              const opacity = Math.max(0, 1 - d / 180);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width={gridSize - 2}
                  height={gridSize - 2}
                  fill={`rgba(122, 155, 118, ${opacity * 0.18})`}
                  stroke="rgba(96, 125, 148, 0.08)"
                  strokeWidth="1"
                  className="transition-all duration-300"
                />
              );
            })
          )}
        </svg>
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(10,15,20,0) 0%, rgba(10,15,20,0.85) 80%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
