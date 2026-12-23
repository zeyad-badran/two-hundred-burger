import { Anybody, Hanken_Grotesk, Lalezar, Alexandria } from 'next/font/google';

// Display: Anybody has a width axis (50–150%), which the "smash" idea relies on.
export const anybody = Anybody({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap',
});

export const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

// Arabic pair: Lalezar for headlines, Alexandria for reading.
export const lalezar = Lalezar({
  subsets: ['arabic', 'latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

export const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  variable: '--font-body',
  display: 'swap',
});
