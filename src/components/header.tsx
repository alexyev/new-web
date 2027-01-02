'use client'
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { HiBars3, HiXMark } from 'react-icons/hi2';
import { Star } from "@/components/star";

const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/writing", label: "Writing" },
  { href: "/reading", label: "Reading" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="page flex justify-between items-center h-16">
        <Link href="/" className="group inline-flex items-center gap-2.5 font-serif text-xl font-medium tracking-[0.005em] whitespace-nowrap hover:text-accent transition-colors duration-200">
          <Star size={17} className="star-turn text-accent flex-shrink-0" />
          Alexander Yevchenko
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-9 h-full" aria-label="Main">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`group relative flex items-center text-[15px] transition-colors duration-200 ${
                  active ? 'text-foreground' : 'text-foreground/65 hover:text-foreground'
                }`}
              >
                {label}
                <span
                  aria-hidden
                  className={`absolute left-0 right-0 -bottom-px h-[2px] transition-transform duration-300 origin-left ${
                    active ? 'bg-accent scale-x-100' : 'bg-rose scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden -mr-2 h-11 w-11 flex items-center justify-center text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <HiXMark size={22} /> : <HiBars3 size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav className="md:hidden border-t border-border page pb-5 pt-2 flex flex-col" aria-label="Main">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`font-serif text-2xl py-3 flex items-center gap-3 ${
                  active ? 'text-foreground' : 'text-foreground/65'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                <span aria-hidden className={`h-[2px] w-5 ${active ? 'bg-accent' : 'bg-transparent'}`} />
                {label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
