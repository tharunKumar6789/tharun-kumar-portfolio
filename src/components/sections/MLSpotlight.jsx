import { BrainCircuit } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
import Section from '../ui/Section.jsx';
import Tag from '../ui/Tag.jsx';
import MLPipeline from '../visuals/MLPipeline.jsx';

/** Full-width deep dive into the phosphorus prediction ML workflow. */
export default function MLSpotlight() {
  return (
    <Section
      id="ml-workflow"
      index="03.1"
      eyebrow="Case Focus · AI/ML"
      title={<>Inside the <span className="em text-gradient">phosphorus prediction</span> workflow.</>}
      intro="A regression problem on industrial process data. This is the loop I worked through: prepare the data, engineer features, train, measure, and improve."
      className="!pt-8 sm:!pt-12"
    >
      <Reveal>
        <MLPipeline />
      </Reveal>
      <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center gap-2">
        <BrainCircuit className="mr-1 size-4 text-fg-dim" aria-hidden />
        {['Dataset analysis', 'Preprocessing', 'Feature engineering', 'Model training', 'MAE · RMSE · R²', 'Prediction analysis'].map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </Reveal>
    </Section>
  );
}
