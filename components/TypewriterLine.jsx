'use client';

import { useEffect, useState } from 'react';

const PHRASES = ['building web apps', 'exploring AI', 'always learning'];

export default function TypewriterLine() {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIndex];
    let delay = deleting ? 40 : 70;

    if (!deleting && text === current) {
      delay = 1400;
    } else if (deleting && text === '') {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
        return;
      }
      if (deleting && text === '') {
        setDeleting(false);
        setPhraseIndex((i) => (i + 1) % PHRASES.length);
        return;
      }
      setText(current.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, phraseIndex]);

  return (
    <p className="font-mono text-sm text-covermuted">
      <span className="text-clay">{'> '}</span>
      {text}
      <span className="inline-block w-[7px] h-[14px] bg-clay ml-0.5 align-middle animate-pulse" />
    </p>
  );
}
