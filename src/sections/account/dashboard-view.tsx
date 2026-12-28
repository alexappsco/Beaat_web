'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckIcon from '@mui/icons-material/Check';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { useAuth } from 'src/auth/auth-context';
import { Link } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

const STATS = [
  { key: 'activeAds', value: '12', change: '+2', icon: CampaignOutlinedIcon },
  { key: 'views', value: '12.4k', change: '+18%', icon: VisibilityOutlinedIcon },
  { key: 'newMessages', value: '38', change: '+5', icon: ChatBubbleOutlineIcon },
  { key: 'followers', value: '214', change: '+9%', icon: PeopleOutlineIcon },
] as const;

const WEEK_BARS = [
  { key: 'sat', value: 42 },
  { key: 'sun', value: 58 },
  { key: 'mon', value: 36 },
  { key: 'tue', value: 64 },
  { key: 'wed', value: 48 },
  { key: 'thu', value: 92, highlight: true },
  { key: 'fri', value: 54 },
] as const;

const MONTH_BARS = [
  { key: 'week1', value: 48 },
  { key: 'week2', value: 62 },
  { key: 'week3', value: 55 },
  { key: 'week4', value: 88, highlight: true },
] as const;

const PERFORMANCE = {
  week: {
    bars: WEEK_BARS,
    summary: [
      { key: 'views', value: '12,408' },
      { key: 'calls', value: '148' },
      { key: 'messagesShort', value: '93' },
      { key: 'favoritesShort', value: '61' },
    ],
  },
  month: {
    bars: MONTH_BARS,
    summary: [
      { key: 'views', value: '48,210' },
      { key: 'calls', value: '512' },
      { key: 'messagesShort', value: '340' },
      { key: 'favoritesShort', value: '188' },
    ],
  },
} as const;

