// components/Navbar.tsx
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/"><span className="font-bold text-xl">SolveEase</span></Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="#workers" className="hover:text-indigo-600">Workers</Link>
          <Link href="#about" className="hover:text-indigo-600">About</Link>
        </nav>
        <button className="md:hidden" onClick={()=>setOpen(!open)}>
          <span className="sr-only">Toggle menu</span>
          ☰
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-4">
          <a href="#workers" className="block py-2">Workers</a>
          <a href="#about" className="block py-2">About</a>
        </div>
      )}
    </header>
  );
}
