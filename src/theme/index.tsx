'use client';

import { ReactNode, useMemo } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';

import { colors, radius, shadows, typography } from './tokens';
import RtlCacheProvider from './rtl-cache';

type Props = {
  children: ReactNode;
  direction: 'rtl' | 'ltr';
};

export default function ThemeProvider({ children, direction }: Props) {
  const theme = useMemo(
    () =>
      createTheme({
        direction,
        palette: {
          primary: { main: colors.primary, contrastText: colors.white },
          error: { main: colors.danger },
          warning: { main: colors.warning },
          success: { main: colors.success },
          text: {
            primary: colors.ink,
            secondary: colors.muted,
          },
          divider: colors.line,
          background: {
            default: colors.background,
            paper: colors.white,
          },
        },
        typography: {
          fontFamily: typography.fontFamily,
          h1: typography.h1,
          h2: typography.h2,
          h3: typography.h3,
          h4: typography.title,
          body1: typography.body,
          body2: typography.small,
          caption: typography.caption,
          button: {
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 600,
            textTransform: 'none',
          },
        },
        shape: {
          borderRadius: radius.sm,
        },
        shadows: [
          'none',
          shadows.card,
          shadows.card,
          shadows.popover,
          shadows.popover,
          shadows.popover,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
          shadows.device,
        ],
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: {
                backgroundColor: colors.background,
                color: colors.ink,
              },
            },
          },
          MuiButton: {
            defaultProps: {
              disableElevation: true,
            },
            styleOverrides: {
              root: {
                borderRadius: radius.sm,
                minHeight: 40,
                paddingInline: 16,
              },
            },
          },
          MuiContainer: {
            styleOverrides: {
              root: {
                maxWidth: 1280,
              },
            },
          },
        },
      }),
    [direction]
  );

  return (
    <RtlCacheProvider direction={direction}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </RtlCacheProvider>
  );
}
