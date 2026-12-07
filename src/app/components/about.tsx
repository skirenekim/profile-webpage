import { Section, Label, Chip, Block, Row, Mark } from './primitives';

const coreExpertise = [
  'Agentic Analytics Automation',
  'Anomaly Detection',
  'Applied Machine Learning',
  'KPI & Semantic Modeling',
  'Product & Behavioral Analytics',
];

const technicalSkills = [
  'Databricks',
  'Docker',
  'PyTorch',
  'Python',
  'S3',
  'Spark',
  'SQL',
  'Tableau',
  'TensorFlow',
];

const glance: { term: string; lines: string[] }[] = [
  { term: 'Experience', lines: ['6 years across ML,', 'analytics, and LLM agents'] },
  { term: 'Organizations', lines: ['Electronic Arts · Krafton'] },
  { term: 'Education', lines: ['M.S. CS, Georgia Tech', 'M.S. Data & Society, LSE'] },
];

export function About() {
  return (
    <Section id="about" tone="sand" title="About">
      <Row
        sticky
        leftLastOnMobile
        left={
          <div>
            <Label className="mb-3">At a glance</Label>
            <dl className="divide-y divide-tone-line border-y border-tone-line text-sm">
              {glance.map(({ term, lines }) => (
                <div key={term} className="py-2.5">
                  <dt className="text-xs text-ink-muted">{term}</dt>
                  {lines.map((line) => (
                    <dd key={line} className="mt-0.5 text-ink">
                      {line}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <div className="space-y-8">
          <Block label="Professional">
            <p className="text-sm leading-[1.85] text-ink-soft">
              I am a Senior Data Scientist who applies AI and machine learning to automate workflows,
              strengthen analytical systems, and support better operational decision-making. My focus
              is on <Mark>user behavior analytics</Mark> and <Mark>agentic AI</Mark> — turning complex,
              fragmented processes into practical solutions that translate ML into{' '}
              <Mark>measurable impact</Mark>.
            </p>
          </Block>

          <Block label="Perspective">
            <p className="text-sm leading-[1.85] text-ink-soft">
              Beyond my professional work, I am deeply interested in{' '}
              <Mark>how AI is reshaping the way people live, think, and interact</Mark> — and in how we
              can guide that transformation responsibly. This interest has long shaped my work, from
              applying deep learning to cyberbullying, depression, and anti-cheat systems to now exploring
              what agentic AI may unlock for building systems that are{' '}
              <Mark>safe, healthy, and socially beneficial</Mark>.
            </p>
          </Block>

          <div className="grid gap-8 border-t border-tone-line pt-8 sm:grid-cols-2">
            <div>
              <Label className="mb-3">Core expertise</Label>
              <div className="flex flex-wrap gap-1.5">
                {coreExpertise.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-3">Technical skills</Label>
              <div className="flex flex-wrap gap-1.5">
                {technicalSkills.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Row>
    </Section>
  );
}
