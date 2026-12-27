'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';

import { colors } from 'src/theme/tokens';

type Props = {
  title: string;
  subtitle: string;
  points: string[];
};

export default function AuthBrandPanel({ title, subtitle, points }: Props) {
  const t = useTranslations('Auth');
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: { md: '46%', lg: '44%' },
        minHeight: '100%',
        alignSelf: 'stretch',
        px: { md: 4.5, lg: 5.5 },
        py: 5,
        color: colors.white,
        bgcolor: colors.primary,
      }}
      dir={dir}
    >
      <Box
        sx={{
          position: 'absolute',
          width: 280,
          height: 280,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.10)',
          top: -70,
          insetInlineStart: -40,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 340,
          height: 340,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.10)',
          bottom: -80,
          insetInlineEnd: -90,
        }}
      />

      <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'flex-start' }}>
        <Stack
          direction="row"
          spacing={1.25}
          alignItems="center"
          sx={{
            bgcolor: '#0B1220',
            borderRadius: '14px',
            px: 1.5,
            py: 1,
          }}
        >
          <Image src="/logo/mark.png" alt={t('brand')} width={32} height={32} />
          <Typography sx={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{t('brand')}</Typography>
        </Stack>
      </Box>

      <Box sx={{ position: 'relative', maxWidth: 460 }}>
        <Typography sx={{ fontSize: { md: 30, lg: 34 }, lineHeight: 1.3, fontWeight: 700, mb: 2 }}>
          {title}
        </Typography>
        <Typography sx={{ fontSize: 16, lineHeight: '28px', color: 'rgba(255,255,255,0.88)', mb: 3 }}>
          {subtitle}
        </Typography>
        <Stack spacing={1.5}>
          {points.map((point) => (
            <Stack key={point} direction="row" spacing={1.25} alignItems="center">
              <Box
                sx={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  bgcolor: colors.white,
                  color: colors.primary,
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <CheckIcon sx={{ fontSize: 14 }} />
              </Box>
              <Typography sx={{ fontSize: 15, lineHeight: '24px' }}>{point}</Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
