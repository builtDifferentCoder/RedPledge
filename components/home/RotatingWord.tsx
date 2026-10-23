"use client";

import { useEffect, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

interface RotatingWordProps {
  words: string[];
  intervalMs?: number;
}

export function RotatingWord({ words, intervalMs = 2800 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || words.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [prefersReducedMotion, words, intervalMs]);

  const activeWord = prefersReducedMotion ? words[0] : words[index];

  return (
    <span
      data-testid="rotating-word"
      className="border-ink bg-sun font-display text-ink shadow-hard-xs inline-block -rotate-1 transform rounded-lg border-[2.5px] px-3 py-0.5 transition-transform duration-200 select-none motion-reduce:transform-none"
    >
      {activeWord}
    </span>
  );
}
