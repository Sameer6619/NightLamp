import SectionWrapper from '@/components/SectionWrapper';

export const metadata = {
  title: 'About',
  description: 'Learn about NightLamp Studios and its focus on environment design and storytelling.'
};

export default function AboutPage() {
  return (
    <SectionWrapper title="About NightLamp Studios">
      <div className="card-surface max-w-4xl p-8">
        <p className="leading-relaxed text-white/80">
          NightLamp Studios is an independent developer focused on atmospheric world creation, environment design, and narrative tension.
          We build horror-driven interactive spaces and modular tools that help creators tell unforgettable stories in Unreal Engine.
        </p>
      </div>
    </SectionWrapper>
  );
}
