import SectionWrapper from '@/components/SectionWrapper';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with NightLamp Studios for collaboration, updates, and releases.'
};

export default function ContactPage() {
  return (
    <SectionWrapper title="Contact" subtitle="Reach out for collaboration opportunities, media inquiries, or release updates.">
      <form className="card-surface grid max-w-2xl gap-4 p-6">
        <label className="grid gap-2">
          <span className="text-sm text-white/75">Email</span>
          <input
            type="email"
            placeholder="you@example.com"
            className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-accent"
          />
        </label>
        <button
          type="submit"
          className="w-fit rounded-xl border border-accent bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:shadow-glow"
        >
          Send Message
        </button>
      </form>
      <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/70">
        <a href="#" className="transition hover:text-accent">
          Twitter / X
        </a>
        <a href="#" className="transition hover:text-accent">
          YouTube
        </a>
        <a href="#" className="transition hover:text-accent">
          Discord
        </a>
      </div>
    </SectionWrapper>
  );
}
