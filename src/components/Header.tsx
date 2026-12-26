"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container-shell h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="NextGen Smart Film and LED home">
          <Image src="/next_gen_logo.svg" alt="NextGen Smart Film and LED" width={58} height={58} priority className="h-12 w-12 object-contain" />
          <div className="leading-tight">
            <p className="text-[15px] font-extrabold tracking-tight text-slate-950">NEXT GEN</p>
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-600">SMART FILM & LED</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          <Link className="nav-link" href="/#home">Home</Link>
          <Link className="nav-link" href="/#products">Products</Link>
          <Link className="nav-link" href="/#about">About Us</Link>
          <Link className="nav-link" href="/#contact">Contact</Link>
        </nav>

        <button className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-6 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-4">
            <Link onClick={() => setOpen(false)} href="/#home">Home</Link>
            <Link onClick={() => setOpen(false)} href="/#products">Products</Link>
            <Link onClick={() => setOpen(false)} href="/#about">About Us</Link>
            <Link onClick={() => setOpen(false)} href="/#contact">Contact</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
