import Link from 'next/link';
import { FaLinkedinIn, FaGithub, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { SiSubstack } from 'react-icons/si';
import { HiEnvelope } from 'react-icons/hi2';

export const socialLinks = [
  { href: "mailto:alexanderyevchenko@gmail.com", label: "Email", Icon: HiEnvelope },
  { href: "https://www.linkedin.com/in/alexanderyevchenko/", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://github.com/alexyev", label: "GitHub", Icon: FaGithub },
  { href: "https://x.com/ayevch", label: "X", Icon: FaXTwitter },
  { href: "https://yevch3nko.substack.com", label: "Substack", Icon: SiSubstack },
  { href: "https://www.youtube.com/@alexanderyevchenko", label: "YouTube", Icon: FaYoutube },
];

const pages = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/writing", label: "Writing" },
  { href: "/reading", label: "Reading" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="page py-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="font-serif text-2xl">Alexander Yevchenko</p>
          <p className="font-serif italic text-muted mt-1">per aspera ad astra</p>
          <p className="eyebrow mt-3">Chapel Hill + Toronto</p>
        </div>

        <div className="flex flex-col md:items-end md:-mb-3">
          <nav className="flex flex-wrap gap-x-2 -mx-2 text-sm" aria-label="Footer">
            {pages.map(({ href, label }) => (
              <Link key={href} href={href} className="inline-flex items-center min-h-11 px-2 text-foreground/75 hover:text-accent transition-colors duration-200">
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap sm:gap-x-1 -mx-1.5 sm:-mx-2 text-sm">
            {socialLinks.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : "_blank"}
                rel={href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
                // Narrower on phones so all six fit one line; min-w keeps "X" tappable.
                className="inline-flex items-center justify-center min-h-11 min-w-6 px-1.5 sm:px-2 text-muted hover:text-accent transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
