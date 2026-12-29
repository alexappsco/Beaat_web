'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  IconButton,
  Stack,
  Switch,
  Typography,
} from '@mui/material';
import { Icon } from '@iconify/react';

import { colors, radius, shadows } from 'src/theme/tokens';

type TabId = 'ads' | 'sellers' | 'searches';

type SavedAd = {
  id: string;
  title: string;
  price: string;
  location: string;
  time: string;
  image: string;
  superAd?: boolean;
};

const TABS: { id: TabId; label: string }[] = [
  { id: 'ads', label: 'إعلانات مفضلة' },
  { id: 'sellers', label: 'معلنون أتابعهم' },
  { id: 'searches', label: 'بحث محفوظ' },
];

const SAVED_ADS: SavedAd[] = [
  {
    id: 'car-1',
    title: 'تويوتا لاند كروزر GXR 2023 فل كامل',
    price: '18,750 د.ك',
    location: 'حولي',
    time: 'منذ ساعتين',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
    superAd: true,
  },
  {
    id: 'car-2',
    title: 'مرسيدس G-Class 2022 بحالة ممتازة 18 ألف كم',
    price: '64,000 د.ك',
    location: 'العاصمة',
    time: 'منذ 5 ساعات',
    image: '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
  },
  {
    id: 'car-3',
    title: 'نيسان باترول 2022 بلاتينيوم وكالة',
    price: '21,500 د.ك',
    location: 'السالمية',
    time: 'منذ يوم',
    image: '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
  },
  {
    id: 'car-4',
    title: 'لكزس LX 600 2024 جديد صفر كيلومتر',
    price: '52,000 د.ك',
    location: 'الشويخ',
    time: 'منذ يومين',
    image: '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
    superAd: true,
  },
  {
    id: 'car-5',
    title: 'تويوتا كامري 2021 SE نظيفة جداً',
    price: '6,900 د.ك',
    location: 'الفروانية',
    time: 'منذ 3 أيام',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: 'car-6',
    title: 'نيسان إكس تريل 2023 سوبر فل أوبشن',
    price: '11,200 د.ك',
    location: 'مبارك الكبير',
    time: 'منذ 4 أيام',
    image: '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
  },
];

const FOLLOWED_SELLERS = [
  {
    id: 'seller-1',
    name: 'معرض الخليج للسيارات',
    listings: 24,
    verified: true,
    avatar: '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
  },
  {
    id: 'seller-2',
    name: 'عبدالله العتيبي',
    listings: 8,
    verified: true,
    avatar: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: 'seller-3',
    name: 'معرض النخبة للسيارات',
    listings: 16,
    verified: true,
    avatar: '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
  },
];

const SAVED_SEARCHES = [
  {
    id: 'search-1',
    label: 'تويوتا لاند كروزر 2023',
    caption: 'سيارات · حولي · الأحدث',
  },
  {
    id: 'search-2',
    label: 'مرسيدس G-Class',
    caption: 'سيارات · الكويت · الأقل سعراً',
  },
  {
    id: 'search-3',
    label: 'سيارات مستعملة تحت 10,000 د.ك',
    caption: 'سيارات · كل المناطق · الأحدث',
  },
];

