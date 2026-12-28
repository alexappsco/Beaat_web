'use client';

import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { useAuth } from 'src/auth/auth-context';
import { useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors, layout } from 'src/theme/tokens';

import AccountSidebar from './account-sidebar';

export default function AccountShell({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) {
      router.replace(paths.auth.login);
    }
  }, [ready, user, router]);

  if (!ready || !user) {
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
