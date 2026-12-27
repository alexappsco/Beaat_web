'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { MotionCard, MotionHeading } from '../components/MotionPrimitives';

const SELLER_FEATURES = [
  'تابع المشاهدات والمكالمات والمفضلة لكل إعلان',
  'جدّد إعلانك أو رقّه إلى سوبر بضغطة واحدة',
  'استخدم كود خصم عند شراء الباقات',
  'اشحن محفظتك وراجع كل عملياتك ومدفوعاتك',
];

const CHART_BARS = [
  { height: 28, active: false },
  { height: 48, active: false },
  { height: 36, active: false },
  { height: 68, active: false },
  { height: 54, active: false },
  { height: 92, active: true },
  { height: 76, active: false },
];

export default function SellersSection() {
  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#ffffff', py: 8 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', lg: 'row' }}
          alignItems="center"
          justifyContent="space-between"
          spacing={6}
        >
          {/* Right Side: Text & Checklist */}
          <Stack spacing={2.5} alignItems="flex-start" sx={{ maxWidth: 520, width: '100%' }}>
            <Box
              component="span"
              sx={{
                borderRadius: '999px',
                bgcolor: '#eff6ff',
                px: 1.75,
                py: 0.5,
                fontSize: '13px',
                fontWeight: 600,
                color: '#2563eb',
              }}
            >
              للبائعين
            </Box>

            <MotionHeading>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '28px', sm: '34px' },
                  fontWeight: 700,
                  lineHeight: { xs: '40px', sm: '46px' },
                  color: '#1e293b',
                }}
              >
                لوحة تحكم كاملة لإدارة إعلاناتك
              </Typography>
            </MotionHeading>

            <Stack spacing={1.5} sx={{ pt: 0.5 }}>
              {SELLER_FEATURES.map((item) => (
                <Stack key={item} direction="row" alignItems="center" spacing={1.25}>
                  <Icon
                    icon="solar:check-circle-bold"
                    width={20}
                    height={20}
                    style={{ color: '#2563eb', flexShrink: 0 }}
                  />
                  <Typography sx={{ fontSize: '15px', color: '#334155' }}>
                    {item}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            <Button
              component={Link}
              href="/auth/register"
              variant="contained"
              sx={{
                mt: 1,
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
              ابدأ كبائع
            </Button>
          </Stack>

          {/* Left Side: Dashboard Analytics Card */}
          <MotionCard index={1} style={{ width: '100%', maxWidth: 520 }}>
            <Box
              sx={{
                width: '100%',
                borderRadius: '28px',
                bgcolor: '#f1f5f9',
                p: { xs: 2.5, sm: 3.5 },
              }}
            >
            <Stack spacing={2.5}>
              {/* Top Stats */}
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                {/* Views */}
                <Box
                  sx={{
                    borderRadius: '20px',
                    bgcolor: '#ffffff',
                    p: 2.5,
                    boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '12px',
                        bgcolor: '#eff6ff',
                        color: '#2563eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon icon="solar:eye-linear" width={20} height={20} />
                    </Box>
                    <Box
                      sx={{
                        borderRadius: '999px',
                        bgcolor: '#ecfdf5',
                        px: 1.25,
                        py: 0.25,
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#10b981',
                      }}
                    >
                      +18% ↗
                    </Box>
                  </Stack>
                  <Typography sx={{ mt: 2, fontSize: '28px', fontWeight: 700, color: '#1e293b' }}>
                    12.4k
                  </Typography>
                  <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                    مشاهدات
                  </Typography>
                </Box>

                {/* Calls */}
                <Box
                  sx={{
                    borderRadius: '20px',
                    bgcolor: '#ffffff',
                    p: 2.5,
                    boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '12px',
                        bgcolor: '#eff6ff',
                        color: '#2563eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon icon="solar:phone-linear" width={20} height={20} />
                    </Box>
                    <Box
                      sx={{
                        borderRadius: '999px',
                        bgcolor: '#ecfdf5',
                        px: 1.25,
                        py: 0.25,
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#10b981',
                      }}
                    >
                      +9% ↗
                    </Box>
                  </Stack>
                  <Typography sx={{ mt: 2, fontSize: '28px', fontWeight: 700, color: '#1e293b' }}>
                    148
                  </Typography>
                  <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                    اتصالات
                  </Typography>
                </Box>
              </Box>

              {/* 7-day Chart */}
              <Box
                sx={{
                  borderRadius: '20px',
                  bgcolor: '#ffffff',
                  p: 2.5,
                  boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', mb: 2.5 }}>
                  مشاهدات آخر 7 أيام
                </Typography>

                <Stack
                  direction="row"
                  alignItems="flex-end"
                  justifyContent="space-between"
                  spacing={1.5}
                  sx={{ height: 100, px: 1 }}
                >
                  {CHART_BARS.map((bar, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        flex: 1,
                        height: `${bar.height}%`,
                        borderRadius: '8px',
                        bgcolor: bar.active ? '#2563eb' : '#bfdbfe',
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Box>
          </MotionCard>
        </Stack>
      </Container>
    </Box>
  );
}
