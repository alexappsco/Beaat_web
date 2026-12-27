'use client';

import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

export default function AppCtaSection() {
  return (
    <Box component="section" id="app-download" sx={{ width: '100%', bgcolor: '#ffffff', py: 8 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '32px',
            bgcolor: '#0f172a',
            px: { xs: 3, sm: 6, lg: 8 },
            pt: { xs: 5, lg: 6 },
            pb: { xs: 0, lg: 0 },
            color: '#ffffff',
          }}
        >
          <Stack
            direction={{ xs: 'column', lg: 'row' }}
            alignItems={{ xs: 'center', lg: 'flex-end' }}
            justifyContent="space-between"
            spacing={5}
          >
            {/* Right Side: Text & Store Buttons */}
            <Box sx={{ maxWidth: 540, pb: { xs: 2, lg: 6 }, width: '100%' }}>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '28px', sm: '36px' },
                  fontWeight: 700,
                  lineHeight: { xs: '40px', sm: '50px' },
                }}
              >
                حمّل تطبيق بيعات
              </Typography>

              <Typography
                sx={{
                  mt: 1.5,
                  fontSize: { xs: '15px', sm: '16px' },
                  lineHeight: '26px',
                  color: '#94a3b8',
                }}
              >
                كل مميزات الموقع في جيبك: انشر، تصفّح، وتواصل في أي وقت.
              </Typography>

              <Stack direction="row" flexWrap="wrap" gap={1.5} sx={{ mt: 3.5 }}>
                <Box
                  component="a"
                  href="#app-store"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    borderRadius: '16px',
                    border: '1px solid #334155',
                    bgcolor: '#1e293b',
                    px: 3,
                    py: 1.5,
                    color: '#ffffff',
                    '&:hover': { bgcolor: '#334155' },
                  }}
                >
                  <Icon icon="solar:smartphone-linear" width={22} height={22} />
                  <Box>
                    <Typography sx={{ fontSize: '11px', color: '#94a3b8', lineHeight: 1.2 }}>
                      حمل التطبيق من
                    </Typography>
                    <Typography sx={{ fontSize: '15px', fontWeight: 700, lineHeight: 1.2 }}>
                      App Store
                    </Typography>
                  </Box>
                </Box>

                <Box
                  component="a"
                  href="#google-play"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    borderRadius: '16px',
                    border: '1px solid #334155',
                    bgcolor: '#1e293b',
                    px: 3,
                    py: 1.5,
                    color: '#ffffff',
                    '&:hover': { bgcolor: '#334155' },
                  }}
                >
                  <Icon icon="solar:smartphone-linear" width={22} height={22} />
                  <Box>
                    <Typography sx={{ fontSize: '11px', color: '#94a3b8', lineHeight: 1.2 }}>
                      حمل التطبيق من
                    </Typography>
                    <Typography sx={{ fontSize: '15px', fontWeight: 700, lineHeight: 1.2 }}>
                      Google Play
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </Box>

            {/* Left Side: Phone Mockup Peeking Up */}
            <Box
              sx={{
                width: { xs: 260, sm: 290 },
                borderTopLeftRadius: '34px',
                borderTopRightRadius: '34px',
                border: '6px solid #1e293b',
                borderBottom: 'none',
                bgcolor: '#ffffff',
                p: 2.5,
                pb: 3,
                color: '#1e293b',
                boxShadow: '0px -10px 40px rgba(0, 0, 0, 0.35)',
              }}
            >
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography sx={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                      مركز المكافآت
                    </Typography>
                    <Typography sx={{ fontSize: '10px', color: '#64748b' }}>
                      استمتع بمزايا حصرية لنشاطك
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      bgcolor: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon icon="solar:user-bold" width={16} height={16} />
                  </Box>
                </Stack>

                <Box
                  sx={{
                    borderRadius: '18px',
                    p: 2,
                    color: '#ffffff',
                    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: '8px',
                        bgcolor: 'rgba(255,255,255,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon icon="solar:star-bold" width={16} height={16} />
                    </Box>
                    <Typography sx={{ fontSize: '11px', color: '#dbeafe' }}>
                      نقاطك الحالية
                    </Typography>
                  </Stack>

                  <Typography sx={{ mt: 1, fontSize: '24px', fontWeight: 700 }}>
                    2,450{' '}
                    <Box component="span" sx={{ fontSize: '12px', fontWeight: 500 }}>
                      نقطة
                    </Box>
                  </Typography>

                  <Stack spacing={0.5} sx={{ mt: 1.5 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ fontSize: '10px', color: '#dbeafe' }}>
                      <span>المستوى القادم: ذهبي</span>
                      <span>75%</span>
                    </Stack>
                    <Box sx={{ height: 6, width: '100%', borderRadius: '999px', bgcolor: 'rgba(255,255,255,0.25)' }}>
                      <Box sx={{ height: '100%', width: '75%', borderRadius: '999px', bgcolor: '#ffffff' }} />
                    </Box>
                  </Stack>
                </Box>
              </Stack>
            </Box>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
