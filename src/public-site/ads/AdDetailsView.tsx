'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { Icon } from '@iconify/react';
import PublicFooter from '../components/PublicFooter';
import { colors } from 'src/theme/tokens';

type AdDetails = {
  id: string;
  title: string;
  price: string;
  location: string;
  time: string;
  images: string[];
  badges: string[];
  specs: { label: string; value: string }[];
  description: string;
  seller: {
    name: string;
    avatar: string;
    verified: boolean;
    memberSince: string;
  };
};

const ADS: Record<string, AdDetails> = {
  'car-1': {
    id: 'car-1',
    title: 'تويوتا لاند كروزر GXR 2023 فل كامل',
    price: '18,750 د.ك',
    location: 'حولي، الكويت',
    time: 'منذ ساعتين',
    images: [
      '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
      '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
      '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
      '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
    ],
    badges: ['إعلان مميز', 'مستعمل', 'موثّق'],
    specs: [
      { label: 'الماركة', value: 'تويوتا' },
      { label: 'الموديل', value: 'لاند كروزر GXR' },
      { label: 'سنة الصنع', value: '2023' },
      { label: 'اللون', value: 'أبيض لؤلؤي' },
      { label: 'الحالة', value: 'مستعمل' },
      { label: 'المسافة', value: '32,000 كم' },
      { label: 'ناقل الحركة', value: 'أوتوماتيك' },
      { label: 'اللون الداخلي', value: 'بيج' },
    ],
    description:
      'سيارة بحالة ممتازة، استخدام عائلي، صيانة دورية في الوكالة مع سجل كامل. المواصفات فل كامل وتشمل فتحة سقف، شاشات خلفية، كاميرا 360، ونظام صوتي مميز. السيارة خالية من الحوادث والرش، والفحص مرحب به في أي مكان.',
    seller: {
      name: 'معرض الخليج للسيارات',
      avatar: '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
      verified: true,
      memberSince: 'عضو منذ 2022',
    },
  },
};

const FALLBACK_AD: AdDetails = {
  id: 'default',
  title: 'تويوتا لاند كروزر GXR 2023 فل كامل',
  price: '18,750 د.ك',
  location: 'حولي، الكويت',
  time: 'منذ ساعتين',
  images: [
    '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
    '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
    '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
    '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
  ],
  badges: ['إعلان مميز', 'مستعمل', 'موثّق'],
  specs: [
    { label: 'الماركة', value: 'تويوتا' },
    { label: 'الموديل', value: 'لاند كروزر GXR' },
    { label: 'سنة الصنع', value: '2023' },
    { label: 'اللون', value: 'أبيض لؤلؤي' },
    { label: 'الحالة', value: 'مستعمل' },
    { label: 'المسافة', value: '32,000 كم' },
    { label: 'ناقل الحركة', value: 'أوتوماتيك' },
    { label: 'اللون الداخلي', value: 'بيج' },
  ],
  description:
    'سيارة بحالة ممتازة، استخدام عائلي، صيانة دورية في الوكالة مع سجل كامل. المواصفات فل كامل وتشمل فتحة سقف، شاشات خلفية، كاميرا 360، ونظام صوتي مميز. السيارة خالية من الحوادث والرش، والفحص مرحب به في أي مكان.',
  seller: {
    name: 'معرض الخليج للسيارات',
    avatar: '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
    verified: true,
    memberSince: 'عضو منذ 2022',
  },
};

const SIMILAR_ADS = [
  {
    id: 'car-2',
    title: 'مرسيدس G-Class 2022 بحالة ممتازة',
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
  },
];

function badgeStyle(label: string) {
  if (label.includes('مميز')) {
    return { bg: '#fef3c7', color: '#b45309', icon: 'solar:crown-bold' as const };
  }
  if (label.includes('موث')) {
    return { bg: '#ecfdf5', color: '#059669', icon: 'solar:verified-check-bold' as const };
  }
  return { bg: '#f1f5f9', color: '#475569', icon: null };
}

