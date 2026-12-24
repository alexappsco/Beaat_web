'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslations } from 'next-intl';

import Logo from 'src/components/logo';
import { paths } from 'src/routes/paths';
import { Link, usePathname } from 'src/i18n/routing';
import { colors, layout } from 'src/theme/tokens';

const NAV_ITEMS = [
  { key: 'home', href: paths.home },
  { key: 'ads', href: paths.ads },
  { key: 'features', href: paths.features },
  { key: 'packages', href: paths.packages },
  { key: 'help', href: paths.help },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/';
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const t = useTranslations('Header');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={{ xs: 1, md: 3 }}
      alignItems={{ xs: 'stretch', md: 'center' }}
    >
      {NAV_ITEMS.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <Box
            key={item.key}
            component={Link}
            href={item.href}
            onClick={() => setOpen(false)}
            sx={{
              color: active ? colors.primary : colors.muted,
              fontSize: 14,
              lineHeight: '20px',
              fontWeight: active ? 600 : 500,
              px: { xs: 1, md: 0 },
              py: { xs: 1, md: 0 },
              borderRadius: 1,
              '&:hover': { color: colors.primary },
            }}
          >
            {t(item.key)}
          </Box>
        );
      })}
    </Stack>
  );

  const actions = (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <IconButton aria-label={t('search')} sx={{ color: colors.ink }}>
        <SearchIcon />
      </IconButton>
      <Box
        component={Link}
        href={paths.auth.login}
        onClick={() => setOpen(false)}
        sx={{
          color: colors.ink,
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 500,
          whiteSpace: 'nowrap',
        }}
      >
        {t('login')}
      </Box>
      <Button
        component={Link}
        href={paths.auth.register}
        variant="contained"
        onClick={() => setOpen(false)}
        sx={{ whiteSpace: 'nowrap' }}
      >
        {t('register')}
      </Button>
    </Stack>
  );

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        bgcolor: colors.white,
        borderBottom: `1px solid ${colors.line}`,
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: layout.container,
          height: layout.headerHeight,
          px: { xs: 2, md: 4, lg: 10 },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ height: '100%' }}
        >
          <Stack direction="row" spacing={4} alignItems="center">
            <Logo />
            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>{navLinks}</Box>
          </Stack>

          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>{actions}</Box>

          <IconButton
            aria-label={t('menu')}
            onClick={() => setOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: colors.ink }}
          >
            <MenuIcon />
          </IconButton>
        </Stack>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 280, p: 2 } }}
      >
        <Stack spacing={3}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Logo />
            <IconButton aria-label={t('close')} onClick={() => setOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
          {navLinks}
          {actions}
        </Stack>
      </Drawer>
    </Box>
  );
}
