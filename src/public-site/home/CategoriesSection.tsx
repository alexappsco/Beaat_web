'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import SectionTitle from '../components/SectionTitle';

const CATEGORIES = [
  {
    id: 'cars',
    title: 'سيارات',
    subtitle: 'مركبات جديدة ومستعملة',
    icon: 'solar:car-bold-duotone',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'real-estate',
    title: 'عقارات',
    subtitle: 'بيع وإيجار وإدارة',
    icon: 'solar:buildings-2-bold-duotone',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'electronics',
    title: 'إلكترونيات',
    subtitle: 'جوالات وكمبيوترات وأجهزة',
    icon: 'solar:smartphone-bold-duotone',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'jobs',
    title: 'وظائف',
    subtitle: 'فرص عمل وتوظيف',
    icon: 'solar:case-bold-duotone',
    image:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'fashion',
    title: 'موضة وأزياء',
    subtitle: 'ملابس وإكسسوارات',
    icon: 'solar:t-shirt-bold-duotone',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'services',
    title: 'خدمات',
    subtitle: 'صيانة وخدمات منزلية',
    icon: 'solar:wrench-bold-duotone',
    image:
      'https://images.unsplash.com/photo-1581578731548-c646400cc692?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'hobbies',
    title: 'هوايات',
    subtitle: 'ألعاب ورياضة وهوايات',
    icon: 'solar:bicycle-bold-duotone',
    image:
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80',
  },
];

export default function CategoriesSection() {
  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#ffffff', py: 7 }}>
      <Container maxWidth="lg">
        <Stack spacing={4}>
          <SectionTitle
            title="تصفح حسب القسم"
            subtitle="من السيارات والعقارات إلى الوظائف والخدمات"
            actionLabel="عرض كل الأقسام"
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
            {CATEGORIES.map((cat) => (
              <Box
                key={cat.id}
                component={Link}
                href={`/ads?category=${cat.id}`}
                sx={{
                  position: 'relative',
                  height: 190,
                  overflow: 'hidden',
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  p: 2.25,
                  color: '#ffffff',
                  backgroundImage: `url(${cat.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-3px)' },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(15, 23, 42, 0.1) 0%, rgba(15, 23, 42, 0.78) 100%)',
                    zIndex: 0,
                  },
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 1,
                    width: 38,
                    height: 38,
                    borderRadius: '11px',
                    bgcolor: 'rgba(255, 255, 255, 0.92)',
                    color: '#2563eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon icon={cat.icon} width={20} height={20} />
                </Box>

                <Box sx={{ position: 'relative', zIndex: 1 }}>
                  <Typography sx={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.3 }}>
                    {cat.title}
                  </Typography>
                  <Typography sx={{ fontSize: '13px', color: '#e2e8f0', mt: 0.25 }}>
                    {cat.subtitle}
                  </Typography>
                </Box>
              </Box>
            ))}

            {/* 8th Card: All Categories */}
            <Box
              component={Link}
              href="/ads"
              sx={{
                height: 190,
                borderRadius: '20px',
                bgcolor: '#2563eb',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1.5,
                transition: 'background-color 0.2s, transform 0.2s',
                '&:hover': { bgcolor: '#1d4ed8', transform: 'translateY(-3px)' },
              }}
            >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: '50%',
                  bgcolor: '#ffffff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon icon="solar:alt-arrow-left-linear" width={24} height={24} />
              </Box>
              <Typography sx={{ fontSize: '17px', fontWeight: 700 }}>
                كل الأقسام
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
