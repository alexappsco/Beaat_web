'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Box, Button, Container, InputBase, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { MotionImage, MotionTypewriter } from '../components/MotionPrimitives';

const POPULAR_SEARCHES = ['سيارات', 'عقارات', 'إلكترونيات', 'وظائف'];

export default function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/ads?q=${encodeURIComponent(q)}` : '/ads');
  };

  return (
    <Box
      component="section"
      sx={{
        width: '100%',
        background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)',
        py: { xs: 6, lg: 9 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          alignItems="center"
          justifyContent="space-between"
          spacing={6}
        >
          {/* Right Side: Text & Search */}
          <Stack spacing={2.5} alignItems="flex-start" sx={{ maxWidth: 580, width: '100%' }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                borderRadius: '999px',
                border: '1px solid #dbeafe',
                bgcolor: '#ffffff',
                px: 2,
                py: 0.75,
                fontSize: '13px',
                fontWeight: 600,
                color: '#2563eb',
              }}
            >
              <Icon icon="solar:stars-bold" width={16} height={16} />
              <span>سوق عربي بتجربة أبسط وأسرع</span>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '34px', sm: '48px' },
                fontWeight: 700,
                lineHeight: { xs: '46px', sm: '62px' },
                color: '#1e293b',
                minHeight: { xs: 92, sm: 124 },
              }}
            >
              <MotionTypewriter
                lines={[
                  { text: 'بع واشترِ كل شيء' },
                  { text: 'في مكان واحد', color: '#2563eb' },
                ]}
              />
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '15px', sm: '17px' },
                lineHeight: '28px',
                color: '#64748b',
              }}
            >
              سيارات، عقارات، إلكترونيات، وظائف وخدمات. انشر إعلانك في دقائق بمساعدة الذكاء الاصطناعي، وتواصل مع المشترين بأمان.
            </Typography>

            {/* Search Bar */}
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'stretch', sm: 'center' },
                gap: 1,
                borderRadius: '18px',
                border: '1px solid #e2e8f0',
                bgcolor: '#ffffff',
                p: 1,
                boxShadow: '0px 8px 24px rgba(15, 23, 41, 0.05)',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1} sx={{ flex: 1, px: 1.5 }}>
                <Icon icon="solar:magnifer-linear" width={20} height={20} style={{ color: '#94a3b8' }} />
                <InputBase
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ماذا تبحث عن اليوم؟"
                  sx={{ flex: 1, fontSize: '14px', color: '#1e293b' }}
                />
              </Stack>

              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{
                  px: 1.5,
                  borderRight: { sm: '1px solid #e2e8f0' },
                  color: '#475569',
                  fontSize: '14px',
                }}
              >
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ cursor: 'pointer' }}>
                  <span>جميع الأقسام</span>
                  <Icon icon="solar:alt-arrow-down-linear" width={16} height={16} />
                </Stack>
                <Stack direction="row" alignItems="center" spacing={0.5} sx={{ cursor: 'pointer' }}>
                  <Icon icon="solar:map-point-linear" width={16} height={16} />
                  <span>الكويت</span>
                </Stack>
              </Stack>

              <Button
                type="submit"
                variant="contained"
                sx={{
                  height: 44,
                  borderRadius: '12px',
                  bgcolor: '#2563eb',
                  px: 3,
                  fontSize: '14px',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#1d4ed8' },
                }}
              >
                بحث
              </Button>
            </Box>

            {/* Popular Searches */}
            <Stack direction="row" alignItems="center" flexWrap="wrap" gap={1}>
              <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                الأكثر بحثاً:
              </Typography>
              {POPULAR_SEARCHES.map((tag) => (
                <Box
                  key={tag}
                  component={Link}
                  href={`/ads?q=${encodeURIComponent(tag)}`}
                  sx={{
                    borderRadius: '999px',
                    border: '1px solid #e2e8f0',
                    bgcolor: '#ffffff',
                    px: 1.75,
                    py: 0.5,
                    fontSize: '13px',
                    color: '#475569',
                    '&:hover': { borderColor: '#2563eb', color: '#2563eb' },
                  }}
                >
                  {tag}
                </Box>
              ))}
            </Stack>

            {/* CTA Buttons */}
            <Stack direction="row" flexWrap="wrap" gap={1.5} sx={{ pt: 1 }}>
              <Button
                component={Link}
                href="/auth/register"
                variant="contained"
                sx={{
                  height: 48,
                  borderRadius: '14px',
                  bgcolor: '#2563eb',
                  px: 3.5,
                  fontSize: '15px',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#1d4ed8' },
                }}
              >
                أضف إعلانك
              </Button>
              <Button
                component={Link}
                href="#app-download"
                variant="outlined"
                sx={{
                  height: 48,
                  borderRadius: '14px',
                  borderColor: '#cbd5e1',
                  bgcolor: '#ffffff',
                  px: 3.5,
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#1e293b',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#f8fafc', borderColor: '#94a3b8' },
                }}
              >
                حمّل التطبيق
              </Button>
            </Stack>
          </Stack>

          {/* Left Side: Overlapping Phone Mockups */}
          <Box
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              maxWidth: 540,
              minHeight: { xs: 380, sm: 480 },
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                width: 380,
                height: 380,
                borderRadius: '50%',
                bgcolor: 'rgba(37, 99, 235, 0.12)',
                filter: 'blur(60px)',
              }}
            />
            <MotionImage immediate delay={0.12} direction="up">
              <Box
                component="img"
                src="/imgs/Phone (1).png"
                alt="شاشة الرئيسية لتطبيق بيعات"
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  width: { xs: 190, sm: 245 },
                  height: 'auto',
                  transform: 'translateX(28px) translateY(-16px)',
                  filter: 'drop-shadow(0px 24px 48px rgba(15, 23, 41, 0.16))',
                }}
              />
            </MotionImage>
            <MotionImage immediate delay={0.24} direction="up">
              <Box
                component="img"
                src="/imgs/Phone (2).png"
                alt="شاشة تفاصيل الإعلان"
                sx={{
                  position: 'relative',
                  zIndex: 2,
                  width: { xs: 195, sm: 250 },
                  height: 'auto',
                  transform: 'translateX(-24px) translateY(20px)',
                  filter: 'drop-shadow(0px 28px 56px rgba(15, 23, 41, 0.22))',
                }}
              />
            </MotionImage>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
