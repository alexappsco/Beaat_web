'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useLocale } from 'next-intl';

import { Link } from 'src/i18n/routing';
import { colors } from 'src/theme/tokens';

import AuthBrandPanel from './auth-brand-panel';

type Props = {
  brandTitle: string;
  brandSubtitle: string;
  brandPoints: string[];
  backHref: string;
  backLabel: string;
  sideText?: string;
  sideHref?: string;
  sideLink?: string;
  children: React.ReactNode;
};

export default function AuthShell({
  brandTitle,
  brandSubtitle,
  brandPoints,
  backHref,
  backLabel,
  sideText,
  sideHref,
  sideLink,
  children,
}: Props) {
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#F4F7FB',
        px: { xs: 0, md: 3 },
        py: { xs: 0, md: 3 },
      }}
      dir="ltr"
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1180,
          minHeight: { xs: '100vh', md: 'calc(100vh - 48px)' },
          display: 'flex',
          flexDirection: 'row',
          overflow: 'hidden',
          bgcolor: colors.white,
          borderRadius: { xs: 0, md: '28px' },
          boxShadow: { xs: 'none', md: '0 24px 60px rgba(15, 23, 42, 0.08)' },
        }}
      >
        <AuthBrandPanel title={brandTitle} subtitle={brandSubtitle} points={brandPoints} />

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            px: { xs: 2.5, sm: 5, lg: 7 },
            py: { xs: 3, md: 4 },
          }}
          dir={dir}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box
              component={Link}
              href={backHref}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                color: colors.muted,
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              <ArrowBackIcon sx={{ fontSize: 18, transform: locale === 'ar' ? 'scaleX(-1)' : 'none' }} />
              {backLabel}
            </Box>

            {(sideText || sideLink) && (
              <Box sx={{ fontSize: 14, color: colors.muted }}>
                {sideText}{' '}
                {sideHref && sideLink && (
                  <Box component={Link} href={sideHref} sx={{ color: colors.primary, fontWeight: 600 }}>
                    {sideLink}
                  </Box>
                )}
              </Box>
            )}
          </Stack>

          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              py: { xs: 4, md: 5 },
            }}
          >
            <Box sx={{ width: '100%', maxWidth: 440 }}>{children}</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
