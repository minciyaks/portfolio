import Reveal from './Reveal';

const CATEGORIES = [
  { label: 'Languages', tags: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'PHP', 'SQL'] },
  { label: 'Frontend', tags: ['HTML', 'CSS', 'Bootstrap'], learning: ['React', 'Next.js', 'Tailwind'] },
  { label: 'Backend', tags: ['Django', 'PHP', 'REST APIs'], learning: ['Node.js', 'Express'] },
  { label: 'Database', tags: ['MySQL', 'SQLite3'], learning: ['PostgreSQL'] },
  { label: 'Tools', tags: ['Git', 'GitHub', 'VS Code', 'Tiled', 'Streamlit', 'Colab'] },
];

export default function Skills() {
  return (
    <section id="skills" className="ruled py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <p className="font-mono text-sm text-accent mb-4">// technical skills</p>
        <h2 className="font-serif text-2xl md:text-3xl mb-12">Tools I build with</h2>

        <Reveal>
          <div className="max-w-3xl">
            {CATEGORIES.map((c, i) => (
              <div
                key={c.label}
                className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-x-8 gap-y-2 py-6"
              >
                <div className="font-mono text-sm font-medium text-ink uppercase tracking-wide">
                  {c.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded border border-border bg-surface text-ink"
                    >
                      {t}
                    </span>
                  ))}
                  {c.learning?.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded border border-dashed border-clay text-clay"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
