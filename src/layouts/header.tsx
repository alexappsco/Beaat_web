'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useTranslations } from 'next-intl';

import Logo from 'src/components/logo';
import { useAuth } from 'src/auth/auth-context';
import { paths } from 'src/routes/paths';
import { colors, layout } from 'src/theme/tokens';
import { Link, usePathname } from 'src/i18n/routing';
import LanguageSwitch from 'src/sections/auth/language-switch';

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
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const navLinks = (
    <Stack
      direction={{ xs: 'column', lg: 'row' }}
      spacing={{ xs: 1, lg: 2.5 }}
      alignItems={{ xs: 'stretch', lg: 'center' }}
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
              px: { xs: 1, lg: 0 },
              py: { xs: 1, lg: 0 },
              borderRadius: 1,
              whiteSpace: 'nowrap',
              '&:hover': { color: colors.primary },
            }}
          >
            {t(item.key)}
          </Box>
        );
      })}
    </Stack>
  );

  const quickLinks = (showNotification?: boolean) => (
    <Stack direction="row" spacing={0.5} alignItems="center">
      <IconButton
        component={Link}
        href={paths.account.favorites}
        aria-label={t('favorites')}
        title={t('favorites')}
        onClick={() => setOpen(false)}
        sx={{
          color: isActivePath(pathname, paths.account.favorites) ? colors.primary : colors.ink,
          bgcolor: isActivePath(pathname, paths.account.favorites) ? colors.tint : 'transparent',
        }}
      >
        <FavoriteBorderIcon />
      </IconButton>
      <IconButton
        component={Link}
        href={paths.account.messages}
        aria-label={t('messages')}
        title={t('messages')}
        onClick={() => setOpen(false)}
        sx={{
          color: isActivePath(pathname, paths.account.messages) ? colors.primary : colors.ink,
          bgcolor: isActivePath(pathname, paths.account.messages) ? colors.tint : 'transparent',
        }}
      >
        <ChatBubbleOutlineIcon />
      </IconButton>
      {showNotification && (
        <IconButton aria-label={t('notifications')} sx={{ color: colors.ink }}>
          <NotificationsNoneIcon />
        </IconButton>
      )}
    </Stack>
  );

  const guestActions = (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <IconButton aria-label={t('search')} sx={{ color: colors.ink }}>
        <SearchIcon />
      </IconButton>
      {quickLinks()}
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

  const userActions = user ? (
    <Stack direction="row" spacing={1} alignItems="center">
      <Box
        component={Link}
        href={paths.account.root}
        onClick={() => setOpen(false)}
        sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}
      >
        <Avatar src={user.avatar} alt={user.name} sx={{ width: 36, height: 36 }} />
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: colors.ink, whiteSpace: 'nowrap' }}>
          {user.name}
        </Typography>
        <KeyboardArrowDownIcon sx={{ fontSize: 18, color: colors.muted }} />
      </Box>
      {quickLinks(true)}
      <Button
        component={Link}
        href={paths.account.adsNew}
        variant="contained"
        onClick={() => setOpen(false)}
        sx={{ whiteSpace: 'nowrap', borderRadius: '12px', px: 2 }}
      >
        {t('addAd')}
      </Button>
    </Stack>
  ) : null;

  const actions = user ? userActions : guestActions;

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
          px: { xs: 2, md: 3, lg: 4 },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ height: '100%' }}
        >
          <Stack direction="row" spacing={3} alignItems="center" sx={{ minWidth: 0 }}>
            <Logo />
            <Box sx={{ display: { xs: 'none', lg: 'flex' } }}>{navLinks}</Box>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ display: { xs: 'none', lg: 'flex' }, flexShrink: 0, marginInlineStart: 2 }}
          >
            <LanguageSwitch />
            {actions}
          </Stack>

          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            sx={{ display: { xs: 'flex', lg: 'none' } }}
          >
            <LanguageSwitch compact />
            <IconButton
              aria-label={t('menu')}
              onClick={() => setOpen(true)}
              sx={{ color: colors.ink }}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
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
          <LanguageSwitch onSwitch={() => setOpen(false)} />
          {actions}
        </Stack>
      </Drawer>
    </Box>
  );
}
