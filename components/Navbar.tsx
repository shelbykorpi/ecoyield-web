"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Linkedin } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

interface NavItemProps {
  text: string;
  href: string;
  isContact?: boolean;
  isMobile?: boolean;
  onClick?: () => void;
}

const NavItem = ({ text, href, isContact, isMobile, onClick }: NavItemProps) => (
  <Link
    href={href}
    onClick={onClick}
    className={
      isContact
        ? "bg-brand-blue text-brand-cream px-5 py-2 rounded-md hover:bg-brand-sage transition-colors duration-300 text-sm font-medium tracking-wide"
        : `group relative px-3 py-2 ${isMobile ? "w-full text-center" : ""}`
    }
  >
    {!isContact ? (
      <>
        <span
          className={`text-sm font-light tracking-widest ${
            isMobile
              ? "text-brand-sage"
              : "text-brand-cream/60 group-hover:text-brand-cream"
          }`}
        >
          {text}
        </span>
        <span className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-sage/40 to-transparent group-hover:via-brand-sage/80" />
      </>
    ) : (
      text
    )}
  </Link>
);

const SocialLinks = () => (
  <div className="flex space-x-6">
    <a
      href="https://x.com/ecoyieldai"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow EcoYield on X"
      className="text-brand-sage/60 hover:text-brand-sage transition-colors duration-300"
    >
      <FaXTwitter className="w-5 h-5" />
    </a>
    <a
      href="https://www.linkedin.com/company/ecoyield-ai"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow EcoYield on LinkedIn"
      className="text-brand-sage/60 hover:text-brand-sage transition-colors duration-300"
    >
      <Linkedin className="w-5 h-5" />
    </a>
  </div>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { text: "PLATFORM", href: "/platform" },
    { text: "USE CASES", href: "/use-cases" },
    { text: "SECURITY", href: "/security" },
    { text: "PILOT", href: "/pilot" },
    { text: "BLOG", href: "/blog" },
    { text: "ABOUT", href: "/about" },
    { text: "CONTACT", href: "/contact", isContact: true },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-4 md:px-8 py-3 bg-brand-navy/80 backdrop-blur-md border-b border-brand-charcoal/40">
      <div className="max-w-7xl mx-auto">
        <div className="hidden md:flex justify-between items-center">
          <Link href="/" className="cursor-pointer text-brand-sage font-semibold tracking-wider text-lg">
            EcoYield<span className="text-brand-cream/80">.ai</span>
          </Link>
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <NavItem key={item.text} {...item} />
            ))}
          </div>
        </div>

        <div className="flex md:hidden justify-between items-center relative z-50">
          <Link href="/" className="text-brand-sage font-semibold tracking-wider text-lg">
            EcoYield<span className="text-brand-cream/80">.ai</span>
          </Link>
          <button
            className="p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? (
              <X className="h-6 w-6 text-brand-sage" />
            ) : (
              <Menu className="h-6 w-6 text-brand-sage" />
            )}
          </button>
        </div>

        <div
          className={`md:hidden fixed left-0 right-0 bottom-0 bg-brand-navy transition-all duration-300 ease-in-out flex flex-col z-40 ${
            isOpen ? "top-16 opacity-100 pointer-events-auto" : "-top-full opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex-grow flex flex-col items-center justify-center p-4 space-y-6">
            {navItems.map((item) => (
              <NavItem
                key={item.text}
                {...item}
                isMobile
                onClick={() => setIsOpen(false)}
              />
            ))}
          </div>
          <div className="p-8 flex flex-col items-center space-y-6">
            <SocialLinks />
          </div>
        </div>
      </div>
    </nav>
  );
}
