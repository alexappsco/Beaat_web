'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslations } from 'next-intl';

import { login } from 'src/auth/auth-service';
import { useAuth } from 'src/auth/auth-context';
import { createLoginSchema } from 'src/auth/schemas';
import { Link, useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AuthShell from './auth-shell';
import AuthCheckbox from './auth-checkbox';
import AuthTextField from './auth-text-field';

type FormValues = {
  identifier: string;
  password: string;
  remember: boolean;
};

export default function LoginView() {
  const t = useTranslations('Auth');
  const router = useRouter();
  const { loginUser } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(createLoginSchema(t)),
    defaultValues: { identifier: '', password: '', remember: true },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    const result = await login(values);
    setSubmitting(false);
    if (result.success) {
      loginUser();
      router.push(paths.home);
    }
  });

  return (
    <AuthShell
      brandTitle={t('loginBrandTitle')}
      brandSubtitle={t('loginBrandSubtitle')}
      brandPoints={[t('loginPoint1'), t('loginPoint2'), t('loginPoint3')]}
      backHref={paths.home}
      backLabel={t('backHome')}
      sideText={t('noAccount')}
      sideHref={paths.auth.register}
      sideLink={t('registerNow')}
    >
      <Stack spacing={2.5} component="form" onSubmit={onSubmit}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color: colors.ink, mb: 1 }}>
            {t('loginTitle')}
          </Typography>
          <Typography sx={{ color: colors.muted }}>{t('loginSubtitle')}</Typography>
        </Box>

        <AuthTextField
          label={t('identifier')}
          placeholder={t('identifierPlaceholder')}
          error={Boolean(errors.identifier)}
          helperText={errors.identifier?.message}
          {...register('identifier')}
        />
        <AuthTextField
          passwordToggle
          label={t('password')}
          placeholder={t('passwordPlaceholder')}
          error={Boolean(errors.password)}
          helperText={errors.password?.message}
          {...register('password')}
        />

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <FormControlLabel
            control={<AuthCheckbox defaultChecked {...register('remember')} />}
            label={t('remember')}
            sx={{ m: 0, '& .MuiFormControlLabel-label': { fontSize: 14, color: colors.ink } }}
          />
          <Box component={Link} href={paths.auth.forgotPassword} sx={{ color: colors.primary, fontSize: 14, fontWeight: 600 }}>
            {t('forgotPassword')}
          </Box>
        </Stack>

        <Button type="submit" variant="contained" size="large" disabled={submitting} sx={{ height: 48, borderRadius: '12px' }}>
          {t('loginAction')}
        </Button>

        <Divider>
          <Typography sx={{ color: colors.muted, fontSize: 13 }}>{t('orVia')}</Typography>
        </Divider>

        <Stack direction="row" spacing={1.5}>
          <Button
            fullWidth
            variant="outlined"
            sx={{ height: 44, borderRadius: '12px', borderColor: colors.primary, color: colors.primary, fontWeight: 600 }}
          >
            Google
          </Button>
          <Button
            fullWidth
            variant="outlined"
            sx={{ height: 44, borderRadius: '12px', borderColor: colors.primary, color: colors.primary, fontWeight: 600 }}
          >
            Apple
          </Button>
        </Stack>

        <Button
          component={Link}
          href={paths.auth.register}
          fullWidth
          variant="outlined"
          sx={{ height: 48, borderRadius: '12px', borderColor: colors.primary, color: colors.primary, fontWeight: 700 }}
        >
          {t('createNewAccount')}
        </Button>

        <Typography
          component={Link}
          href={paths.home}
          sx={{ textAlign: 'center', color: colors.ink, fontWeight: 600, fontSize: 14 }}
        >
          {t('browseGuest')}
        </Typography>
      </Stack>
    </AuthShell>
  );
}
