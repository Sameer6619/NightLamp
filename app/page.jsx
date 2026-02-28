import Button from '@/components/Button';

export default function HomePage() {
  return (
    <section className="bg-cinematic relative flex min-h-[calc(100vh-73px)] items-center overflow-hidden px-6">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl py-16">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent">NightLamp Studios</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Crafting Worlds Beyond the Light.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/75">
          Explore our atmospheric horror game universe and premium modular kits built for immersive world creation.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/game">View Game</Button>
          <Button href="/assets" variant="secondary">
            View Assets
          </Button>
          <Button href="https://store.steampowered.com" variant="ghost" external>
            Visit Store
          </Button>
        </div>
      </div>
    </section>
  );
}
