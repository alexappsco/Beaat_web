'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import CheckIcon from '@mui/icons-material/Check';
import { useTranslations } from 'next-intl';

import { useAuth } from 'src/auth/auth-context';
import { Link, usePathname, useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

const ITEMS = [
  { key: 'dashboard', href: paths.account.root, icon: DashboardOutlinedIcon },
  { key: 'ads', href: paths.account.ads, icon: FormatListBulletedIcon },
  { key: 'messages', href: paths.account.messages, icon: ChatBubbleOutlineIcon },
  { key: 'favorites', href: paths.account.favorites, icon: FavoriteBorderIcon },
  { key: 'wallet', href: paths.account.wallet, icon: AccountBalanceWalletOutlinedIcon },
  { key: 'rewards', href: paths.account.rewards, icon: CardGiftcardOutlinedIcon },
  { key: 'verify', href: paths.account.verify, icon: VerifiedUserOutlinedIcon },
  { key: 'settings', href: paths.account.settings, icon: SettingsOutlinedIcon },
] as const;

function isActive(pathname: string, href: string) {
  if (href === paths.account.root) {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AccountSidebar() {
  const t = useTranslations('Account');
  const pathname = usePathname();
  const router = useRouter();
  const { user, logoutUser } = useAuth();

  const displayUser = user ?? { name: 'ضيف بيعات', avatar: '', verified: false, memberSince: 2026 };

  return (
    <Box
      sx={{
        width: { xs: '100%', md: 280 },
        flexShrink: 0,
        bgcolor: colors.white,
        borderRadius: '20px',
        border: `1px solid ${colors.line}`,
        p: 2.5,
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
        <Box sx={{ position: 'relative' }}>
          <Avatar src={displayUser.avatar} alt={displayUser.name} sx={{ width: 56, height: 56 }} />
          {displayUser.verified && (
            <Box
              sx={{
                position: 'absolute',
                insetInlineEnd: -2,
                bottom: -2,
                width: 18,
                height: 18,
                borderRadius: '50%',
                bgcolor: colors.primary,
                color: colors.white,
                display: 'grid',
                placeItems: 'center',
                border: `2px solid ${colors.white}`,
              }}
            >
              <CheckIcon sx={{ fontSize: 12 }} />
            </Box>
          )}
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 700, color: colors.ink }}>{displayUser.name}</Typography>
          <Typography sx={{ fontSize: 13, color: colors.muted }}>
            {user
              ? t('verifiedMember', { year: user.memberSince })
              : 'تصفح المفضلة والرسائل'}
          </Typography>
        </Box>
      </Stack>

      <Box sx={{ height: 1, bgcolor: colors.line, mb: 1.5 }} />

      <Stack spacing={0.5}>
        {ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;

          return (
            <Box
              key={item.key}
              component={Link}
              href={item.href}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                px: 1.5,
                py: 1.25,
                borderRadius: '12px',
                bgcolor: active ? colors.tint : 'transparent',
                color: active ? colors.primary : colors.ink,
                fontWeight: active ? 700 : 500,
                fontSize: 15,
              }}
            >
              <Icon sx={{ fontSize: 22 }} />
              {t(item.key)}
            </Box>
          );
        })}
      </Stack>

      <Box sx={{ height: 1, bgcolor: colors.line, my: 1.5 }} />

      {user ? (
        <Box
          component="button"
          type="button"
          onClick={() => {
            logoutUser();
            router.push(paths.home);
          }}
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            px: 1.5,
            py: 1.25,
            border: 0,
            borderRadius: '12px',
            bgcolor: 'transparent',
            color: colors.danger,
            fontWeight: 600,
            fontSize: 15,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          <LogoutIcon sx={{ fontSize: 22 }} />
          {t('logout')}
        </Box>
      ) : (
        <Box
          component={Link}
          href={paths.auth.login}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            px: 1.5,
            py: 1.25,
            borderRadius: '12px',
            color: colors.primary,
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          <LogoutIcon sx={{ fontSize: 22 }} />
          تسجيل الدخول
        </Box>
      )}
    </Box>
  );
}
