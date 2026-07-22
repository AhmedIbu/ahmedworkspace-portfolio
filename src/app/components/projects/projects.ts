import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
import gsap from 'gsap';
import { Motion } from '../../core/motion';
import { ProjectModalState } from '../../core/project-modal-state';
import { Reveal } from '../../directives/reveal';
import { RevealTitle } from '../../directives/reveal-title';
import { RevealStagger } from '../../directives/reveal-stagger';
import { Tilt } from '../../directives/tilt';
import { Magnetic } from '../../directives/magnetic';
import { PROJECTS } from './projects-data';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, RevealTitle, RevealStagger, Tilt, Magnetic],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly modalState = inject(ProjectModalState);
  protected readonly activeFilter = signal('All');
  protected readonly filters = computed(() => ['All', ...new Set(PROJECTS.flatMap(p => p.tags))]);
  protected readonly filtered = computed(() =>
    this.activeFilter() === 'All' ? this.projects : this.projects.filter(p => p.tags.includes(this.activeFilter()))
  );

  private readonly host = inject(ElementRef).nativeElement as HTMLElement;
  private readonly motion = inject(Motion);
  private readonly injector = inject(Injector);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (this.motion.prefersReduced) return;
      const tweens: gsap.core.Animation[] = [];

      this.host.querySelectorAll<HTMLElement>('.project').forEach(project => {
        const flipped = project.classList.contains('project--flip');
        const visual = project.querySelector('.project__visual');
        const info = project.querySelector('.project__info');

        // Visual and text slide in from opposite sides
        const tl = gsap.timeline({
          scrollTrigger: { trigger: project, start: 'top 78%' }
        });
        tl.from(visual, { x: flipped ? 90 : -90, opacity: 0, duration: 1, ease: 'power3.out' })
          .from(info, { x: flipped ? -70 : 70, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.75');
        tweens.push(tl);

        // Subtle parallax float of the mockup while scrolling through
        tweens.push(gsap.to(visual, {
          y: -34, ease: 'none',
          scrollTrigger: { trigger: project, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
        }));
      });

      destroyRef.onDestroy(() => tweens.forEach(t => {
        (t as gsap.core.Tween).scrollTrigger?.kill();
        t.kill();
      }));
    });
  }

  protected setFilter(tag: string): void {
    if (tag === this.activeFilter()) return;
    const items = this.host.querySelectorAll<HTMLElement>('.project');
    if (this.motion.prefersReduced || !items.length) {
      this.activeFilter.set(tag);
      return;
    }
    // Fade the current cards out, swap the list, fade the new set in
    gsap.to(items, {
      opacity: 0, y: 14, duration: 0.25, ease: 'power2.out',
      onComplete: () => {
        this.activeFilter.set(tag);
        afterNextRender(() => {
          const fresh = this.host.querySelectorAll<HTMLElement>('.project');
          gsap.fromTo(fresh,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.25, stagger: 0.05, ease: 'power2.out' });
        }, { injector: this.injector });
      }
    });
  }
}
