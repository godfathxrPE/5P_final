'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

let registered = false;

export function ensureGsap() {
  if (registered) return { gsap, ScrollTrigger, Flip };
  if (typeof window === 'undefined') return { gsap, ScrollTrigger, Flip };

  gsap.registerPlugin(ScrollTrigger, Flip);
  registered = true;

  return { gsap, ScrollTrigger, Flip };
}

export { gsap, ScrollTrigger, Flip };
