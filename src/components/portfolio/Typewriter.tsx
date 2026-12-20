"use client";

import { useEffect, useState } from "react";

export function Typewriter({ words }: { words: string[] }) {
  const safeWords = words.length > 0 ? words : ["UI/UX Designer"];
  const [text, setText] = useState(safeWords[0]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wordIdx = 0;
    let charLen = safeWords[0].length;
    let dir = -1;
    let pause = 14;

    const timer = window.setInterval(() => {
      if (pause > 0) {
        pause--;
        return;
      }
      const current = safeWords[wordIdx];
      charLen += dir;
      setText(current.slice(0, charLen));
      if (charLen <= 0) {
        dir = 1;
        wordIdx = (wordIdx + 1) % safeWords.length;
      } else if (charLen >= current.length) {
        dir = -1;
        pause = 16;
      }
    }, 85);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeWords.join("|")]);

  return <span>{text}</span>;
}
