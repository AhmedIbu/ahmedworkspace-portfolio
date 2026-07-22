import { Injectable, signal } from '@angular/core';
import type { Project } from '../components/projects/projects-data';

/**
 * Which project's detail modal is open. Lives outside the Projects
 * component so the modal itself can render at the app root — nested
 * under <main> it would be trapped inside main's stacking context and
 * could never appear above the fixed nav regardless of z-index.
 */
@Injectable({ providedIn: 'root' })
export class ProjectModalState {
  readonly active = signal<Project | null>(null);

  open(project: Project): void {
    this.active.set(project);
  }

  close(): void {
    this.active.set(null);
  }
}
