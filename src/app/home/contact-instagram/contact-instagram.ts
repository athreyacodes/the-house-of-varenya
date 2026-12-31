import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';

import { brand } from '../../brand';
import { writeClipboard } from '../../clipboard';

@Component({
  selector: 'app-contact-instagram',
  templateUrl: './contact-instagram.html',
  styleUrl: './contact-instagram.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactInstagram {
  private readonly destroyRef = inject(DestroyRef);
  private resetTimer: ReturnType<typeof setTimeout> | undefined;

  protected readonly brand = brand;
  protected readonly copied = signal(false);
  protected readonly instagramId = brand.instagramHandle.replace(/^@/, '');

  constructor() {
    this.destroyRef.onDestroy(() => clearTimeout(this.resetTimer));
  }

  protected async copyInstagramId(): Promise<void> {
    const copied = await writeClipboard(this.instagramId);
    if (!copied) {
      this.copied.set(false);
      return;
    }

    this.copied.set(true);
    clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(() => this.copied.set(false), 1600);
  }
}
