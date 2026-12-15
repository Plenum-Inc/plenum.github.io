'use client';

import Image from 'next/image';
import { useLanguage } from './i18n/LanguageProvider';

export default function Product() {
  const { copy } = useLanguage();

  return (
    <section id="product" className="product-section" aria-labelledby="product-title">
      <div className="section-shell">
        <h2 id="product-title" className="section-label">{copy.sections.products}</h2>
        <div className="product-layout">
          <a className="product-link" href="https://phold.store/" target="_blank" rel="noopener noreferrer" lang="en">
            <span className="product-name">
              <Image src="/logos/phold-logo.svg" alt="P" width={411} height={597} />hold
            </span>
            <em>Experimental Version</em>
          </a>
          <p className="product-description">{copy.productDescription}</p>
        </div>
      </div>
    </section>
  );
}
