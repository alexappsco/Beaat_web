'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslations } from 'next-intl';

import { register as registerAccount } from 'src/auth/auth-service';
import { savePendingAuth } from 'src/auth/auth-session';
import { createRegisterSchema } from 'src/auth/schemas';
import { useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AuthShell from './auth-shell';
import AuthStepper from './auth-stepper';
import AuthCheckbox from './auth-checkbox';
import AuthTextField from './auth-text-field';
import AuthPhoneField from './auth-phone-field';

type FormValues = {
  name: string;
  phone: string;
  email?: string;
  inviteCode?: string;
  password: string;
  acceptTerms: boolean;
  acceptOffers: boolean;
};

export default function RegisterDetailsView() {
  const t = useTranslations('Auth');
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(createRegisterSchema(t)),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      inviteCode: '',
      password: '',
      acceptTerms: true,
      acceptOffers: true,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitting(true);
    const result = await registerAccount(values);
    setSubmitting(false);
    if (result.success) {
      savePendingAuth({ flow: 'register', identifier: values.phone, name: values.name });
      router.push(`${paths.auth.verify}?flow=register`);
    }
  });

  return (
    <AuthShell
      brandTitle={t('detailsBrandTitle')}
      brandSubtitle={t('detailsBrandSubtitle')}
      brandPoints={[t('detailsPoint1'), t('detailsPoint2'), t('detailsPoint3')]}
      backHref={paths.auth.register}
      backLabel={t('back')}
      sideText={t('haveAccount')}
      sideHref={paths.auth.login}
      sideLink={t('loginAction')}
    >
      <Stack spacing={2} component="form" onSubmit={onSubmit}>
        <AuthStepper current={2} />

        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color: colors.ink, mb: 1 }}>
            {t('detailsTitle')}
          </Typography>
          <Typography sx={{ color: colors.muted }}>{t('detailsSubtitle')}</Typography>
        </Box>

        <AuthTextField
          label={t('name')}
          placeholder={t('namePlaceholder')}
          error={Boolean(errors.name)}
          helperText={errors.name?.message}
          {...register('name')}
        />
        <AuthPhoneField
          label={t('phoneRequired')}
          placeholder={t('phonePlaceholder')}
          error={Boolean(errors.phone)}
          helperText={errors.phone?.message}
          {...register('phone')}
        />
        <AuthTextField
          label={t('emailOptional')}
          placeholder={t('emailPlaceholder')}
          error={Boolean(errors.email)}
          helperText={errors.email?.message}
          {...register('email')}
        />
        <AuthTextField
          label={t('inviteOptional')}
          placeholder={t('invitePlaceholder')}
          {...register('inviteCode')}
        />
        <AuthTextField
          passwordToggle
          label={t('password')}
          placeholder={t('passwordMinPlaceholder')}
          error={Boolean(errors.password)}
          helperText={errors.password?.message}
          {...register('password')}
        />

        <FormControlLabel
          control={<AuthCheckbox defaultChecked {...register('acceptTerms')} />}
          label={t('acceptTerms')}
          sx={{ m: 0, alignItems: 'flex-start', '& .MuiFormControlLabel-label': { fontSize: 13, color: colors.ink } }}
        />
        {errors.acceptTerms && (
          <Typography sx={{ color: colors.danger, fontSize: 12 }}>{errors.acceptTerms.message}</Typography>
        )}
        <FormControlLabel
          control={<AuthCheckbox defaultChecked {...register('acceptOffers')} />}
          label={t('acceptOffers')}
          sx={{ m: 0, alignItems: 'flex-start', '& .MuiFormControlLabel-label': { fontSize: 13, color: colors.ink } }}
        />

        <Button type="submit" variant="contained" size="large" disabled={submitting} sx={{ height: 48, borderRadius: '12px' }}>
          {t('registerAction')}
        </Button>
      </Stack>
    </AuthShell>
  );
}
