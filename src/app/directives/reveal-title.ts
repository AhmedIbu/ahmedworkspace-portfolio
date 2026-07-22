import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import gsap from 'gsap';
import { Motion } from '../core/motion';

/**
 * Cinematic heading reveal: the element rises out of a clipping mask
 * when it scrolls into view. Safe for gradient (background-clip) text —
 * inline styles are cleared once the sweep completes.
 */
@Directive({ selector: '[appRevealTitle]' })
export class RevealTitle {
  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    const motion = inject(Motion);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.prefersReduced) return;
      const tween = gsap.fromTo(el,
        { y: 70, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
        {
          y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1, ease: 'power4.out',
          // clearProps in the vars gets applied by ScrollTrigger's refresh
          // revert, un-hiding the title early — clear on completion instead
          onComplete: () => gsap.set(el, { clearProps: 'all' }),
          scrollTrigger: { trigger: el, start: 'top 85%' }
        });
      destroyRef.onDestroy(() => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    });
  }
}
