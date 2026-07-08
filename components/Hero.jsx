'use client';

import Image from 'next/image';
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons';
import TypingHeadline from './TypingHeadline';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative bg-cover text-covertext overflow-hidden pt-36 pb-12 md:pt-44 md:pb-18"
    >
      <div aria-hidden="true" className="absolute inset-0 hero-grid-bg" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-[1fr_320px] gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="font-mono text-sm text-clay mb-6">
              // software developer
            </p>

            <TypingHeadline text="Minciya K S" />

            <p className="mt-8 max-w-xl text-covermuted text-base md:text-lg">
              Building software one project at a time while learning modern
              technologies and solving practical problems.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-md bg-clay text-cover font-medium text-sm hover:bg-claystrong transition-colors"
              >
                View projects
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-md border border-accent text-accent font-medium text-sm hover:bg-accent hover:text-cover transition-colors"
              >
                Download resume
              </a>
            </div>

            {/* Uncomment if needed later
            <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-coverborder bg-coversurface px-4 py-2 text-sm text-covermuted">
              <span className="status-dot w-2 h-2 rounded-full bg-success" />
              Open to software developer opportunities
            </div>
            */}

            <div className="mt-8 flex gap-4">
              <a
                href="https://github.com/minciyaks"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border border-coverborder flex items-center justify-center text-covermuted hover:border-clay hover:text-clay transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/minciyaks"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-coverborder flex items-center justify-center text-covermuted hover:border-clay hover:text-clay transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href="mailto:minciyaks@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-coverborder flex items-center justify-center text-covermuted hover:border-clay hover:text-clay transition-colors"
              >
                <MailIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Card */}
          <div className="hidden lg:block">
            <div
              className="relative rounded-2xl overflow-hidden border border-coverborder bg-coversurface h-[420px]"
              onContextMenu={(e) => e.preventDefault()}
            >
              <Image
                src="/hero.jpg"
                alt="Profile photo"
                fill
                draggable={false}
                className="object-cover pointer-events-none select-none"
              />
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-xs text-covermuted">
              <span>Minciya K S</span>
              <span className="text-clay">Kerala, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}