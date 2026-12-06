import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector,
  afterNextRender, computed, inject, signal
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Motion } from '../../core/motion';
import { ProjectModalState } from '../../core/project-modal-state';
import { Reveal } from '../../directives/reveal';
import { RevealTitle } from '../../directives/reveal-title';
import { PROJECTS, PROJECT_FILTERS, Project, projectInitials, projectThumb } from './projects-data';

interface Stat { prefix: string; value: number; suffix: string; label: string; }

/** Max cursor tilt, in degrees. */
const TILT_MAX = 6;
/** Delay between cards revealed in the same scroll batch, in ms. */
const REVEAL_STAGGER = 80;
const COUNTER_MS = 1200;
const MAX_TAGS = 5;
const MAX_METRICS = 2;

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, Reveal, RevealTitle],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  /* ---------- Data & derived state ---------- */
  protected readonly filters = PROJECT_FILTERS;
  protected readonly activeFilter = signal<(typeof PROJECT_FILTERS)[number]>('All');
  protected readonly visible = computed(() => {
    const f = this.activeFilter();
    return f === 'All' ? PROJECTS : PROJECTS.filter(p => p.category.includes(f));
  });
  protected readonly featured = computed(() => this.visible().filter(p => p.featured));
  protected readonly rest = computed(() => this.visible().filter(p => !p.featured));
  /** Ids whose thumbnail failed to load: they show the initials placeholder. */
  protected readonly failedThumbs = signal<ReadonlySet<string>>(new Set());

  protected readonly stats: Stat[] = [
    { prefix: '', value: 2, suffix: '', label: 'restaurants live' },
    { prefix: '', value: 3, suffix: '', label: 'businesses on one platform' },
    { prefix: '~', value: 40, suffix: '%', label: 'faster APIs' }
  ];

  protected readonly maxTags = MAX_TAGS;
  protected readonly maxMetrics = MAX_METRICS;
  protected readonly thumb = projectThumb;
  protected readonly initials = projectInitials;

  private readonly modalState = inject(ProjectModalState);
  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private readonly motion = inject(Motion);
  private readonly injector = inject(Injector);
  private revealObserver: IntersectionObserver | null = null;
  private filterRun = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const cleanups = [this.initReveal(), this.initCounters(), this.initTilt()];
      destroyRef.onDestroy(() => cleanups.forEach(fn => fn()));
    });
  }

  protected filterCount(f: string): number {
    return f === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category.includes(f as never)).length;
  }

  protected open(project: Project): void {
    this.modalState.open(project);
  }

  /** Enter/Space on the focused card itself (not its button) opens the case study. */
  protected onCardKey(event: Event, project: Project): void {
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    this.open(project);
  }

  protected onThumbError(id: string): void {
    this.failedThumbs.update(s => new Set(s).add(id));
  }

  /* ---------- Filtering (fade out → swap → FLIP + fade in) ---------- */
  protected async setFilter(next: (typeof PROJECT_FILTERS)[number]): Promise<void> {
    if (next === this.activeFilter()) return;
    const run = ++this.filterRun;
    const cards = this.cards();
    cards.forEach(c => c.getAnimations().forEach(a => a.cancel()));

    if (this.motion.prefersReduced || !cards.length || !('animate' in HTMLElement.prototype)) {
      this.activeFilter.set(next);
      afterNextRender(() => this.cards().forEach(c => c.classList.add('is-revealed')), { injector: this.injector });
      return;
    }

    const keep = new Set(
      PROJECTS.filter(p => next === 'All' || p.category.includes(next)).map(p => p.id)
    );
    // FLIP "first": where every current card sits before the swap
    const first = new Map(cards.map(c => [c.dataset['id']!, c.getBoundingClientRect()]));

    const leaving = cards.filter(c => !keep.has(c.dataset['id']!));
    await Promise.all(leaving.map(c =>
      c.animate(
        [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.96)' }],
        { duration: 180, easing: 'ease-in', fill: 'forwards' }
      ).finished.catch(() => undefined)
    ));
    if (run !== this.filterRun) return; // a newer click took over

    this.activeFilter.set(next);
    afterNextRender(() => {
      let entering = 0;
      for (const card of this.cards()) {
        card.classList.add('is-revealed');
        const before = first.get(card.dataset['id']!);
        if (before && !leaving.includes(card)) {
          // FLIP "invert + play": slide from the old slot to the new one
          const after = card.getBoundingClientRect();
          const dx = before.left - after.left;
          const dy = before.top - after.top;
          if (dx || dy) {
            card.animate(
              [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }],
              { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
          }
        } else {
          card.animate(
            [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'scale(1)' }],
            { duration: 320, delay: 140 + entering++ * 50, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
          );
        }
      }
    }, { injector: this.injector });
  }

  /* ---------- Scroll reveal (IntersectionObserver, staggered) ---------- */
  private initReveal(): () => void {
    const cards = this.cards();
    if (!('IntersectionObserver' in window)) {
      cards.forEach(c => c.classList.add('is-revealed'));
      return () => undefined;
    }
    const timers: number[] = [];
    this.revealObserver = new IntersectionObserver(entries => {
      const shown = entries.filter(e => e.isIntersecting).map(e => e.target as HTMLElement);
      shown.forEach((card, i) => {
        // stagger only cards that enter together; reduced motion: plain fade, no stagger
        const delay = this.motion.prefersReduced ? 0 : i * REVEAL_STAGGER;
        card.style.setProperty('--reveal-delay', `${delay}ms`);
        card.classList.add('is-revealed');
        this.revealObserver?.unobserve(card);
        timers.push(window.setTimeout(() => card.style.removeProperty('--reveal-delay'), delay + 800));
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    cards.forEach(c => this.revealObserver!.observe(c));

    // A fast jump (anchor link, scrollbar drag) can skip a card entirely, so
    // the observer never fires for it: reveal anything already scrolled past.
    const onScroll = () => {
      const pending = this.cards().filter(c => !c.classList.contains('is-revealed'));
      if (!pending.length) return window.removeEventListener('scroll', onScroll);
      pending.forEach(c => {
        if (c.getBoundingClientRect().bottom < 0) {
          c.classList.add('is-revealed');
          this.revealObserver?.unobserve(c);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      this.revealObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      timers.forEach(clearTimeout);
    };
  }

  /* ---------- Counters (ease-out, once) ---------- */
  private initCounters(): () => void {
    const nums = Array.from(this.host.querySelectorAll<HTMLElement>('[data-count]'));
    const setFinal = () => nums.forEach(n => (n.textContent = n.dataset['count']!));
    if (this.motion.prefersReduced || !('IntersectionObserver' in window)) {
      setFinal();
      return () => undefined;
    }
    let raf = 0;
    const statsEl = this.host.querySelector('.projects__stats');
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / COUNTER_MS);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        nums.forEach(n => (n.textContent = String(Math.round(Number(n.dataset['count']) * eased))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    if (statsEl) io.observe(statsEl);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }

  /* ---------- Cursor tilt + glow (fine pointers only, delegated) ---------- */
  private initTilt(): () => void {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || this.motion.prefersReduced) return () => undefined;

    let current: HTMLElement | null = null;
    let raf = 0;
    let last: PointerEvent | null = null;

    const reset = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    };
    const apply = () => {
      raf = 0;
      if (!last) return;
      const surface = (last.target as Element | null)?.closest<HTMLElement>('.project-card__surface') ?? null;
      if (surface !== current) {
        reset(current);
        current = surface;
      }
      if (!surface) return;
      const r = surface.getBoundingClientRect();
      const px = (last.clientX - r.left) / r.width;
      const py = (last.clientY - r.top) / r.height;
      surface.style.setProperty('--rx', `${((0.5 - py) * 2 * TILT_MAX).toFixed(2)}deg`);
      surface.style.setProperty('--ry', `${((px - 0.5) * 2 * TILT_MAX).toFixed(2)}deg`);
      surface.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      surface.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      reset(current);
      current = null;
    };

    this.host.addEventListener('pointermove', onMove);
    this.host.addEventListener('pointerleave', onLeave);
    return () => {
      this.host.removeEventListener('pointermove', onMove);
      this.host.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }

  private cards(): HTMLElement[] {
    return Array.from(this.host.querySelectorAll<HTMLElement>('.project-card'));
  }
}
