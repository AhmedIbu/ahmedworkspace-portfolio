import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  template: `
    <section class="section education">
      <p class="section__index" appReveal>Education</p>
      <div class="edu-card" appReveal="scale">
        <div>
          <h3>B.E. Computer Science &amp; Engineering</h3>
          <p>Hindusthan College of Engineering and Technology, Coimbatore</p>
        </div>
        <div class="edu-card__meta">
          <span>2020 — 2024</span>
          <span class="edu-card__cgpa">CGPA 8.5</span>
        </div>
      </div>
    </section>
  `,
  styleUrl: './education.css'
})
export class Education {}
