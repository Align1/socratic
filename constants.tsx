
import React from 'react';
import { Quote } from './types';

export const COLORS = {
  background: '#f8f8f6',
  text: '#181611',
  accent: '#ecb613',
  muted: '#a8a293',
  border: '#E5E5E0',
  brand: '#ecb613'
};

export const INITIAL_QUOTES: Quote[] = [
  { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates" },
  { text: "An unexamined life is not worth living.", author: "Socrates" },
  { text: "I cannot teach anybody anything. I can only make them think.", author: "Socrates" },
  { text: "Wonder is the beginning of wisdom.", author: "Socrates" },
  { text: "To find yourself, think for yourself.", author: "Socrates" }
];

export const PRICING = {
  MONTHLY: {
    price: "$2.99",
    period: "month",
    id: "pro_monthly",
    lemonLink: "https://socratic-sigma.lemonsqueezy.com/checkout/buy/a63345cf-23d9-4afb-96d8-6cf1981ba735"
  },
  YEARLY: {
    price: "$19.99",
    period: "year",
    id: "pro_yearly",
    savings: "45%",
    lemonLink: "https://socratic-sigma.lemonsqueezy.com/checkout/buy/67ee715a-e3b4-4a15-a0e2-6f8e16563fa2"
  }
};

export const Icons = {
  Home: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  ),
  Library: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z" />
    </svg>
  ),
  Journal: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M21 11.28V7c0-1.1-.9-2-2-2h-5V3H4.01C2.9 3 2 3.9 2 5v14c0 1.1.9 2 2 2h8l.01-.01c.22 0 .4-.18.4-.4v-4.59c0-.27.1-.52.29-.71l6.59-6.59c.39-.39 1.02-.39 1.41 0l.29.29c.4.39.4 1.03.01 1.41l-2.34 2.34c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l2.34-2.34c.1-.11.19-.22.25-.36.19.1.41.15.63.15.78 0 1.41-.63 1.41-1.41 0-.31-.1-.6-.28-.83z" />
    </svg>
  ),
  Reflect: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
    </svg>
  ),
  ReflectHead: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13 3c-4.97 0-9 4.03-9 9 0 3.11 1.58 5.85 4 7.47V21h3v-2h2v2h3v-1.53c2.42-1.62 4-4.36 4-7.47 0-4.97-4.03-9-9-9zm-1 12c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
      <path d="M11 11h2v2h-2z" />
    </svg>
  ),
  Bookmark: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
    </svg>
  ),
  Share: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  ),
  Trash: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="11" x2="10" y2="17"></line>
      <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
  ),
  Check: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Lock: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z" />
    </svg>
  ),
  Star: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  )
};
