'use client';

import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon, SendIcon } from './icons';
import Reveal from './Reveal';

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:minciyaks@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="py-24 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <p className="font-mono text-sm text-accent mb-4">// contact</p>
        <h2 className="font-serif text-3xl md:text-4xl mb-10">Let&apos;s talk</h2>

        <Reveal>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <div className="inline-flex items-center gap-2 text-sm text-muted mb-6">
                <span className="status-dot w-2 h-2 rounded-full bg-success" />
                Open to internships, entry-level roles, and interesting projects
              </div>

              <a
                href="mailto:minciyaks@gmail.com"
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-surface mb-3 hover:border-accent transition-colors"
              >
                <MailIcon className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm">minciyaks@gmail.com</span>
              </a>
              <a
                href="https://github.com/minciyaks"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-surface mb-3 hover:border-accent transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/minciyaks"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-surface mb-3 hover:border-accent transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-surface hover:border-accent transition-colors"
              >
                <DownloadIcon className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm">Download resume</span>
              </a>
            </div>

            <form onSubmit={handleSubmit} className="p-7 rounded-card border border-border bg-surface">
              <div className="mb-5">
                <label htmlFor="name" className="block text-xs text-muted mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full bg-bg border border-border rounded-md px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="mb-5">
                <label htmlFor="email" className="block text-xs text-muted mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full bg-bg border border-border rounded-md px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="mb-5">
                <label htmlFor="message" className="block text-xs text-muted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="What would you like to talk about?"
                  className="w-full bg-bg border border-border rounded-md px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-accent transition-colors resize-y"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-clay text-cover font-medium text-sm py-3 rounded-md hover:bg-claystrong transition-colors"
              >
                <SendIcon className="w-4 h-4" />
                Send message
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
