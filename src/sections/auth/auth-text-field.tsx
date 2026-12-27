'use client';

import { forwardRef, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

import { colors } from 'src/theme/tokens';

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  passwordToggle?: boolean;
  error?: boolean;
  helperText?: string;
};

const AuthTextField = forwardRef<HTMLInputElement, Props>(function AuthTextField(
  { label, passwordToggle, error, helperText, type, className, ...other },
  ref
) {
  const [visible, setVisible] = useState(false);
  const inputType = passwordToggle ? (visible ? 'text' : 'password') : type;

  return (
    <Stack spacing={1}>
      {label && (
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: colors.ink }}>{label}</Typography>
      )}
      <Box sx={{ position: 'relative' }}>
        <input
          ref={ref}
          type={inputType}
          className={['auth-input', error ? 'is-error' : '', passwordToggle ? 'has-toggle' : '', className]
            .filter(Boolean)
            .join(' ')}
          {...other}
        />
        {passwordToggle && (
          <IconButton
            type="button"
            onClick={() => setVisible((value) => !value)}
            sx={{ position: 'absolute', insetInlineEnd: 6, top: 6, color: colors.muted }}
          >
            {visible ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        )}
      </Box>
      {helperText && (
        <Typography sx={{ fontSize: 12, color: colors.danger }}>{helperText}</Typography>
      )}
    </Stack>
  );
});

export default AuthTextField;
