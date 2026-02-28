import Link from 'next/link';

const links = [
  { href: '/game', label: 'Game' },
  { href: '/assets', label: 'Assets' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-[0.2em] text-accent">
          NIGHTLAMP
        </Link>
        <ul className="flex items-center gap-5 text-sm text-white/85">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
