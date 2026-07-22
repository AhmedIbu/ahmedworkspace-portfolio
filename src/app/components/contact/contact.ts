import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { RevealTitle } from '../../directives/reveal-title';
import { RevealStagger } from '../../directives/reveal-stagger';
import { Magnetic } from '../../directives/magnetic';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, RevealTitle, RevealStagger, Magnetic],
  template: `
    <section class="section contact" id="contact">
      <p class="section__index" appReveal>Contact</p>
      <h2 class="contact__title" appRevealTitle>Let's build something<br /><span class="accent">together.</span></h2>
      <a href="mailto:ibrahim.offl24@gmail.com" class="contact__email" data-hover appMagnetic appReveal="scale">ibrahim.offl24&#64;gmail.com</a>
      <div class="contact__links" appRevealStagger>
        <a href="tel:+918925043780" data-hover appMagnetic>+91 89250 43780</a>
        <a href="https://www.linkedin.com/in/ahmed-ibrahim-08aa3923b/" target="_blank" rel="noopener" data-hover appMagnetic>LinkedIn ↗</a>
        <a href="https://github.com/AhmedIbu" target="_blank" rel="noopener" data-hover appMagnetic>GitHub ↗</a>
      </div>
    </section>
  `,
  styleUrl: './contact.css'
})
export class Contact {}
