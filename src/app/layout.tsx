import React from 'react';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';

import '../global.css';

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-ibm-plex-sans-arabic',
});

export const metadata = {
  title: 'بيعات',
  description: 'منصة بيعات للبيع والشراء',
};

export const viewport = {
  themeColor: '#2563EB',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexSansArabic.variable}>
      <body className={ibmPlexSansArabic.className}>{children}</body>
    </html>
  );
}
