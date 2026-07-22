import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, effect, inject, input, output, signal, untracked, viewChild } from '@angular/core';
import gsap from 'gsap';
import Lenis from 'lenis';
import { Motion } from '../../core/motion';
import type { Project } from './projects-data';

/**
 * Full-screen detail modal for one project: backdrop click, ✕ or Escape
 * to close. Shows the project's screenshots with manual prev/next —
 * unlike the card carousel this never auto-advances, so the visitor is
 * always in control while reading.
 */
@Component({
  selector: 'app-project-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-modal.html',
  styleUrl: './project-modal.css'
})
export class ProjectModal {
  readonly project = input.required<Project | null>();
  readonly closed = output<void>();

  protected readonly imageIndex = signal(0);

  private readonly shotImg = viewChild<ElementRef<HTMLImageElement>>('shotImg');
  private readonly modalEl = viewChild<ElementRef<HTMLElement>>('modalEl');
  private readonly modalContentEl = viewChild<ElementRef<HTMLElement>>('modalContentEl');
  private readonly motion = inject(Motion);
  /** The project currently painted into the <img> — lets the effect tell a fresh open from a next/prev click. */
  private mountedProject: Project | null = null;

  private modalLenis: Lenis | null = null;
  private modalLenisRaf = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.project()) this.closed.emit();
    };
    document.addEventListener('keydown', onKey);
    destroyRef.onDestroy(() => document.removeEventListener('keydown', onKey));

    // Freeze the page's own scroll while open, and give the modal its own
    // Lenis instance scoped to just its backdrop — same smooth, eased feel
    // as the home page instead of a jerky native scrollbar.
    effect(() => {
      const isOpen = !!this.project();
      const wrapper = this.modalEl()?.nativeElement;
      const content = this.modalContentEl()?.nativeElement;

      if (isOpen && wrapper && content && !this.modalLenis) {
        this.motion.lockPageScroll();
        if (!this.motion.prefersReduced) {
          this.modalLenis = new Lenis({ wrapper, content, lerp: 0.12, wheelMultiplier: 1, smoothWheel: true });
          const raf = (time: number) => {
            this.modalLenis?.raf(time);
            this.modalLenisRaf = requestAnimationFrame(raf);
          };
          this.modalLenisRaf = requestAnimationFrame(raf);
        }
      }

      if (!isOpen && this.modalLenis !== null) {
        this.teardownModalScroll();
      } else if (!isOpen) {
        // reduced-motion path never created a Lenis instance, but the page was still locked
        this.motion.unlockPageScroll();
      }
    });

    destroyRef.onDestroy(() => this.teardownModalScroll());

    effect(() => {
      const p = this.project();
      const idx = this.imageIndex();
      const img = this.shotImg()?.nativeElement;
      if (!p || !img || !p.images?.length) {
        this.mountedProject = null;
        return;
      }

      const freshOpen = p !== this.mountedProject;
      if (freshOpen) {
        this.mountedProject = p;
        if (idx !== 0) {
          // reset to the first image without re-entering this branch forever
          untracked(() => this.imageIndex.set(0));
          return;
        }
        img.src = p.images[0];
        gsap.set(img, { opacity: 1 });
        return;
      }

      // same project, index moved via next()/prev() -> crossfade
      const src = p.images[idx];
      if (this.motion.prefersReduced) {
        img.src = src;
        return;
      }
      gsap.timeline()
        .to(img, { opacity: 0, duration: 0.4, ease: 'sine.inOut' })
        .call(() => { img.src = src; })
        .to(img, { opacity: 1, duration: 0.4, ease: 'sine.inOut' });
    });
  }

  protected next(): void {
    const total = this.project()?.images?.length ?? 0;
    if (total > 1) this.imageIndex.update(i => (i + 1) % total);
  }

  protected prev(): void {
    const total = this.project()?.images?.length ?? 0;
    if (total > 1) this.imageIndex.update(i => (i - 1 + total) % total);
  }

  private teardownModalScroll(): void {
    cancelAnimationFrame(this.modalLenisRaf);
    this.modalLenis?.destroy();
    this.modalLenis = null;
    this.motion.unlockPageScroll();
  }
}
