import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, computed, effect,
  inject, input, output, signal, untracked, viewChild
} from '@angular/core';
import gsap from 'gsap';
import Lenis from 'lenis';
import { Motion } from '../../core/motion';
import { type Project, projectThumb } from './projects-data';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Case-study modal: problem → what I built → impact, role, stack and an
 * optional live link. Backdrop click, ✕ or Escape closes it; focus is
 * trapped inside while open and handed back to the opener on close.
 * Screenshots use manual prev/next and never auto-advance.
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
  protected readonly galleryFailed = signal(false);
  /** Screenshots, or the `<id>.webp` thumbnail convention when none are listed. */
  protected readonly gallery = computed(() => {
    const p = this.project();
    if (!p) return [];
    return p.images?.length ? p.images : [projectThumb(p)];
  });

  private readonly shotImg = viewChild<ElementRef<HTMLImageElement>>('shotImg');
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private readonly modalEl = viewChild<ElementRef<HTMLElement>>('modalEl');
  private readonly modalContentEl = viewChild<ElementRef<HTMLElement>>('modalContentEl');
  private readonly motion = inject(Motion);
  /** The project currently painted into the <img>: tells a fresh open from a next/prev click. */
  private mountedProject: Project | null = null;
  /** Element focused before opening, so focus can return there on close. */
  private returnFocus: HTMLElement | null = null;

  private modalLenis: Lenis | null = null;
  private modalLenisRaf = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.project()) this.closed.emit();
    };
    document.addEventListener('keydown', onKey);
    destroyRef.onDestroy(() => document.removeEventListener('keydown', onKey));

    // Focus management: move focus in on open, give it back on close.
    effect(() => {
      const btn = this.closeBtn()?.nativeElement;
      if (btn && !this.returnFocus) {
        this.returnFocus = (document.activeElement as HTMLElement | null) ?? document.body;
        btn.focus({ preventScroll: true });
      } else if (!btn && this.returnFocus) {
        const target = this.returnFocus;
        this.returnFocus = null;
        target.focus({ preventScroll: true });
      }
    });

    // Reset per-project gallery state when a different project opens.
    effect(() => {
      this.project();
      untracked(() => this.galleryFailed.set(false));
    });

    // Freeze the page's own scroll while open, and give the modal its own
    // Lenis instance scoped to its backdrop: same eased feel as the page.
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

    // Screenshot viewer: set the first image on open, crossfade on prev/next.
    effect(() => {
      const p = this.project();
      const images = this.gallery();
      const idx = this.imageIndex();
      const img = this.shotImg()?.nativeElement;
      if (!p || !img || !images.length) {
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
        img.src = images[0];
        gsap.set(img, { opacity: 1 });
        return;
      }

      const src = images[idx];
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

  /** Keep Tab / Shift+Tab cycling inside the dialog. */
  protected onKeydown(e: KeyboardEvent): void {
    if (e.key !== 'Tab') return;
    const root = this.modalContentEl()?.nativeElement;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE))
      .filter(el => el.offsetParent !== null || el === document.activeElement);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  protected next(): void {
    const total = this.gallery().length;
    if (total > 1) this.imageIndex.update(i => (i + 1) % total);
  }

  protected prev(): void {
    const total = this.gallery().length;
    if (total > 1) this.imageIndex.update(i => (i - 1 + total) % total);
  }

  private teardownModalScroll(): void {
    cancelAnimationFrame(this.modalLenisRaf);
    this.modalLenis?.destroy();
    this.modalLenis = null;
    this.motion.unlockPageScroll();
  }
}
