'use client';

import { useEffect } from 'react';

type Props = {
  locale: string;
  dir: 'rtl' | 'ltr';
};

export default function HtmlAttributes({ locale, dir }: Props) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return null;
}
