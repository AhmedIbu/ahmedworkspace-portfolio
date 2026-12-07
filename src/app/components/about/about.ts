import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { RevealTitle } from '../../directives/reveal-title';
import { RevealStagger } from '../../directives/reveal-stagger';
import { CountUp } from '../../directives/count-up';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, RevealTitle, RevealStagger, CountUp],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  protected readonly stats = [
    { value: 2, suffix: '+ yrs', label: 'Production experience' },
    { value: 63, suffix: '', label: 'REST endpoints re-architected' },
    { value: 100, suffix: '+', label: 'Dashboard users served' },
    { value: 40, suffix: '%', label: 'Faster API responses' }
  ];
}
