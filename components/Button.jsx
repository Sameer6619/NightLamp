import Link from 'next/link';

const styles = {
  primary:
    'bg-accent text-black hover:shadow-glow hover:-translate-y-0.5 border border-accent',
  secondary:
    'bg-white/5 text-white hover:bg-white/15 border border-white/20',
  ghost: 'bg-transparent text-white hover:bg-white/10 border border-white/20'
};

export default function Button({ href, children, variant = 'primary', external = false }) {
  const className = `inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold tracking-wide transition duration-300 ${styles[variant]}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
