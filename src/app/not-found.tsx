import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="page min-h-[60vh] flex flex-col justify-center py-24">
      <p className="font-serif italic text-lg text-accent mb-3">per aspera, but not this way</p>
      <h1 className="font-serif text-6xl md:text-7xl font-medium tracking-[-0.01em] leading-none">Page not found</h1>
      <p className="text-lg text-muted mt-5 max-w-md">That address leads nowhere. The rest of the site is one step away.</p>
      <div className="flex flex-wrap gap-x-3.5 sm:gap-x-7 gap-y-3 mt-9 text-[15px]">
        <Link href="/" className="link-underline">Home</Link>
        <Link href="/projects" className="link-underline">Projects</Link>
        <Link href="/experience" className="link-underline">Experience</Link>
        <Link href="/writing" className="link-underline">Writing</Link>
        <Link href="/reading" className="link-underline">Reading</Link>
      </div>
    </main>
  );
}
