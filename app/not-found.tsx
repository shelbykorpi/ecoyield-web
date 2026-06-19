import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="relative bg-brand-navy min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-brand-sage text-7xl font-bold mb-4">404</div>
          <h1 className="text-2xl md:text-3xl font-bold text-brand-cream mb-4">
            That field is fallow
          </h1>
          <p className="text-brand-cream/60 mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-brand-blue text-brand-cream rounded-lg hover:bg-brand-sage transition-colors font-medium"
          >
            Back to home
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
