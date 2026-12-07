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
  protected readonly marqueeTop = ['React', 'Angular 21', 'TypeScript', 'Node.js', 'GraphQL', 'PostgreSQL', 'AWS Lambda', 'Docker', 'Kotlin', 'Vue.js'];
  protected readonly marqueeBottom = ['Express', 'Django', 'Tailwind CSS', 'Apollo Client', 'Firebase', 'DynamoDB', 'Puppeteer', 'Jetpack Compose', 'Webpack', 'Vitest'];

  protected readonly cards = [
    { icon: '◈', title: 'Languages', body: 'TypeScript · JavaScript (ES6+) · Python · Kotlin · SQL · HTML5 · CSS3' },
    { icon: '◇', title: 'Frontend', body: 'React · Angular 21 (SSR, Signals, RxJS) · Vue.js · Apollo Client · Tailwind CSS · Angular Material' },
    { icon: '◆', title: 'Backend', body: 'Node.js · Express · GraphQL · REST APIs · Django · JWT auth · Stripe API' },
    { icon: '✦', title: 'Databases', body: 'PostgreSQL · Prisma · libSQL / SQLite · DynamoDB · Firebase' },
    { icon: '✧', title: 'Cloud & DevOps', body: 'AWS (Lambda, API Gateway, S3, CloudFront) · Docker · GitHub Actions CI/CD' },
    { icon: '✺', title: 'Mobile & Tools', body: 'Android: Kotlin · Jetpack Compose · Vitest · Puppeteer · Sharp · Webpack · BigCommerce Stencil · Postman · Git' }
  ];
}
