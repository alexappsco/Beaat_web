'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Box, Container, IconButton, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import SectionTitle from '../components/SectionTitle';
import { MotionCard } from '../components/MotionPrimitives';

const SUPER_ADS = [
  {
    id: '1',
    title: 'تويوتا لاندكروزر VXR 2023 — فل كامل وكالة',
    price: '18,750 د.ك',
    location: 'حولي',
    time: 'منذ ساعتين',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: '2',
    title: 'مرسيدس G-Class 2022 — ماشية 18 ألف كم',
    price: '64,000 د.ك',
    location: 'الجهراء',
    time: 'منذ 5 ساعات',
    image: '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
  },
  {
    id: '3',
    title: 'رينج روفر سبورت 2022 بحالة الوكالة',
    price: '34,000 د.ك',
    location: 'السالمية',
    time: 'منذ يوم',
    image: '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
  },
  {
    id: '4',
    title: 'شقة للبيع في السالمية — إطلالة بحرية',
    price: '135,000 د.ك',
    location: 'السالمية',
    time: 'منذ يومين',
    image: '/imgs/194352ffeffc522cc57a294f8c2b6007fc9a15a4.png',
  },
];

export default function SuperAdsSection() {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#f8fafc', py: 8 }}>
      <Container maxWidth="lg">
        <Stack spacing={4}>
          <SectionTitle
            title="إعلانات سوبر"
            subtitle="إعلانات مميزة في أعلى النتائج والصفحة الرئيسية"
            actionLabel="عرض الكل"
            actionHref="/ads"
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                lg: 'repeat(4, 1fr)',
              },
              gap: 2.5,
            }}
          >
            {SUPER_ADS.map((ad, idx) => {
              const isFav = !!favorites[ad.id];
              return (
                <MotionCard key={ad.id} index={idx} style={{ height: '100%' }}>
                  <Box
                    component={Link}
                    href={`/ads/${ad.id}`}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                      borderRadius: '20px',
                      border: '1px solid #e8eef5',
                      bgcolor: '#ffffff',
                      boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                      transition: 'box-shadow 0.2s',
                      '&:hover': {
                        boxShadow: '0px 12px 24px rgba(15, 23, 41, 0.08)',
                      },
                    }}
                  >
                  {/* Image */}
                  <Box
                    sx={{
                      position: 'relative',
                      height: 190,
                      width: '100%',
                      backgroundImage: `url(${ad.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    {/* Super Badge */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.5,
                        borderRadius: '999px',
                        bgcolor: '#fef3c7',
                        px: 1.25,
                        py: 0.5,
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#b45309',
                      }}
                    >
                      <Icon icon="solar:crown-bold" width={14} height={14} />
                      <span>سوبر</span>
                    </Box>

                    {/* Favorite Button */}
                    <IconButton
                      onClick={(e) => toggleFavorite(e, ad.id)}
                      aria-label="إضافة للمفضلة"
                      sx={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        width: 34,
                        height: 34,
                        bgcolor: 'rgba(255, 255, 255, 0.92)',
                        color: isFav ? '#ef4444' : '#64748b',
                        '&:hover': { bgcolor: '#ffffff' },
                      }}
                    >
                      <Icon
                        icon={isFav ? 'solar:heart-bold' : 'solar:heart-linear'}
                        width={18}
                        height={18}
                      />
                    </IconButton>
                  </Box>

                  {/* Body */}
                  <Stack spacing={1.25} sx={{ p: 2, flex: 1 }}>
                    <Typography
                      sx={{
                        fontSize: '15px',
                        fontWeight: 600,
                        lineHeight: '22px',
                        color: '#1e293b',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        minHeight: 44,
                      }}
                    >
                      {ad.title}
                    </Typography>

                    <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#2563eb' }}>
                      {ad.price}
                    </Typography>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1.5}
                      sx={{ pt: 0.5, fontSize: '12px', color: '#64748b' }}
                    >
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Icon icon="solar:map-point-linear" width={14} height={14} />
                        <span>{ad.location}</span>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Icon icon="solar:clock-circle-linear" width={14} height={14} />
                        <span>{ad.time}</span>
                      </Stack>
                    </Stack>
                  </Stack>
                </Box>
                </MotionCard>
              );
            })}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