export default function FavoritesView() {
  const [activeTab, setActiveTab] = useState<TabId>('ads');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [following, setFollowing] = useState<Record<string, boolean>>({});
  const [alerts, setAlerts] = useState<Record<string, boolean>>({
    'search-1': true,
    'search-2': true,
    'search-3': false,
  });

  const savedAds = SAVED_ADS.filter((ad) => !favorites[ad.id]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderSavedAds = () => (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' },
        gap: 2.5,
      }}
    >
      {savedAds.map((ad) => (
        <Box
          key={ad.id}
          component={Link}
          href={`/ads/${ad.id}`}
          sx={{
            bgcolor: colors.white,
            border: `1px solid ${colors.line}`,
            borderRadius: '20px',
            overflow: 'hidden',
            textDecoration: 'none',
            boxShadow: shadows.card,
            transition: 'transform 0.2s, box-shadow 0.2s',
            '&:hover': {
              transform: 'translateY(-3px)',
              boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)',
            },
          }}
        >
          <Box
            sx={{
              position: 'relative',
              height: 190,
              backgroundImage: `url(${ad.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {ad.superAd && (
              <Box
                sx={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  borderRadius: radius.pill,
                  bgcolor: '#fef3c7',
                  color: '#b45309',
                  px: 1.25,
                  py: 0.5,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Icon icon="solar:crown-bold" width={14} height={14} />
                <span>سوبر</span>
              </Box>
            )}
            <IconButton
              onClick={(e) => toggleFavorite(e, ad.id)}
              aria-label="إزالة من المفضلة"
              sx={{
                position: 'absolute',
                top: 10,
                left: 10,
                width: 36,
                height: 36,
                bgcolor: 'rgba(255, 255, 255, 0.94)',
                color: colors.danger,
                '&:hover': { bgcolor: colors.white },
              }}
            >
              <Icon icon="solar:heart-bold" width={19} height={19} />
            </IconButton>
          </Box>

          <Stack spacing={1} sx={{ p: 2 }}>
            <Typography
              sx={{
                fontSize: 15,
                fontWeight: 700,
                color: colors.ink,
                lineHeight: 1.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                minHeight: 45,
              }}
            >
              {ad.title}
            </Typography>
            <Typography sx={{ fontSize: 18, fontWeight: 800, color: colors.primary }}>
              {ad.price}
            </Typography>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ color: colors.muted, fontSize: 12 }}>
              <Stack direction="row" spacing={0.5} alignItems="center">
                <Icon icon="solar:map-point-linear" width={14} height={14} />
                <span>{ad.location}</span>
              </Stack>
              <Stack direction="row" spacing={0.5} alignItems="center">
                <Icon icon="solar:clock-circle-linear" width={14} height={14} />
                <span>{ad.time}</span>
              </Stack>
            </Stack>
          </Stack>
        </Box>
      ))}

      {savedAds.length === 0 && (
        <Box
          sx={{
            gridColumn: '1 / -1',
            bgcolor: colors.white,
            border: `1px solid ${colors.line}`,
            borderRadius: '20px',
            p: 5,
            textAlign: 'center',
            color: colors.muted,
          }}
        >
          <Icon icon="solar:heart-linear" width={36} height={36} color={colors.muted} />
          <Typography sx={{ mt: 1.5, fontWeight: 700, color: colors.ink }}>
            لا توجد إعلانات مفضلة حالياً
          </Typography>
          <Typography sx={{ mt: 0.5, fontSize: 14 }}>
            تصفح الإعلانات وأضف ما يعجبك إلى المفضلة.
          </Typography>
          <Button component={Link} href="/ads" variant="contained" sx={{ mt: 2, borderRadius: '12px' }}>
            تصفح الإعلانات
          </Button>
        </Box>
      )}
    </Box>
  );

  const renderFollowedSellers = () => (
    <Box
      sx={{
        bgcolor: colors.white,
        border: `1px solid ${colors.line}`,
        borderRadius: '20px',
        p: { xs: 2, md: 2.5 },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography sx={{ fontSize: 18, fontWeight: 800, color: colors.ink }}>
          معلنون أتابعهم
        </Typography>
        <Link
          href="/ads"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: colors.primary, fontSize: 14, fontWeight: 700 }}
        >
          <span>عرض الكل</span>
          <Icon icon="solar:arrow-left-linear" width={18} height={18} />
        </Link>
      </Stack>

      <Stack divider={<Divider sx={{ borderColor: '#eef2f7' }} />}>
        {FOLLOWED_SELLERS.map((seller) => {
          const isFollowing = following[seller.id] !== false;
          return (
            <Stack
              key={seller.id}
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
              sx={{ py: 1.75 }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
                <Box sx={{ position: 'relative', flexShrink: 0 }}>
                  <Avatar src={seller.avatar} alt={seller.name} sx={{ width: 52, height: 52 }} />
                  {seller.verified && (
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
                      <Icon icon="solar:check-read-linear" width={12} height={12} />
                    </Box>
                  )}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    <Typography sx={{ fontSize: 15, fontWeight: 700, color: colors.ink }}>
                      {seller.name}
                    </Typography>
                    {seller.verified && (
                      <Icon icon="solar:verified-check-bold" width={17} height={17} color={colors.primary} />
                    )}
                  </Stack>
                  <Typography sx={{ fontSize: 13, color: colors.muted, mt: 0.25 }}>
                    {seller.listings} إعلان نشط
                  </Typography>
                </Box>
              </Stack>

              <Button
                variant={isFollowing ? 'outlined' : 'contained'}
                onClick={() => setFollowing((prev) => ({ ...prev, [seller.id]: !isFollowing }))}
                sx={{
                  height: 38,
                  borderRadius: '12px',
                  fontSize: 13,
                  fontWeight: 700,
                  flexShrink: 0,
                  borderColor: colors.line,
                  color: isFollowing ? colors.ink : colors.white,
                  '&:hover': { bgcolor: isFollowing ? '#f8fafc' : undefined, borderColor: colors.line },
                }}
              >
                {isFollowing ? 'إلغاء المتابعة' : 'متابعة'}
              </Button>
            </Stack>
          );
        })}
      </Stack>
    </Box>
  );

  const renderSavedSearches = () => (
    <Box
      sx={{
        bgcolor: colors.white,
        border: `1px solid ${colors.line}`,
        borderRadius: '20px',
        p: { xs: 2, md: 2.5 },
      }}
    >
      <Typography sx={{ fontSize: 18, fontWeight: 800, color: colors.ink, mb: 2 }}>
        بحث محفوظ
      </Typography>
      <Stack divider={<Divider sx={{ borderColor: '#eef2f7' }} />}>
        {SAVED_SEARCHES.map((item) => (
          <Stack
            key={item.id}
            direction="row"
            spacing={1.5}
            alignItems="center"
            justifyContent="space-between"
            sx={{ py: 1.75 }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: '12px',
                  bgcolor: colors.tint,
                  color: colors.primary,
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon icon="solar:magnifer-linear" width={20} height={20} />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: 15, fontWeight: 700, color: colors.ink }}>
                  {item.label}
                </Typography>
                <Typography sx={{ fontSize: 13, color: colors.muted, mt: 0.25 }}>
                  {item.caption}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
              <Typography sx={{ fontSize: 12, color: colors.muted }}>
                {alerts[item.id] ? 'التنبيه مفعّل' : 'التنبيه متوقف'}
              </Typography>
              <Switch
                checked={!!alerts[item.id]}
                onChange={(e) =>
                  setAlerts((prev) => ({ ...prev, [item.id]: e.target.checked }))
                }
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': { color: colors.primary },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                    bgcolor: colors.primary,
                  },
                }}
              />
            </Stack>
          </Stack>
        ))}
      </Stack>
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
      <Stack spacing={3}>
        {/* Header */}
        <Box sx={{ textAlign: 'start' }}>
          <Typography sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800, color: colors.ink }}>
            المفضلة والمتابعات
          </Typography>
          <Typography sx={{ mt: 0.5, fontSize: 14, color: colors.muted }}>
            كل إعلاناتك المحفوظة والمعلنين الذين تتابعهم وتنبيهات البحث في مكان واحد
          </Typography>
        </Box>

        {/* Tabs */}
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <Chip
                key={tab.id}
                label={tab.label}
                onClick={() => setActiveTab(tab.id)}
                sx={{
                  height: 40,
                  borderRadius: radius.pill,
                  px: 1,
                  fontSize: 14,
                  fontWeight: 700,
                  bgcolor: active ? colors.primary : colors.white,
                  color: active ? colors.white : colors.ink,
                  border: `1px solid ${active ? colors.primary : colors.line}`,
                  '&:hover': { bgcolor: active ? '#1d4ed8' : '#f8fafc' },
                }}
              />
            );
          })}
        </Stack>

        {activeTab === 'ads' && (
          <Stack spacing={3}>
            {renderSavedAds()}
            {renderFollowedSellers()}
            {renderSavedSearches()}
          </Stack>
        )}
        {activeTab === 'sellers' && renderFollowedSellers()}
        {activeTab === 'searches' && renderSavedSearches()}
      </Stack>
    </Container>
  );
}
