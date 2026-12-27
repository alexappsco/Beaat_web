'use client';

import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';

import { colors } from 'src/theme/tokens';

export default function AuthCheckbox(props: CheckboxProps) {
  return (
    <Checkbox
      {...props}
      sx={{
        p: 0.25,
        color: '#CBD5E1',
        '&.Mui-checked': { color: colors.primary },
        '& .MuiSvgIcon-root': { fontSize: 22, borderRadius: '6px' },
        ...props.sx,
      }}
    />
  );
}
