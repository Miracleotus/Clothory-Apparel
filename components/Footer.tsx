import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-8 px-8 border-t border-white/10 mt-12 bg-brand-charcoal font-body">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="text-sm text-brand-gray">
          &copy; {new Date().getFullYear()} Clothory Apparel
        </div>
        <div className="space-x-6 mt-4 md:mt-0 flex items-center">
          <Link href="/privacy" className="text-sm text-brand-gray hover:text-brand-pink transition-colors">Privacy</Link>
          <Link href="/terms" className="text-sm text-brand-gray hover:text-brand-pink transition-colors">Terms</Link>
          <Link href="/refund" className="text-sm text-brand-gray hover:text-brand-pink transition-colors">Refund Policy</Link>
          <Link href="/shipping" className="text-sm text-brand-gray hover:text-brand-pink transition-colors">Shipping</Link>
          <Link href="/contact" className="text-sm text-brand-gray hover:text-brand-pink transition-colors">Contact</Link>
        </div>
      </div>
    </footer>
  );
}