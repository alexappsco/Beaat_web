'use client';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import GoogleIcon from '@mui/icons-material/Google';
import AppleIcon from '@mui/icons-material/Apple';
import { useTranslations } from 'next-intl';

import { colors, radius } from 'src/theme/tokens';

export default function SocialAuth() {
  const t = useTranslations('Auth');

  return (
    <Stack spacing={2}>
      <Divider>
        <Typography sx={{ color: colors.muted, fontSize: 13 }}>{t('orContinue')}</Typography>
      </Divider>
      <Stack direction="row" spacing={1.5}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<GoogleIcon />}
          sx={{ borderColor: colors.line, color: colors.ink, borderRadius: `${radius.sm}px` }}
        >
          Google
        </Button>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<AppleIcon />}
          sx={{ borderColor: colors.line, color: colors.ink, borderRadius: `${radius.sm}px` }}
        >
          Apple
        </Button>
      </Stack>
    </Stack>
  );
}
