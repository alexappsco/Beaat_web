'use client';

import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { useAuth } from 'src/auth/auth-context';
import { usePathname, useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors, layout } from 'src/theme/tokens';

import AccountSidebar from './account-sidebar';

const PUBLIC_ACCOUNT_PATHS = [paths.account.favorites, paths.account.messages];

function isActive(current: string, base: string) {
  return current === base || current.startsWith(`${base}/`);
}

export default function AccountShell({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isPublicPreview = PUBLIC_ACCOUNT_PATHS.some((p) => isActive(pathname, p));

  useEffect(() => {
    if (ready && !user && !isPublicPreview) {
      router.replace(paths.auth.login);
    }
  }, [ready, user, router, isPublicPreview]);

  if (!ready || (!user && !isPublicPreview)) {
    return <Box sx={{ minHeight: '60vh', bgcolor: colors.background }} />;
  }

  return (
    <Box sx={{ bgcolor: colors.background, minHeight: `calc(100vh - ${layout.headerHeight}px)`, py: 3 }}>
      <Container maxWidth={false} sx={{ maxWidth: layout.container, px: { xs: 2, md: 4, lg: 10 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'flex-start',
            gap: 3,
          }}
        >
          <AccountSidebar />
          <Box sx={{ flex: 1, minWidth: 0, width: '100%' }}>{children}</Box>
        </Box>
      </Container>
    </Box>
  );
}
