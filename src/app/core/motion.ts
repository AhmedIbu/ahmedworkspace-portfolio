import { Injectable } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/**
 * Central motion setup: registers GSAP plugins, owns the Lenis smooth-scroll
 * instance and exposes the capability flags every animation checks.
 */
@Injectable({ providedIn: 'root' })
export class Motion {
  readonly prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  readonly isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  /** True when pointer-driven effects (cursor, tilt, magnetic) should run. */
  readonly pointerFx = !this.isTouch && !this.prefersReduced;

  private lenis: Lenis | null = null;

  constructor() {
    gsap.registerPlugin(ScrollTrigger);
  }

  /** Start Lenis smooth scrolling, driven by the GSAP ticker. */
  start(): void {
    if (this.prefersReduced || this.lenis) return;
    this.lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    this.lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(this.tick);
    gsap.ticker.lagSmoothing(0);
  }

  scrollTo(target: string): void {
    if (this.lenis) {
      this.lenis.scrollTo(target, { offset: -70, duration: 1.4 });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: this.prefersReduced ? 'auto' : 'smooth' });
    }
  }

  /** Freeze the page's own scrolling — used while a modal is open, so it's the only scrollable surface. */
  lockPageScroll(): void {
    this.lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
  }

  unlockPageScroll(): void {
    this.lenis?.start();
    document.documentElement.style.overflow = '';
  }

  private tick = (time: number) => this.lenis?.raf(time * 1000);
}
