'use client';

import { usePathname } from 'src/i18n/routing';

import Header from './header';

type Props = {
  children: React.ReactNode;
};

export default function AppChrome({ children }: Props) {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/auth');

  return (
    <>
      {!isAuthPage && <Header />}
      {children}
    </>
  );
}
