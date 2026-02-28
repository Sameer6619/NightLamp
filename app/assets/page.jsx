import Button from '@/components/Button';
import SectionWrapper from '@/components/SectionWrapper';

export const metadata = {
  title: 'Modular Building Assets',
  description: 'Explore NightLamp Studios modular building kits for Unreal Engine environments.'
};

const assetBlocks = [
  { title: 'Beauty Renders', description: 'Production-lit shots that highlight mood, composition, and material quality.' },
  { title: 'Wireframe Renders', description: 'Topology-first previews for optimized meshes and clean edge flow.' },
  { title: 'Material Breakdown', description: 'Layered materials with grime, wear, and parameter-driven control.' }
];

const technical = ['Master Material system', 'Trim sheet workflow', 'Blueprint-driven assembly'];

export default function AssetsPage() {
  return (
    <SectionWrapper
      title="Modular Building Kit"
      subtitle="A versatile environment pack designed for rapid world-building and cinematic quality scenes."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {assetBlocks.map((block) => (
          <article key={block.title} className="card-surface p-6">
            <div className="mb-4 h-40 rounded-lg border border-dashed border-white/20 bg-white/5" />
            <h3 className="text-xl font-semibold">{block.title}</h3>
            <p className="mt-3 text-sm text-white/70">{block.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 card-surface p-6">
        <h3 className="text-2xl font-semibold">Technical Highlights</h3>
        <ul className="mt-5 grid gap-3 text-white/80 sm:grid-cols-2 lg:grid-cols-3">
          {technical.map((item) => (
            <li key={item} className="rounded-lg border border-white/15 bg-white/5 px-4 py-3">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Button href="https://www.fab.com" external>
          Buy on Fab Marketplace
        </Button>
        <Button href="https://www.unrealengine.com/marketplace" variant="secondary" external>
          Buy on Unreal Marketplace
        </Button>
      </div>
    </SectionWrapper>
  );
}
