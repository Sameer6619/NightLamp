import Button from '@/components/Button';
import SectionWrapper from '@/components/SectionWrapper';

const features = ['Psychological horror narrative', 'Immersive 3D audio design', 'Exploration-driven gameplay'];

export const metadata = {
  title: 'Upcoming Horror Game',
  description: 'Discover the next psychological horror title from NightLamp Studios.'
};

export default function GamePage() {
  return (
    <>
      <section className="relative flex min-h-[50vh] items-end border-b border-white/10 bg-gradient-to-b from-white/10 to-background px-6 pb-14 pt-20">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-sm uppercase tracking-[0.25em] text-accent">Upcoming Title</p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">A descent into fear and silence.</h1>
          <p className="mt-5 max-w-3xl text-white/70">
            Our next horror experience places players in a haunting environment where every corridor breathes tension and every sound has consequence.
          </p>
        </div>
      </section>

      <SectionWrapper title="Core Features" subtitle="A focused atmospheric experience built around tension and discovery.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature} className="card-surface p-6 text-white/90">
              {feature}
            </li>
          ))}
        </ul>
      </SectionWrapper>

      <SectionWrapper title="Screenshots" subtitle="Preview frames from in-development environments.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="card-surface h-52 animate-pulse bg-white/5 p-4">
              <div className="h-full rounded-lg border border-dashed border-white/20" />
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="https://store.steampowered.com" external>
            Wishlist on Steam
          </Button>
          <Button href="https://store.epicgames.com" variant="secondary" external>
            Wishlist on Epic Games
          </Button>
        </div>
      </SectionWrapper>
    </>
  );
}
