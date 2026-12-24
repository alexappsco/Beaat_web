'use client';

import { ReactNode, useMemo } from 'react';
import { prefixer } from 'stylis';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';

type Props = {
  children: ReactNode;
  direction: 'rtl' | 'ltr';
};

export default function RtlCacheProvider({ children, direction }: Props) {
  const cache = useMemo(
    () =>
      createCache({
        key: direction === 'rtl' ? 'muirtl' : 'muiltr',
        stylisPlugins: direction === 'rtl' ? [prefixer, rtlPlugin] : [prefixer],
      }),
    [direction]
  );

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
