'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import AddIcon from '@mui/icons-material/Add';
import { useLocale, useTranslations } from 'next-intl';

import { Link } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AuthShell from './auth-shell';

const ACTIONS = [
  { titleKey: 'successVerifyTitle', subtitleKey: 'successVerifyHint', icon: <ShieldOutlinedIcon /> },
  { titleKey: 'successProfileTitle', subtitleKey: 'successProfileHint', icon: <PersonOutlineIcon /> },
  { titleKey: 'successAdTitle', subtitleKey: 'successAdHint', icon: <AddIcon /> },
] as const;

export default function SuccessView() {
  const t = useTranslations('Auth');
  const locale = useLocale();

  return (
    <AuthShell
      brandTitle={t('successBrandTitle')}
      brandSubtitle={t('successBrandSubtitle')}
      brandPoints={[t('successPoint1'), t('successPoint2'), t('successPoint3')]}
      backHref={paths.home}
      backLabel={t('home')}
      sideText={t('needHelp')}
      sideHref={paths.help}
      sideLink={t('helpCenter')}
    >
      <Stack spacing={2.5} alignItems="center">
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            bgcolor: '#DCFCE7',
            color: colors.success,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              bgcolor: colors.success,
              color: colors.white,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <CheckIcon />
          </Box>
        </Box>

        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color: colors.ink, mb: 1 }}>
            {t('successTitle')}
          </Typography>
          <Typography sx={{ color: colors.muted }}>{t('successSubtitle')}</Typography>
        </Box>

        <Stack spacing={1.5} sx={{ width: '100%' }}>
          {ACTIONS.map((item) => (
            <Box
              key={item.titleKey}
              component={Link}
              href={paths.account.root}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: 2,
                py: 1.5,
                borderRadius: '14px',
                bgcolor: '#F8FAFC',
                border: `1px solid ${colors.line}`,
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '12px',
                  bgcolor: colors.tint,
                  color: colors.primary,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                {item.icon}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 700, color: colors.ink }}>{t(item.titleKey)}</Typography>
                <Typography sx={{ fontSize: 13, color: colors.muted }}>{t(item.subtitleKey)}</Typography>
              </Box>
              <ArrowBackIcon sx={{ color: colors.muted, transform: locale === 'ar' ? 'none' : 'scaleX(-1)' }} />
            </Box>
          ))}
        </Stack>

        <Button
          component={Link}
          href={paths.account.root}
          variant="contained"
          size="large"
          fullWidth
          sx={{ height: 48, borderRadius: '12px' }}
        >
          {t('goDashboard')}
        </Button>
      </Stack>
    </AuthShell>
  );
}
