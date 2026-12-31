import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { brand } from '../brand';
import { SeoService } from '../seo';
import { ContactEmail } from './contact-email/contact-email';
import { ContactInstagram } from './contact-instagram/contact-instagram';

@Component({
  selector: 'app-home',
  imports: [ContactEmail, ContactInstagram],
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
