"use client";

import { useEffect, useState } from 'react';

// Next.js 16's Cache Components prerendering flags `new Date()` even inside
// Client Components if it's read during the initial render pass (it would
// otherwise be baked into the static prerender). Deferring the read into
// `useEffect` ensures it's only computed after hydration, on the client.
export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- deliberately deferring this non-deterministic read past Next.js's static prerender pass (new Date() otherwise breaks the build)
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}
