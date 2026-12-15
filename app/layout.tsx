import type { Metadata } from 'next';
import { Geist } from "next/font/google";

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import LanguageProvider from '@/components/i18n/LanguageProvider';
import { translations } from '@/components/i18n/translations';
import "./globals.css";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const title = translations.en.title;
const description = 'Reimagining the physical, leveraging the digital. We build products that spark everyday wonder.';

export const metadata: Metadata = {
  description,
  openGraph: { title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={geist.variable}>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
