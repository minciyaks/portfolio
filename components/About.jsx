import Image from 'next/image';
import Reveal from './Reveal';

const HIGHLIGHTS = ['Clean code', 'Full stack', 'Game dev', 'Continuous learning'];

export default function About() {
  return (
    <section id="about" className="ruled py-24 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <p className="font-mono text-sm text-accent mb-4">// about</p>
        <h2 className="font-serif text-3xl md:text-4xl mb-12">
          A little about me
        </h2>

        <Reveal>
          <div className="rounded-card border border-border bg-surface overflow-hidden grid md:grid-cols-[320px_1fr]">

            {/* Photo */}
            <div className="relative h-64 md:h-full min-h-[320px] bg-surface2 border-b md:border-b-0 md:border-r border-border overflow-hidden">
              <Image
                src="/about.jpg"
                alt="Minciya K S"
                fill
                priority
                className="object-cover object-center"
              />

              {/* Optional duotone overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 mix-blend-color pointer-events-none"
                style={{
                  background:
                    'linear-gradient(160deg, var(--clay), var(--accent))',
                  opacity: 0.15,
                }}
              />
            </div>

            {/* Content */}
            <div className="p-8 md:p-10">
              <p className="text-muted text-base md:text-lg max-w-xl mb-8">
                I&apos;m a software developer who enjoys learning by building
                practical software. Every project is an opportunity to improve my
                problem-solving skills and explore new technologies. I enjoy
                creating full-stack web applications, experimenting with AI, and
                developing software that is practical, maintainable, and
                user-focused.
              </p>

              <div className="border-t border-border pt-6">
                <p className="font-mono text-xs text-muted mb-3 uppercase tracking-wide">
                  Highlights
                </p>

                <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {HIGHLIGHTS.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-sm text-ink"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-clay flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
                <span>BCA Graduate · Preparing for MCA</span>
                <span className="text-border">·</span>
                <span>Kerala, India</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}