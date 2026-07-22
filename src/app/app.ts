import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import gsap from 'gsap';
import { Motion } from './core/motion';
import { ProjectModalState } from './core/project-modal-state';
import { Reveal } from './directives/reveal';
import { Preloader } from './components/preloader/preloader';
import { Starfield } from './components/starfield/starfield';
import { Nav } from './components/nav/nav';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';
import { ProjectModal } from './components/projects/project-modal';
import { Education } from './components/education/education';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, Preloader, Starfield, Nav, Hero, About, Skills, Experience, Projects, ProjectModal, Education, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly scrollProgress = signal(0);
  protected readonly year = new Date().getFullYear();
  protected readonly modalState = inject(ProjectModalState);

  constructor() {
    const host = inject(ElementRef).nativeElement as HTMLElement;
    const motion = inject(Motion);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      motion.start();

      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.scrollProgress.set(max > 0 ? window.scrollY / max : 0);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));

      // Ambient orbs drift toward the pointer
      if (motion.pointerFx) {
        const orbs = host.querySelectorAll<HTMLElement>('.orb');
        const onMouse = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          orbs.forEach(orb => {
            const depth = parseFloat(orb.dataset['depth'] ?? '0.05');
            gsap.to(orb, { x: nx * depth * 900, y: ny * depth * 900, duration: 1.6, ease: 'power2.out' });
          });
        };
        document.addEventListener('mousemove', onMouse);
        destroyRef.onDestroy(() => document.removeEventListener('mousemove', onMouse));
      }
    });
  }
}
