'use client';

import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { MotionHeading, MotionImage } from './MotionPrimitives';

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
              <MotionHeading>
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
              </MotionHeading>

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
            <MotionImage direction="up" delay={0.15}>
              <Box
                component="img"
                src="/imgs/Phone (3).png"
                alt="تطبيق بيعات - مركز المكافآت"
                sx={{
                  width: { xs: 240, sm: 290 },
                  height: 'auto',
                  display: 'block',
                  filter: 'drop-shadow(0px -10px 40px rgba(0, 0, 0, 0.35))',
                }}
              />
            </MotionImage>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
