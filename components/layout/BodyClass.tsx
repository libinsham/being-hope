'use client';

import { useEffect } from 'react';

// Applies the per-page <body> classes the original WordPress theme CSS relies on.
export default function BodyClass({ value }: { value: string }) {
  useEffect(() => {
    const classes = value.split(/\s+/).filter(Boolean);
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, [value]);
  return null;
}