const RECENT_ADS = [
  {
    id: 'land-cruiser',
    titleKey: 'adLandCruiser',
    price: '18,750',
    locationKey: 'locationHawalli',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: 'g-class',
    titleKey: 'adGClass',
    price: '64,000',
    locationKey: 'locationJahra',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
] as const;

export default function DashboardView() {
  const t = useTranslations('Account');
  const { user } = useAuth();
  const [range, setRange] = useState<'week' | 'month'>('week');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const performance = PERFORMANCE[range];

  if (!user) return null;

  return (
    <Stack spacing={2.5}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'flex-start' }}
        spacing={2}
      >
        <Box sx={{ textAlign: 'start' }}>
          <Typography sx={{ fontSize: 28, fontWeight: 700, color: colors.ink }}>{t('dashboard')}</Typography>
          <Typography sx={{ color: colors.muted, fontSize: 14 }}>{t('dashboardHint')}</Typography>
        </Box>

        <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="flex-end">
          {/* <Box sx={{ position: 'relative' }}>
            <Avatar src={user.avatar} alt={user.name} sx={{ width: 52, height: 52 }} />
            {user.verified && (
              <Box
                sx={{
                  position: 'absolute',
                  insetInlineEnd: -2,
                  bottom: -2,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  bgcolor: colors.primary,
                  color: colors.white,
                  display: 'grid',
                  placeItems: 'center',
                  border: `2px solid ${colors.white}`,
                }}
              >
                <CheckIcon sx={{ fontSize: 10 }} />
              </Box>
            )}
          </Box> */}
          {/* <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700, color: colors.ink }}>{user.name}</Typography>
            <Typography sx={{ fontSize: 13, color: colors.muted }}>
              {t('verifiedMember', { year: user.memberSince })}
            </Typography>
          </Box> */}
          <Button
            component={Link}
            href={paths.account.ads}
            variant="contained"
            sx={{ borderRadius: '12px', whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            {t('addAd')}
          </Button>
        </Stack>
      </Stack>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          p: 2,
          borderRadius: '16px',
          bgcolor: colors.tint,
        }}
      >
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: '12px',
            bgcolor: colors.primary,
            color: colors.white,
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
          }}
        >
          <VerifiedUserOutlinedIcon />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 700, color: colors.ink }}>{t('verifyTitle')}</Typography>
          <Typography sx={{ fontSize: 13, color: colors.muted, mb: 1 }}>{t('verifyHint')}</Typography>
          <Box sx={{ height: 6, borderRadius: 99, bgcolor: '#DBEAFE', overflow: 'hidden' }}>
            <Box sx={{ width: '50%', height: '100%', bgcolor: colors.primary }} />
          </Box>
        </Box>
        <Button
          component={Link}
          href={paths.account.verify}
          variant="contained"
          sx={{ borderRadius: '12px', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          {t('verifyNow')}
        </Button>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
          gap: 2,
        }}
      >
        {STATS.map((item) => {
          const Icon = item.icon;
          return (
            <Box
              key={item.key}
              sx={{
                bgcolor: colors.white,
                borderRadius: '16px',
                border: `1px solid ${colors.line}`,
                p: 2,
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '10px',
                    bgcolor: colors.tint,
                    color: colors.primary,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon sx={{ fontSize: 20 }} />
                </Box>
                <Box
                  sx={{
                    px: 1,
                    py: 0.25,
                    borderRadius: 99,
                    bgcolor: '#ECFDF5',
                    color: colors.success,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {item.change}
                </Box>
              </Stack>
              <Typography sx={{ fontSize: 28, fontWeight: 700, color: colors.ink }}>{item.value}</Typography>
              <Typography sx={{ fontSize: 13, color: colors.muted }}>{t(item.key)}</Typography>
            </Box>
          );
        })}
      </Box>

      <Box
        sx={{
          bgcolor: colors.white,
          borderRadius: '16px',
          border: `1px solid ${colors.line}`,
          p: 2.5,
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography sx={{ fontWeight: 700, color: colors.ink }}>{t('adsPerformance')}</Typography>
          <Stack direction="row" spacing={1}>
            {(['week', 'month'] as const).map((item) => (
              <Button
                key={item}
                onClick={() => setRange(item)}
                variant={range === item ? 'contained' : 'text'}
                sx={{
                  minWidth: 72,
                  borderRadius: '10px',
                  color: range === item ? colors.white : colors.muted,
                }}
              >
                {item === 'week' ? t('week') : t('month')}
              </Button>
            ))}
          </Stack>
        </Stack>

        <Stack direction="row" alignItems="stretch" justifyContent="space-between" spacing={1.5} sx={{ height: 200 }}>
          {performance.bars.map((item) => (
            <Stack key={item.key} alignItems="center" justifyContent="flex-end" spacing={1} sx={{ flex: 1, height: '100%' }}>
              <Box
                sx={{
                  width: '100%',
                  maxWidth: 36,
                  height: `${item.value}%`,
                  borderRadius: '10px 10px 4px 4px',
                  bgcolor: 'highlight' in item && item.highlight ? colors.primary : '#BFDBFE',
                }}
              />
              <Typography sx={{ fontSize: 12, color: colors.muted }}>{t(item.key)}</Typography>
            </Stack>
          ))}
        </Stack>

        <Box sx={{ height: 1, bgcolor: colors.line, mt: 2.5, mb: 2 }} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          {performance.summary.map((item) => (
            <Box key={item.key} sx={{ textAlign: 'center' }}>
              <Typography sx={{ fontSize: 22, fontWeight: 700, color: colors.ink }}>{item.value}</Typography>
              <Typography sx={{ fontSize: 13, color: colors.muted }}>{t(item.key)}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          bgcolor: colors.white,
          borderRadius: '16px',
          border: `1px solid ${colors.line}`,
          p: 2.5,
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 18, color: colors.ink }}>{t('recentAds')}</Typography>
          <Box
            component={Link}
            href={paths.account.ads}
            sx={{ color: colors.primary, fontSize: 14, fontWeight: 600 }}
          >
            {t('manageAllAds')}
          </Box>
        </Stack>

        <Stack spacing={1.5}>
          {RECENT_ADS.map((ad) => {
            const isFavorite = !!favorites[ad.id];

            return (
              <Box
                key={ad.id}
                sx={{
                  display: 'flex',
                  alignItems: 'stretch',
                  gap: 2,
                  p: 1.5,
                  borderRadius: '16px',
                  border: `1px solid ${colors.line}`,
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: { xs: 96, sm: 132 },
                    height: { xs: 88, sm: 96 },
                    borderRadius: '12px',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  <Image src={ad.image} alt={t(ad.titleKey)} fill sizes="132px" style={{ objectFit: 'cover' }} />
                </Box>

                <Stack spacing={1} sx={{ flex: 1, minWidth: 0, justifyContent: 'center' }}>
                  <Stack direction="row" spacing={1}>
                    <Box
                      sx={{
                        px: 1,
                        py: 0.25,
                        borderRadius: 99,
                        bgcolor: colors.tint,
                        color: colors.primary,
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      {t('categoryCars')}
                    </Box>
                    <Box
                      sx={{
                        px: 1,
                        py: 0.25,
                        borderRadius: 99,
                        bgcolor: '#F1F5F9',
                        color: colors.muted,
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      {t('conditionUsed')}
                    </Box>
                  </Stack>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      color: colors.ink,
                      fontSize: 15,
                      whiteSpace: { xs: 'normal', lg: 'nowrap' },
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {t(ad.titleKey)}
                  </Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ color: colors.muted, fontSize: 12 }}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <PlaceOutlinedIcon sx={{ fontSize: 16 }} />
                      <Typography sx={{ fontSize: 12, color: colors.muted }}>{t(ad.locationKey)}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <AccessTimeIcon sx={{ fontSize: 16 }} />
                      <Typography sx={{ fontSize: 12, color: colors.muted }}>{t('time5Hours')}</Typography>
                    </Stack>
                  </Stack>
                </Stack>

                <Stack justifyContent="space-between" alignItems="flex-end" sx={{ flexShrink: 0 }}>
                  <IconButton
                    aria-label={t('addFavorite')}
                    onClick={() => setFavorites((prev) => ({ ...prev, [ad.id]: !prev[ad.id] }))}
                    sx={{ color: isFavorite ? colors.danger : colors.muted }}
                  >
                    {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                  <Typography sx={{ fontWeight: 700, color: colors.primary, whiteSpace: 'nowrap' }}>
                    {t('priceKd', { price: ad.price })}
                  </Typography>
                </Stack>
              </Box>
            );
          })}
        </Stack>
      </Box>
    </Stack>
  );
}
