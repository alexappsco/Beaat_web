'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { MotionCard, MotionHeading } from '../components/MotionPrimitives';

const LEVELS = [
  { name: 'برونزي', range: '0 – 1,000', active: false },
  { name: 'فضي', range: '1,000 – 3,000', active: true },
  { name: 'ذهبي', range: '3,000+', active: false },
];

export default function RewardsSection() {
  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#ffffff', py: 7 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            overflow: 'hidden',
            borderRadius: '32px',
            px: { xs: 3, sm: 6, lg: 7 },
            py: 6,
            backgroundImage:
              'linear-gradient(157deg, rgb(37, 99, 235) 0%, rgb(29, 78, 216) 71.429%)',
          }}
        >
          <Stack
            direction={{ xs: 'column', lg: 'row' }}
            alignItems="center"
            justifyContent="space-between"
            spacing={5}
          >
            {/* Text */}
            <Stack spacing={2} alignItems="flex-start" sx={{ maxWidth: 580, color: '#ffffff' }}>
              <Box
                component="span"
                sx={{
                  borderRadius: '999px',
                  bgcolor: '#ffffff',
                  px: 1.75,
                  py: 0.5,
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#2563eb',
                }}
              >
                النقاط والمكافآت
              </Box>

              <MotionHeading>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '28px', sm: '36px' },
                    fontWeight: 700,
                    lineHeight: { xs: '40px', sm: '50px' },
                  }}
                >
                  اكسب نقاطاً مع كل نشاط، واستبدلها بمزايا حقيقية
                </Typography>
              </MotionHeading>

              <Typography sx={{ fontSize: { xs: '15px', sm: '16px' }, lineHeight: '28px', color: '#dbeafe' }}>
                سجّل دخولك يومياً، انشر إعلاناتك، وادعُ أصدقاءك للحصول على نقاط تستبدلها بإعلانات سوبر وخدمات داخل التطبيق.
              </Typography>

              <Stack direction="row" flexWrap="wrap" gap={1.5} sx={{ pt: 1 }}>
                <Button
                  component={Link}
                  href="/features"
                  variant="contained"
                  sx={{
                    height: 52,
                    borderRadius: '16px',
                    bgcolor: '#ffffff',
                    px: 3.5,
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#2563eb',
                    textTransform: 'none',
                    '&:hover': { bgcolor: '#f8fafc' },
                  }}
                >
                  اعرف المزيد
                </Button>
                <Button
                  component={Link}
                  href="/auth/register"
                  variant="outlined"
                  sx={{
                    height: 52,
                    borderRadius: '16px',
                    borderColor: '#ffffff',
                    borderWidth: '1.5px',
                    px: 3.5,
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#ffffff',
                    textTransform: 'none',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.1)', borderColor: '#ffffff' },
                  }}
                >
                  ادعُ صديقاً
                </Button>
              </Stack>
            </Stack>

            {/* Level Card */}
            <MotionCard index={1} style={{ width: '100%', maxWidth: 420 }}>
              <Box
                sx={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2.25,
                  borderRadius: '24px',
                  bgcolor: '#ffffff',
                  p: 3,
                  boxShadow: '0px 30px 25px rgba(15, 23, 41, 0.28)',
                }}
              >
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography sx={{ fontSize: '14px', color: '#64748b' }}>
                  نقاطك الحالية
                </Typography>
                <Typography sx={{ fontSize: '32px', fontWeight: 700, lineHeight: '40px', color: '#2563eb' }}>
                  2,450
                </Typography>
              </Stack>

              {/* Progress */}
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography sx={{ fontSize: '13px', fontWeight: 500, color: '#1e293b' }}>
                    75% للمستوى الذهبي
                  </Typography>
                  <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                    550 نقطة
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    height: 10,
                    width: '100%',
                    overflow: 'hidden',
                    borderRadius: '999px',
                    bgcolor: '#e2e8f0',
                  }}
                >
                  <Box sx={{ height: '100%', width: '75%', borderRadius: '999px', bgcolor: '#2563eb' }} />
                </Box>
              </Stack>

              {/* Levels */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.25 }}>
                {LEVELS.map((lvl) => (
                  <Box
                    key={lvl.name}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 0.25,
                      borderRadius: '14px',
                      px: 1.75,
                      py: 1.25,
                      bgcolor: lvl.active ? '#eff6ff' : '#f1f5f9',
                      border: lvl.active ? '1.5px solid #2563eb' : 'none',
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: lvl.active ? '#2563eb' : '#1e293b',
                      }}
                    >
                      {lvl.name}
                    </Typography>
                    <Typography sx={{ fontSize: '12px', color: '#64748b' }}>
                      {lvl.range}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
            </MotionCard>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
