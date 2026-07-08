import Image from 'next/image';
import Reveal from './Reveal';
import { GitHubIcon } from './icons';

const PROJECTS = [
  {
    flagship: true,
    type: 'Multi-user e-commerce platform',
    title: 'Thrift Store',
    image: '/projects/thrift-store2.png',
    desc: 'A role-based marketplace with separate customer, seller, delivery agent, and admin experiences — built end to end in Django, from authentication to dashboard analytics.',
    tags: ['Python', 'Django', 'SQLite3', 'Bootstrap', 'JavaScript'],
    features: [
      'Role-based auth',
      'Shopping cart',
      'Wishlist',
      'Reviews',
      'Chat system',
      'Dashboard analytics',
    ],
    repo: 'https://github.com/minciyaks/django-thrift-store',
  },
  {
    flagship: true,
    type: '2D platformer game',
    title: '404 Escape',
    image: '/projects/404-escape.png',
    desc: 'A multi-level platformer with enemy AI and a boss battle, built with a modular tile-based architecture using Pygame and the Tiled map editor.',
    tags: ['Python', 'Pygame', 'Tiled'],
    features: [
      'Multiple levels',
      'Enemy AI',
      'Boss battle',
      'Health system',
      'Collision detection',
    ],
    repo: 'https://github.com/minciyaks/404-ESCAPE-2D-Platformer',
  },
  {
    flagship: false,
    type: 'Educational web application',
    title: 'KiddosPlay',
    image: '/projects/kiddosplay.png',
    desc: 'My first complete full-stack web app — interactive educational activities backed by a PHP and MySQL server.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    features: [
      'Educational activities',
      'Responsive design',
      'Backend integration',
    ],
    repo: 'https://github.com/minciyaks/kiddosplay',
  },
  {
    flagship: false,
    type: 'AI lecture notes generator',
    title: 'AI Voice Notes Generator',
    image: '/projects/ai-voice-notes.png',
    desc: 'Converts recorded lectures into structured notes using speech-to-text and an AI summarization pipeline.',
    tags: ['Python', 'Streamlit', 'Whisper', 'Gemini API'],
    features: ['Speech-to-text', 'AI summary', 'Lecture notes'],
    repo: 'https://github.com/minciyaks/ai-lecture-notes-generator',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <p className="font-mono text-sm text-accent mb-4">
          // featured projects
        </p>

        <h2 className="font-serif text-3xl md:text-4xl mb-14">
          What I&apos;ve built
        </h2>

        <div>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title}>
              <div
                className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center py-14 ${
                  i !== PROJECTS.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                {/* Project Image */}
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="group relative aspect-[4/3] rounded-card overflow-hidden border border-border bg-surface2">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {p.flagship && (
                      <span className="absolute top-4 left-4 z-10 font-mono text-xs bg-clay text-cover px-2.5 py-1 rounded">
                        Flagship
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Content */}
                <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                  <p className="font-mono text-xs uppercase tracking-wide text-accent mb-3">
                    {p.type}
                  </p>

                  <h3 className="font-serif text-3xl md:text-4xl mb-4">
                    {p.title}
                  </h3>

                  <p className="text-muted text-base mb-6 max-w-md">
                    {p.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs border border-border bg-surface2 text-accent px-2.5 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.features.map((f) => (
                      <span
                        key={f}
                        className="text-xs border border-border bg-bg text-muted px-2.5 py-1 rounded"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accentstrong transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    Code
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}