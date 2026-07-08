'use client';

import { useState } from 'react';
import Image from 'next/image';
import Reveal from './Reveal';

const CERTS = [
  {
    type: 'Internship',
    title: 'Artificial Intelligence & Machine Learning Internship',
    issuer: 'Edunet Foundation',
    year: '2025',
    desc: 'Built practical AI and machine learning projects during a 4-week internship.',
    image: '/certificates/edunet-ai-ml.jpg',
    href: '/certificates/edunet-ai-ml.pdf',
  },
  {
    type: 'Internship',
    title: 'Prompt Engineering Internship',
    issuer: 'CSRBOX × IBM SkillsBuild',
    year: '2024',
    desc: 'Applied prompt engineering techniques for real-world generative AI tasks.',
    image: '/certificates/prompt-engineering.jpg',
    href: '/certificates/prompt-engineering.pdf',
  },
  {
    type: 'Internship',
    title: 'Mastering Data with Machine Learning',
    issuer: 'CSRBOX × IBM SkillsBuild',
    year: '2024',
    desc: 'Learned data preprocessing and machine learning model development.',
    image: '/certificates/mastering-data-ml.jpg',
    href: '/certificates/mastering-data-ml.pdf',
  },
  {
    type: 'Certificate',
    title: 'Cybersecurity & Ethical Hacking',
    issuer: 'Tech By Heart',
    year: '2024',
    desc: 'Covered cybersecurity fundamentals and ethical hacking concepts.',
    image: '/certificates/cybersecurity.jpeg',
    href: '/certificates/cybersecurity.pdf',
  },
  {
    type: 'Certificate',
    title: 'Generative AI',
    issuer: 'IBM SkillsBuild',
    year: '2024',
    desc: 'Explored generative AI, prompt design, and LLM applications.',
    image: '/certificates/genai.jpg',
    href: '/certificates/genai.pdf',
  },
  {
    type: 'Certificate',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    year: '2024',
    desc: 'Learned the core concepts of artificial intelligence.',
    image: '/certificates/ai-fundamentals.jpg',
    href: '/certificates/ai-fundamentals.pdf',
  },
];

const INITIAL_COUNT = 3;

export default function Certificates() {
  const [showAll, setShowAll] = useState(false);
  const visibleCerts = showAll ? CERTS : CERTS.slice(0, INITIAL_COUNT);
  const hasMore = CERTS.length > INITIAL_COUNT;

  const handleToggle = () => {
    if (showAll) {
      // collapsing — scroll back to top of section so user isn't stranded mid-page
      document
        .getElementById('certificates')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setShowAll((prev) => !prev);
  };

  return (
    <section id="certificates" className="ruled py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <p className="font-mono text-sm text-accent mb-4">// certificates</p>

        <h2 className="font-serif text-2xl md:text-3xl mb-10">
          Certificates & Learning
        </h2>

        <Reveal>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none">
            {visibleCerts.map((c) => (
              <li
                key={c.title}
                className="group rounded-card border border-border bg-surface overflow-hidden flex flex-col hover:border-accent transition-colors"
              >
                {/* Certificate Preview */}
                <div className="relative h-40 overflow-hidden border-b border-border">
                  <Image
                    src={c.image}
                    alt={`${c.title} certificate from ${c.issuer}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  {/* Badge */}
                  <span
                    className={`inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-medium mb-3 ${
                      c.type === 'Internship'
                        ? 'bg-clay/15 text-clay'
                        : 'bg-accent/15 text-accent'
                    }`}
                  >
                    {c.type}
                  </span>

                  {/* Title */}
                  <h3 className="font-medium text-base text-ink leading-snug mb-2">
                    {c.title}
                  </h3>

                  {/* Issuer */}
                  <p className="text-xs text-muted mb-3">
                    {c.issuer} • {c.year}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-muted flex-1 mb-5">
                    {c.desc}
                  </p>

                  {/* Button */}
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-md border border-accent text-accent py-2 text-sm font-medium hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-colors"
                  >
                    View Certificate
                  </a>
                </div>
              </li>
            ))}
          </ul>

          {/* Load more / Show less */}
          {hasMore && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={handleToggle}
                aria-expanded={showAll}
                className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm transition-all"
              >
                {showAll ? 'Show less' : 'Load more certificates'}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`w-4 h-4 transition-transform duration-300 ${
                    showAll ? '-rotate-90' : 'rotate-90'
                  }`}
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}