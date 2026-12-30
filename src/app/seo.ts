import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { brand } from './brand';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  apply(): void {
    const pageUrl = `${brand.website}/`;
    const imageUrl = `${brand.website}${brand.ogImagePath}`;

    this.title.setTitle(brand.title);
    this.meta.updateTag({ name: 'description', content: brand.description });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.meta.updateTag({ name: 'theme-color', content: brand.themeColor });
    this.meta.updateTag({ name: 'author', content: brand.name });

    this.meta.updateTag({ property: 'og:title', content: brand.title });
    this.meta.updateTag({ property: 'og:description', content: brand.description });
    this.meta.updateTag({ property: 'og:url', content: pageUrl });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: brand.name });
    this.meta.updateTag({ property: 'og:locale', content: 'en_IN' });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: brand.ogImageAlt });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: brand.title });
    this.meta.updateTag({ name: 'twitter:description', content: brand.description });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:image:alt', content: brand.ogImageAlt });

    this.setCanonical(pageUrl);
    this.setStructuredData();
  }

  private setCanonical(url: string): void {
    let link = this.document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setStructuredData(): void {
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${brand.website}/#organization`,
          name: brand.name,
          url: `${brand.website}/`,
          email: brand.email,
          logo: `${brand.website}${brand.logoPath}`,
          sameAs: [brand.instagramUrl],
          address: {
            '@type': 'PostalAddress',
            addressLocality: brand.locality,
            addressRegion: brand.region,
            addressCountry: brand.country
          }
        },
        {
          '@type': 'WebSite',
          '@id': `${brand.website}/#website`,
          name: brand.name,
          url: `${brand.website}/`,
          publisher: { '@id': `${brand.website}/#organization` }
        }
      ]
    };

    let script = this.document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
