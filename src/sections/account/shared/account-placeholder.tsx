'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

import { colors } from 'src/theme/tokens';

type Props = {
  titleKey: 'ads' | 'messages' | 'favorites' | 'wallet' | 'rewards' | 'verify' | 'settings';
};

export default function AccountPlaceholder({ titleKey }: Props) {
  const t = useTranslations('Account');

  return (
    <Box
      sx={{
        bgcolor: colors.white,
        borderRadius: '16px',
        border: `1px solid ${colors.line}`,
        p: 3,
        minHeight: 280,
      }}
    >
      <Typography sx={{ fontSize: 28, fontWeight: 700, color: colors.ink, mb: 1 }}>{t(titleKey)}</Typography>
      <Typography sx={{ color: colors.muted }}>{t('comingSoon')}</Typography>
    </Box>
  );
}
