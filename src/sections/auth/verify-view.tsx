'use client';

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { OTP_LENGTH, OTP_RESEND_SECONDS } from 'src/auth/constants';
import { resendOtp, verifyOtp } from 'src/auth/auth-service';
import { clearPendingAuth, readPendingAuth, type PendingAuthSession } from 'src/auth/auth-session';
import { useAuth } from 'src/auth/auth-context';
import type { AuthFlow } from 'src/auth/types';
import { useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AuthShell from './auth-shell';
import AuthStepper from './auth-stepper';
import OtpInput from './otp-input';

function formatTimer(seconds: number) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function VerifyView() {
  const t = useTranslations('Auth');
  const router = useRouter();
  const { loginUser } = useAuth();
  const searchParams = useSearchParams();
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(OTP_RESEND_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const [pending, setPending] = useState<PendingAuthSession | null>(null);

  const flow = (searchParams.get('flow') as AuthFlow) || pending?.flow || 'register';
  const identifier = pending?.identifier || '';
  const lastDigits = identifier.replace(/\D/g, '').slice(-4) || '----';
  const isRegister = flow === 'register';

  useEffect(() => {
    setPending(readPendingAuth());
  }, []);

  useEffect(() => {
    if (seconds <= 0) return undefined;
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (code.length !== OTP_LENGTH) return;

    setSubmitting(true);
    const result = await verifyOtp({ identifier, code, flow });
    setSubmitting(false);

    if (!result.success) return;

    if (flow === 'reset') {
      router.push(paths.auth.resetPassword);
      return;
    }

    loginUser(pending?.name ? { name: pending.name } : undefined);
    clearPendingAuth();
    router.push(paths.auth.success);
  };

  const handleResend = async () => {
    if (seconds > 0) return;
    await resendOtp(identifier);
    setSeconds(OTP_RESEND_SECONDS);
  };

  return (
    <AuthShell
      brandTitle={t('verifyBrandTitle')}
      brandSubtitle={t('verifyBrandSubtitle')}
      brandPoints={[t('verifyPoint1'), t('verifyPoint2'), t('verifyPoint3')]}
      backHref={isRegister ? paths.auth.registerDetails : paths.auth.forgotPassword}
      backLabel={isRegister ? t('changePhone') : t('back')}
      sideText={t('needHelp')}
      sideHref={paths.help}
      sideLink={t('contactUs')}
    >
      <Stack spacing={3} component="form" onSubmit={handleSubmit} alignItems="center">
        {isRegister && <AuthStepper current={3} />}

        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color: colors.ink, mb: 1 }}>
            {t('verifyTitle')}
          </Typography>
          <Typography sx={{ color: colors.muted }}>{t('verifySubtitle', { digits: lastDigits })}</Typography>
        </Box>

        <OtpInput value={code} onChange={setCode} />

        <Typography sx={{ color: colors.muted, fontSize: 14 }}>
          {t('didNotReceive')}{' '}
          {seconds > 0 ? (
            <Box component="span" sx={{ color: colors.primary, fontWeight: 600 }}>
              {t('resendAfter', { time: formatTimer(seconds) })}
            </Box>
          ) : (
            <Box
              component="button"
              type="button"
              onClick={handleResend}
              sx={{ border: 0, bgcolor: 'transparent', color: colors.primary, fontWeight: 600, cursor: 'pointer' }}
            >
              {t('resend')}
            </Box>
          )}
        </Typography>

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={submitting || code.length !== OTP_LENGTH}
          sx={{
            height: 48,
            borderRadius: '12px',
            '&.Mui-disabled': { bgcolor: colors.primary, color: colors.white, opacity: 0.55 },
          }}
        >
          {t('verifyAction')}
        </Button>
      </Stack>
    </AuthShell>
  );
}
