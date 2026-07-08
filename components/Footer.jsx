import { GitHubIcon, LinkedInIcon } from './icons';

export default function Footer() {
  return (
    <footer className="bg-cover text-covermuted py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-wrap items-center justify-between gap-4 text-sm">
        <p>Designed and built by Minciya K S </p>
        <div className="flex gap-3">
          <a href="https://github.com/minciyaks" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-clay transition-colors">
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a href="https://www.linkedin.com/in/minciyaks" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-clay transition-colors">
            <LinkedInIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
