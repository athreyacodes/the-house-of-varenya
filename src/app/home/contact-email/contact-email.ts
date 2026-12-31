import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';

import { brand } from '../../brand';
import { writeClipboard } from '../../clipboard';

@Component({
  selector: 'app-contact-email',
  templateUrl: './contact-email.html',
  styleUrl: './contact-email.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { ngSkipHydration: 'true' }
})
export class ContactEmail {
  private readonly destroyRef = inject(DestroyRef);
  private resetTimer: ReturnType<typeof setTimeout> | undefined;

  protected readonly brand = brand;
  protected readonly copied = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => clearTimeout(this.resetTimer));
  }

  protected async copyEmail(): Promise<void> {
    const copied = await writeClipboard(this.brand.email);
    if (!copied) {
      this.copied.set(false);
      return;
    }

    this.copied.set(true);
    clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(() => this.copied.set(false), 1600);
  }
}
