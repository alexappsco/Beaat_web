'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslations } from 'next-intl';

import { forgotPassword } from 'src/auth/auth-service';
import { savePendingAuth } from 'src/auth/auth-session';
import { createForgotPasswordSchema } from 'src/auth/schemas';
import { Link, useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AuthShell from './auth-shell';
import AuthTextField from './auth-text-field';

type FormValues = {
  identifier: string;
};

export default function ForgotPasswordView() {
  const t = useTranslations('Auth');
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(createForgotPasswordSchema(t)),
    defaultValues: { identifier: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    const result = await forgotPassword(values);
    setSubmitting(false);
    if (result.success) {
      savePendingAuth({ flow: 'reset', identifier: values.identifier });
      router.push(`${paths.auth.verify}?flow=reset`);
    }
  });

  return (
    <AuthShell
      brandTitle={t('forgotBrandTitle')}
      brandSubtitle={t('forgotBrandSubtitle')}
      brandPoints={[t('forgotPoint1'), t('forgotPoint2'), t('forgotPoint3')]}
      backHref={paths.auth.login}
      backLabel={t('loginAction')}
      sideText={t('noAccount')}
      sideHref={paths.auth.register}
      sideLink={t('registerNow')}
    >
      <Stack spacing={3} component="form" onSubmit={onSubmit} alignItems="center">
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            bgcolor: colors.tint,
            color: colors.primary,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <LockOutlinedIcon />
        </Box>

        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color: colors.ink, mb: 1 }}>
            {t('forgotTitle')}
          </Typography>
          <Typography sx={{ color: colors.muted }}>{t('forgotSubtitle')}</Typography>
        </Box>

        <Box sx={{ width: '100%' }}>
          <AuthTextField
            label={t('identifier')}
            placeholder={t('identifierPlaceholder')}
            error={Boolean(errors.identifier)}
            helperText={errors.identifier?.message}
            {...register('identifier')}
          />
        </Box>

        <Button type="submit" variant="contained" size="large" fullWidth disabled={submitting} sx={{ height: 48, borderRadius: '12px' }}>
          {t('forgotAction')}
        </Button>

        <Typography
          component={Link}
          href={paths.auth.login}
          sx={{ color: colors.ink, fontWeight: 600, fontSize: 14 }}
        >
          {t('backToLogin')}
        </Typography>
      </Stack>
    </AuthShell>
  );
}
