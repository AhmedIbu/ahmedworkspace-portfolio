import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { RevealTitle } from '../../directives/reveal-title';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, RevealTitle],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {}
