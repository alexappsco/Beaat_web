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

import { resetPassword } from 'src/auth/auth-service';
import { clearPendingAuth, readPendingAuth } from 'src/auth/auth-session';
import { createResetPasswordSchema } from 'src/auth/schemas';
import { useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AuthShell from './auth-shell';
import AuthTextField from './auth-text-field';

type FormValues = {
  password: string;
  confirmPassword: string;
};

export default function ResetPasswordView() {
  const t = useTranslations('Auth');
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(createResetPasswordSchema(t)),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    const pending = readPendingAuth();
    setSubmitting(true);
    const result = await resetPassword({
      identifier: pending?.identifier || '',
      password: values.password,
      confirmPassword: values.confirmPassword,
    });
    setSubmitting(false);

    if (result.success) {
      clearPendingAuth();
      router.push(paths.auth.login);
    }
  });

  return (
    <AuthShell
      brandTitle={t('forgotBrandTitle')}
      brandSubtitle={t('forgotBrandSubtitle')}
      brandPoints={[t('forgotPoint1'), t('forgotPoint2'), t('forgotPoint3')]}
      backHref={paths.auth.login}
      backLabel={t('loginAction')}
    >
      <Stack spacing={3} component="form" onSubmit={onSubmit}>
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            bgcolor: colors.tint,
            color: colors.primary,
            display: 'grid',
            placeItems: 'center',
            mx: 'auto',
          }}
        >
          <LockOutlinedIcon />
        </Box>

        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color: colors.ink, mb: 1 }}>
            {t('resetTitle')}
          </Typography>
          <Typography sx={{ color: colors.muted }}>{t('resetSubtitle')}</Typography>
        </Box>

        <AuthTextField
          passwordToggle
          label={t('newPassword')}
          placeholder={t('passwordMinPlaceholder')}
          error={Boolean(errors.password)}
          helperText={errors.password?.message}
          {...register('password')}
        />
        <AuthTextField
          passwordToggle
          label={t('confirmPassword')}
          error={Boolean(errors.confirmPassword)}
          helperText={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button type="submit" variant="contained" size="large" disabled={submitting} sx={{ height: 48, borderRadius: '12px' }}>
          {t('resetAction')}
        </Button>
      </Stack>
    </AuthShell>
  );
}
