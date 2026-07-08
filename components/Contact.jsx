'use client';

import { useState } from 'react';
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  DownloadIcon,
  SendIcon,
} from './icons';
import Reveal from './Reveal';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjgqdnla'; // Replace with your real endpoint

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="py-24 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <p className="font-mono text-sm text-accent mb-4">// contact</p>
        <h2 className="font-serif text-3xl md:text-4xl mb-10">
          Let&apos;s talk
        </h2>

        <Reveal>
          <div className="grid md:grid-cols-2 gap-10">

            {/* Contact Info */}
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
                <span className="text-sm">Download Resume</span>
              </a>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="p-7 rounded-card border border-border bg-surface"
            >
              <div className="mb-5">
                <label
                  htmlFor="name"
                  className="block text-xs text-muted mb-2"
                >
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
                <label
                  htmlFor="email"
                  className="block text-xs text-muted mb-2"
                >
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
                <label
                  htmlFor="message"
                  className="block text-xs text-muted mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="What would you like to talk about?"
                  className="w-full bg-bg border border-border rounded-md px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-accent transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full flex items-center justify-center gap-2 bg-clay text-cover font-medium text-sm py-3 rounded-md hover:bg-claystrong transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <SendIcon className="w-4 h-4" />
                {status === 'sending' ? 'Sending...' : 'Send message'}
              </button>

              {status === 'success' && (
                <p className="mt-3 text-sm text-success text-center">
                  Message sent! I&apos;ll get back to you soon.
                </p>
              )}

              {status === 'error' && (
                <p className="mt-3 text-sm text-red-500 text-center">
                  Something went wrong. Please try emailing me directly instead.
                </p>
              )}
            </form>

          </div>
        </Reveal>
      </div>
    </section>
  );
}