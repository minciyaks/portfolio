'use client';

import { useEffect, useState } from 'react';

export default function TypingHeadline({ text }) {
  const [typed, setTyped] = useState('');
  const [showTagline, setShowTagline] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setTimeout(() => setShowTagline(true), 200);
      }
    }, 65);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <h1 className="font-serif leading-[0.95] tracking-tight">
      <span className="block text-[15vw] sm:text-7xl md:text-8xl lg:text-9xl">
        {typed}
        <span className="inline-block w-[0.06em] h-[0.85em] bg-clay ml-1 align-middle animate-pulse" />
      </span>
      <span
        className={`block italic text-2xl sm:text-3xl md:text-4xl text-clay mt-6 max-w-2xl transition-all duration-700 ${
          showTagline ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        Building practical software through continuous learning.
      </span>
    </h1>
  );
}
