import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { Motion } from '../../core/motion';
import { Theme } from '../../core/theme';

interface Star {
  x: number; y: number; r: number;
  base: number; speed: number; phase: number;
}

/** Fullscreen canvas of gently twinkling stars. */
@Component({
  selector: 'app-starfield',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #canvas></canvas>`,
  styles: `canvas { position: fixed; inset: 0; z-index: 0; pointer-events: none; }`
})
export class Starfield {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const motion = inject(Motion);
    const theme = inject(Theme);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (motion.prefersReduced) return;
      const canvas = this.canvas().nativeElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const STAR_COUNT = 140;
      const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.3 + 0.3,
        base: Math.random() * 0.5 + 0.15,
        speed: Math.random() * 0.9 + 0.3,
        phase: Math.random() * Math.PI * 2
      }));

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener('resize', resize);

      let rafId = 0;
      const draw = (t: number) => {
        // pale stars on the dark sky, muted purple on the light one
        const rgb = theme.mode() === 'dark' ? '200, 190, 255' : '110, 95, 180';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const s of stars) {
          const alpha = s.base + Math.sin(t * 0.001 * s.speed + s.phase) * s.base;
          ctx.beginPath();
          ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${Math.max(alpha, 0.05)})`;
          ctx.fill();
        }
        rafId = requestAnimationFrame(draw);
      };
      rafId = requestAnimationFrame(draw);

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      });
    });
  }
}
