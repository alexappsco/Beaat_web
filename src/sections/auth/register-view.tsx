'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import { useTranslations } from 'next-intl';

import type { RegisterMethod } from 'src/auth/types';
import { useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AuthShell from './auth-shell';
import AuthStepper from './auth-stepper';

const METHODS: Array<{
  id: RegisterMethod;
  titleKey: string;
  subtitleKey: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'phone',
    titleKey: 'methodPhone',
    subtitleKey: 'methodPhoneHint',
    icon: <PersonOutlineIcon sx={{ fontSize: 20 }} />,
  },
  {
    id: 'google',
    titleKey: 'methodGoogle',
    subtitleKey: 'methodGoogleHint',
    icon: (
      <Typography sx={{ fontWeight: 700, fontSize: 18, color: colors.primary, lineHeight: 1 }}>G</Typography>
    ),
  },
  {
    id: 'apple',
    titleKey: 'methodApple',
    subtitleKey: 'methodAppleHint',
    icon: (
      <Typography sx={{ fontWeight: 700, fontSize: 18, color: colors.primary, lineHeight: 1 }}>A</Typography>
    ),
  },
];

export default function RegisterView() {
  const t = useTranslations('Auth');
  const router = useRouter();
  const [method, setMethod] = useState<RegisterMethod>('phone');

  const handleContinue = () => {
    if (method === 'phone') {
      router.push(paths.auth.registerDetails);
    }
  };

  return (
    <AuthShell
      brandTitle={t('registerBrandTitle')}
      brandSubtitle={t('registerBrandSubtitle')}
      brandPoints={[t('registerPoint1'), t('registerPoint2'), t('registerPoint3')]}
      backHref={paths.home}
      backLabel={t('backHome')}
      sideText={t('haveAccount')}
      sideHref={paths.auth.login}
      sideLink={t('loginAction')}
    >
      <Stack spacing={2.5}>
        <AuthStepper current={1} />

        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color: colors.ink, mb: 1 }}>
            {t('registerTitle')}
          </Typography>
          <Typography sx={{ color: colors.muted }}>{t('registerSubtitle')}</Typography>
        </Box>

        <Stack spacing={1.5}>
          {METHODS.map((item) => {
            const selected = method === item.id;
            return (
              <Box
                key={item.id}
                onClick={() => setMethod(item.id)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2,
                  py: 1.5,
                  borderRadius: '14px',
                  cursor: 'pointer',
                  border: `1.5px solid ${selected ? colors.primary : colors.line}`,
                  bgcolor: selected ? colors.tint : colors.white,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '12px',
                    bgcolor: selected ? '#DBEAFE' : '#F8FAFC',
                    color: colors.primary,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 700, color: colors.ink }}>{t(item.titleKey)}</Typography>
                  <Typography sx={{ fontSize: 13, color: colors.muted }}>{t(item.subtitleKey)}</Typography>
                </Box>
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    border: `2px solid ${selected ? colors.primary : '#CBD5E1'}`,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  {selected && <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: colors.primary }} />}
                </Box>
              </Box>
            );
          })}
        </Stack>

        <Button
          variant="contained"
          size="large"
          onClick={handleContinue}
          sx={{ height: 48, borderRadius: '12px' }}
        >
          {t('continue')}
        </Button>

        <Typography sx={{ textAlign: 'center', color: colors.muted, fontSize: 13 }}>
          {t('registerLegal')}
        </Typography>
      </Stack>
    </AuthShell>
  );
}
