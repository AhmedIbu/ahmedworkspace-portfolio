import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { RevealTitle } from '../../directives/reveal-title';
import { RevealStagger } from '../../directives/reveal-stagger';
import { Tilt } from '../../directives/tilt';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, RevealTitle, RevealStagger, Tilt],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  protected readonly marqueeTop = ['React.js', 'Angular 21', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'AWS Lambda', 'Docker', 'Kotlin'];
  protected readonly marqueeBottom = ['Express.js', 'Django', 'Tailwind CSS', 'Apollo Client', 'Firebase', 'Puppeteer', 'Jetpack Compose', 'Webpack', 'Vitest'];

  protected readonly cards = [
    { icon: '◈', title: 'Frontend', body: 'React.js · Angular 21 · TypeScript · JavaScript ES6+ · HTML5 · CSS3 · Tailwind · Bootstrap' },
    { icon: '◇', title: 'Backend', body: 'Node.js · Express · Python · Django · Flask · Java · REST APIs · GraphQL · Apollo' },
    { icon: '◆', title: 'Database', body: 'PostgreSQL · MySQL · SQLite · Firebase' },
    { icon: '✦', title: 'Cloud & DevOps', body: 'AWS Lambda · API Gateway · Docker · Git · GitHub' },
    { icon: '✧', title: 'Tools', body: 'Appsmith · Puppeteer · BigCommerce Stencil · Webpack · Vitest · Postman' },
    { icon: '✺', title: 'Soft Skills', body: 'Problem Solving · Cross-functional Collaboration · Communication' }
  ];
}
