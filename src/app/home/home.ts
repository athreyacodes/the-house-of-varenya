import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { brand } from '../brand';
import { SeoService } from '../seo';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home {
  private readonly seo = inject(SeoService);

  protected readonly brand = brand;
  protected readonly year = new Date().getFullYear();

  constructor() {
    this.seo.apply();
  }
}
