'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import { useTranslations } from 'next-intl';

import { colors } from 'src/theme/tokens';

type Props = {
  current: 1 | 2 | 3;
};

export default function AuthStepper({ current }: Props) {
  const t = useTranslations('Auth');
  const steps = [t('stepMethod'), t('stepDetails'), t('stepVerify')];

  return (
    <Stack direction="row" alignItems="center" justifyContent="center" spacing={1.5} sx={{ mb: 1 }}>
      {steps.map((label, index) => {
        const step = (index + 1) as 1 | 2 | 3;
        const done = step < current;
        const active = step === current;

        return (
          <Stack key={label} direction="row" alignItems="center" spacing={1}>
            {index > 0 && (
              <Box sx={{ width: 36, height: 1, bgcolor: colors.line, display: { xs: 'none', sm: 'block' } }} />
            )}
            <Stack direction="row" alignItems="center" spacing={0.75}>
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: done || active ? colors.primary : '#F1F5F9',
                  color: done || active ? colors.white : colors.muted,
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                {done ? <CheckIcon sx={{ fontSize: 16 }} /> : step}
              </Box>
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: active ? 700 : 500,
                  color: active || done ? colors.ink : colors.muted,
                  display: { xs: 'none', sm: 'block' },
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </Typography>
            </Stack>
          </Stack>
        );
      })}
    </Stack>
  );
}
