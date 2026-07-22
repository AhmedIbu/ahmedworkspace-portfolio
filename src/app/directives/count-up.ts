import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Motion } from '../core/motion';

/** Animates the element's text from 0 to the given number when scrolled into view. */
@Directive({ selector: '[appCountUp]' })
export class CountUp {
  readonly value = input.required<number>({ alias: 'appCountUp' });

  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    const motion = inject(Motion);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const target = this.value();
      if (motion.prefersReduced) {
        el.textContent = String(target);
        return;
      }
      const counter = { val: 0 };
      const trigger = ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => {
          gsap.to(counter, {
            val: target, duration: 1.6, ease: 'power2.out',
            onUpdate: () => { el.textContent = String(Math.round(counter.val)); }
          });
        }
      });
      destroyRef.onDestroy(() => trigger.kill());
    });
  }
}
