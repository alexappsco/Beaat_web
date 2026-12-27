'use client';

import { forwardRef } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { PHONE_COUNTRY_CODE } from 'src/auth/constants';
import { colors } from 'src/theme/tokens';

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: boolean;
  helperText?: string;
};

const AuthPhoneField = forwardRef<HTMLInputElement, Props>(function AuthPhoneField(
  { label, error, helperText, className, ...other },
  ref
) {
  return (
    <Stack spacing={1}>
      <Typography sx={{ fontSize: 14, fontWeight: 600, color: colors.ink }}>{label}</Typography>
      <div className={['auth-phone', error ? 'is-error' : ''].filter(Boolean).join(' ')}>
        <span className="auth-phone-code">{PHONE_COUNTRY_CODE}</span>
        <input
          ref={ref}
          className={['auth-phone-input', className].filter(Boolean).join(' ')}
          {...other}
        />
      </div>
      {helperText && (
        <Typography sx={{ fontSize: 12, color: colors.danger }}>{helperText}</Typography>
      )}
    </Stack>
  );
});

export default AuthPhoneField;