export default function AdDetailsView({ id }: { id: string }) {
  const ad = useMemo(() => ADS[id] || { ...FALLBACK_AD, id }, [id]);
  const [activeImage, setActiveImage] = useState(0);
  const [favorite, setFavorite] = useState(false);
  const [saved, setSaved] = useState(false);

  const activeSrc = ad.images[activeImage] || ad.images[0];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: colors.background }}>
      <Box component="main" sx={{ flex: 1, py: { xs: 3, md: 4 } }}>
        <Container maxWidth="lg">
          <Stack spacing={3}>
            {/* Breadcrumb */}
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ color: colors.muted, fontSize: 13 }}>
              <Link href="/" style={{ color: colors.muted }}>الرئيسية</Link>
              <Typography sx={{ fontSize: 13, color: '#94a3b8' }}>/</Typography>
              <Link href="/ads?category=cars" style={{ color: colors.muted }}>السيارات</Link>
              <Typography sx={{ fontSize: 13, color: '#94a3b8' }}>/</Typography>
              <Typography sx={{ fontSize: 13, color: colors.ink, fontWeight: 600, maxWidth: { xs: 220, sm: 420 }, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {ad.title}
              </Typography>
            </Stack>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 360px' },
                gap: 3,
                alignItems: 'start',
              }}
            >
              {/* Main column */}
              <Stack spacing={3}>
                {/* Gallery */}
                <Box
                  sx={{
                    bgcolor: '#ffffff',
                    border: `1px solid ${colors.line}`,
                    borderRadius: '24px',
                    p: { xs: 1.5, md: 2 },
                    boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: { xs: '4 / 3', md: '16 / 9' },
                      borderRadius: '18px',
                      overflow: 'hidden',
                      backgroundImage: `url(${activeSrc})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      bgcolor: '#e2e8f0',
                    }}
                  >
                    <IconButton
                      onClick={() => setFavorite((v) => !v)}
                      aria-label="حفظ في المفضلة"
                      sx={{
                        position: 'absolute',
                        top: 14,
                        left: 14,
                        width: 42,
                        height: 42,
                        bgcolor: 'rgba(255,255,255,0.94)',
                        color: favorite ? '#ef4444' : '#64748b',
                        '&:hover': { bgcolor: '#ffffff' },
                      }}
                    >
                      <Icon icon={favorite ? 'solar:heart-bold' : 'solar:heart-linear'} width={22} height={22} />
                    </IconButton>
                  </Box>

                  <Box
                    sx={{
                      mt: 1.5,
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                      gap: 1.25,
                    }}
                  >
                    {ad.images.slice(0, 4).map((img, idx) => {
                      const active = idx === activeImage;
                      return (
                        <Box
                          key={`${img}-${idx}`}
                          component="button"
                          type="button"
                          onClick={() => setActiveImage(idx)}
                          aria-label={`صورة ${idx + 1}`}
                          sx={{
                            p: 0,
                            border: active ? `2px solid ${colors.primary}` : `1px solid ${colors.line}`,
                            borderRadius: '14px',
                            overflow: 'hidden',
                            aspectRatio: '4 / 3',
                            cursor: 'pointer',
                            backgroundImage: `url(${img})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            opacity: active ? 1 : 0.72,
                            transition: 'opacity 0.15s, border-color 0.15s',
                            '&:hover': { opacity: 1 },
                          }}
                        />
                      );
                    })}
                  </Box>
                </Box>

                {/* Title & meta */}
                <Box
                  sx={{
                    bgcolor: '#ffffff',
                    border: `1px solid ${colors.line}`,
                    borderRadius: '24px',
                    p: { xs: 2.5, md: 3 },
                  }}
                >
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {ad.badges.map((label) => {
                        const s = badgeStyle(label);
                        return (
                          <Stack
                            key={label}
                            direction="row"
                            spacing={0.5}
                            alignItems="center"
                            sx={{
                              px: 1.25,
                              py: 0.6,
                              borderRadius: '999px',
                              bgcolor: s.bg,
                              color: s.color,
                              fontSize: 12,
                              fontWeight: 700,
                            }}
                          >
                            {s.icon && <Icon icon={s.icon} width={14} height={14} />}
                            <span>{label}</span>
                          </Stack>
                        );
                      })}
                    </Stack>

                    <Typography sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 800, color: colors.ink, lineHeight: 1.4 }}>
                      {ad.title}
                    </Typography>

                    <Stack direction="row" spacing={2.5} alignItems="center" flexWrap="wrap" useFlexGap sx={{ color: colors.muted, fontSize: 14 }}>
                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <Icon icon="solar:map-point-linear" width={18} height={18} />
                        <span>{ad.location}</span>
                      </Stack>
                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <Icon icon="solar:clock-circle-linear" width={18} height={18} />
                        <span>{ad.time}</span>
                      </Stack>
                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <Icon icon="solar:eye-linear" width={18} height={18} />
                        <span>245 مشاهدة</span>
                      </Stack>
                    </Stack>
                  </Stack>
                </Box>

                {/* Specs */}
                <Box
                  sx={{
                    bgcolor: '#ffffff',
                    border: `1px solid ${colors.line}`,
                    borderRadius: '24px',
                    p: { xs: 2.5, md: 3 },
                  }}
                >
                  <Typography sx={{ fontSize: 20, fontWeight: 800, color: colors.ink, mb: 2.5 }}>
                    المواصفات
                  </Typography>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
                      gap: 1.5,
                    }}
                  >
                    {ad.specs.map((spec) => (
                      <Box
                        key={spec.label}
                        sx={{
                          bgcolor: '#f8fafc',
                          border: '1px solid #eef2f7',
                          borderRadius: '16px',
                          p: 2,
                          minWidth: 0,
                        }}
                      >
                        <Typography sx={{ fontSize: 12, color: colors.muted, mb: 0.75 }}>
                          {spec.label}
                        </Typography>
                        <Typography sx={{ fontSize: 15, fontWeight: 700, color: colors.ink, lineHeight: 1.5 }}>
                          {spec.value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                {/* Description */}
                <Box
                  sx={{
                    bgcolor: '#ffffff',
                    border: `1px solid ${colors.line}`,
                    borderRadius: '24px',
                    p: { xs: 2.5, md: 3 },
                  }}
                >
                  <Typography sx={{ fontSize: 20, fontWeight: 800, color: colors.ink, mb: 1.5 }}>
                    الوصف
                  </Typography>
                  <Typography sx={{ fontSize: 15, lineHeight: 1.9, color: '#475569' }}>
                    {ad.description}
                  </Typography>
                </Box>

                {/* Similar ads */}
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Typography sx={{ fontSize: 22, fontWeight: 800, color: colors.ink }}>
                      إعلانات مشابهة
                    </Typography>
                    <Link
                      href="/ads?category=cars"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: colors.primary, fontSize: 14, fontWeight: 700 }}
                    >
                      <span>عرض الكل</span>
                      <Icon icon="solar:arrow-left-linear" width={18} height={18} />
                    </Link>
                  </Stack>

                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                      gap: 2,
                    }}
                  >
                    {SIMILAR_ADS.map((item) => (
                      <Box
                        key={item.id}
                        component={Link}
                        href={`/ads/${item.id}`}
                        sx={{
                          bgcolor: '#ffffff',
                          border: `1px solid ${colors.line}`,
                          borderRadius: '20px',
                          overflow: 'hidden',
                          textDecoration: 'none',
                          transition: 'transform 0.2s, box-shadow 0.2s',
                          '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 10px 24px rgba(15,23,42,0.08)' },
                        }}
                      >
                        <Box
                          sx={{
                            position: 'relative',
                            height: 170,
                            backgroundImage: `url(${item.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 10,
                              left: 10,
                              width: 34,
                              height: 34,
                              borderRadius: '50%',
                              bgcolor: 'rgba(255,255,255,0.94)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#64748b',
                            }}
                          >
                            <Icon icon="solar:heart-linear" width={18} height={18} />
                          </Box>
                        </Box>
                        <Stack spacing={1} sx={{ p: 2 }}>
                          <Typography sx={{ fontSize: 15, fontWeight: 700, color: colors.ink, lineHeight: 1.5, minHeight: 44, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {item.title}
                          </Typography>
                          <Typography sx={{ fontSize: 18, fontWeight: 800, color: colors.primary }}>
                            {item.price}
                          </Typography>
                          <Stack direction="row" spacing={1.5} sx={{ color: colors.muted, fontSize: 12 }}>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Icon icon="solar:map-point-linear" width={14} height={14} />
                              <span>{item.location}</span>
                            </Stack>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Icon icon="solar:clock-circle-linear" width={14} height={14} />
                              <span>{item.time}</span>
                            </Stack>
                          </Stack>
                        </Stack>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Stack>

              {/* Sidebar */}
              <Stack spacing={2.5} sx={{ position: { lg: 'sticky' }, top: { lg: 96 } }}>
                {/* Price / actions */}
                <Box
                  sx={{
                    bgcolor: '#ffffff',
                    border: `1px solid ${colors.line}`,
                    borderRadius: '24px',
                    p: 2.5,
                    boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <Stack spacing={2}>
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                        <Box sx={{ px: 1.25, py: 0.5, borderRadius: '999px', bgcolor: '#ecfdf5', color: '#059669', fontSize: 12, fontWeight: 700 }}>
                          قابل للتفاوض
                        </Box>
                      </Stack>
                      <Typography sx={{ fontSize: 34, fontWeight: 800, color: colors.primary, lineHeight: 1.2 }}>
                        {ad.price}
                      </Typography>
                    </Box>

                    <Button
                      variant="contained"
                      fullWidth
                      startIcon={<Icon icon="solar:phone-calling-bold" width={20} height={20} />}
                      sx={{ height: 48, borderRadius: '14px', fontSize: 15, fontWeight: 700 }}
                    >
                      اتصال بالمعلن
                    </Button>

                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<Icon icon="solar:chat-round-dots-linear" width={20} height={20} />}
                      sx={{
                        height: 48,
                        borderRadius: '14px',
                        fontSize: 15,
                        fontWeight: 700,
                        borderColor: colors.line,
                        color: colors.ink,
                        '&:hover': { borderColor: '#cbd5e1', bgcolor: '#f8fafc' },
                      }}
                    >
                      مراسلة في بيعات
                    </Button>

                    <Divider sx={{ borderColor: '#eef2f7' }} />

                    <Stack direction="row" spacing={1.5}>
                      <Button
                        fullWidth
                        onClick={() => setSaved((v) => !v)}
                        startIcon={<Icon icon={saved ? 'solar:bookmark-bold' : 'solar:bookmark-linear'} width={18} height={18} />}
                        sx={{ color: saved ? colors.primary : colors.muted, fontWeight: 700, bgcolor: '#f8fafc', borderRadius: '12px', height: 42 }}
                      >
                        {saved ? 'تم الحفظ' : 'حفظ'}
                      </Button>
                      <Button
                        fullWidth
                        startIcon={<Icon icon="solar:share-linear" width={18} height={18} />}
                        sx={{ color: colors.muted, fontWeight: 700, bgcolor: '#f8fafc', borderRadius: '12px', height: 42 }}
                      >
                        مشاركة
                      </Button>
                    </Stack>
                  </Stack>
                </Box>

                {/* Seller card */}
                <Box
                  sx={{
                    bgcolor: '#ffffff',
                    border: `1px solid ${colors.line}`,
                    borderRadius: '24px',
                    p: 2.5,
                  }}
                >
                  <Typography sx={{ fontSize: 16, fontWeight: 800, color: colors.ink, mb: 2 }}>
                    المعلن
                  </Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar
                      src={ad.seller.avatar}
                      alt={ad.seller.name}
                      sx={{ width: 56, height: 56, bgcolor: '#e2e8f0' }}
                    />
                    <Box sx={{ minWidth: 0 }}>
                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <Typography sx={{ fontSize: 16, fontWeight: 800, color: colors.ink }}>
                          {ad.seller.name}
                        </Typography>
                        {ad.seller.verified && (
                          <Icon icon="solar:verified-check-bold" width={18} height={18} color="#2563eb" />
                        )}
                      </Stack>
                      <Typography sx={{ fontSize: 13, color: colors.muted, mt: 0.25 }}>
                        {ad.seller.memberSince}
                      </Typography>
                      {ad.seller.verified && (
                        <Typography sx={{ fontSize: 12, color: '#059669', fontWeight: 600, mt: 0.25 }}>
                          معلن موثّق
                        </Typography>
                      )}
                    </Box>
                  </Stack>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      height: 44,
                      borderRadius: '14px',
                      fontWeight: 700,
                      borderColor: colors.line,
                      color: colors.ink,
                      '&:hover': { borderColor: '#cbd5e1', bgcolor: '#f8fafc' },
                    }}
                  >
                    متابعة المعلن
                  </Button>
                </Box>

                {/* Safety tips */}
                <Box
                  sx={{
                    bgcolor: '#fffbeb',
                    border: '1px solid #fde68a',
                    borderRadius: '24px',
                    p: 2.5,
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.25 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '10px',
                        bgcolor: '#fef3c7',
                        color: '#b45309',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon icon="solar:shield-warning-bold" width={20} height={20} />
                    </Box>
                    <Typography sx={{ fontSize: 16, fontWeight: 800, color: '#92400e' }}>
                      نصائح الأمان
                    </Typography>
                  </Stack>
                  <Stack spacing={1} sx={{ color: '#92400e', fontSize: 13, lineHeight: 1.8 }}>
                    <Typography sx={{ fontSize: 13, lineHeight: 1.8, color: '#92400e' }}>
                      • قابل البائع في مكان عام وآمن.
                    </Typography>
                    <Typography sx={{ fontSize: 13, lineHeight: 1.8, color: '#92400e' }}>
                      • لا تقم بتحويل أي مبالغ قبل معاينة المنتج.
                    </Typography>
                    <Typography sx={{ fontSize: 13, lineHeight: 1.8, color: '#92400e' }}>
                      • تأكد من حالة السيارة والأوراق قبل الدفع.
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </Box>
          </Stack>
        </Container>
      </Box>

      <PublicFooter />
    </Box>
  );
}
