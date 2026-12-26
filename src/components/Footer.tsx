import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/next_gen_logo.svg" alt="NextGen" width={54} height={54} className="h-12 w-12 rounded-lg bg-white object-contain p-1" />
            <div><p className="font-extrabold">NEXT GEN</p><p className="text-xs tracking-[0.14em] text-blue-400">SMART FILM & LED</p></div>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300">Smart glass privacy and advanced LED display solutions for modern residential, commercial and industrial spaces.</p>
        </div>
        <div>
          <h3 className="footer-heading">Quick links</h3>
          <div className="footer-links">
            <Link href="/">Home</Link><Link href="/#about">About Us</Link><Link href="/#products">Products</Link><Link href="/#contact">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-heading">Our products</h3>
          <div className="footer-links">
            <Link href="/products/switchable-smart-film">Switchable Smart Film</Link>
            <Link href="/products/transparent-led-display">Transparent LED Display</Link>
            <Link href="/products/utd-projection-film">UTD Projection Film</Link>
            <Link href="/products/digital-billboards">Digital Billboards</Link>
          </div>
        </div>
        <div>
          <h3 className="footer-heading">Contact</h3>
          <div className="space-y-4 text-sm text-slate-400">
            <a className="footer-contact" href="tel:+918421519481"><Phone size={16} />+91 84215 19481</a>
            <a className="footer-contact" href="mailto:nextgensmartfilm@gmail.com"><Mail size={16} />nextgensmartfilm@gmail.com</a>
            <p className="footer-contact"><MapPin size={16} />Jaripatka, Nagpur, Maharashtra 440014</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="footer-copy">© 2026 Next Gen Smart Film & LED. All rights reserved.</p>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
