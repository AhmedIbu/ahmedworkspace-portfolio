import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { Motion } from '../core/motion';

/**
 * 3D-tilts the element (or its inner `.mock`) toward the pointer and feeds
 * `--mx` / `--my` custom properties for spotlight hover effects.
 */
@Directive({ selector: '[appTilt]' })
export class Tilt {
  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    const motion = inject(Motion);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!motion.pointerFx) return;
      const target = el.querySelector<HTMLElement>('.mock') ?? el;

      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', px * 100 + '%');
        el.style.setProperty('--my', py * 100 + '%');
        gsap.to(target, {
          rotateY: (px - 0.5) * 10,
          rotateX: (0.5 - py) * 8,
          transformPerspective: 900,
          duration: 0.5, ease: 'power2.out'
        });
      };
      const onLeave = () => {
        gsap.to(target, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' });
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      destroyRef.onDestroy(() => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    });
  }
}
