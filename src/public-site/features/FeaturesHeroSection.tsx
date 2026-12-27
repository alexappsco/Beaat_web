'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { MotionTypewriter } from '../components/MotionPrimitives';

export default function FeaturesHeroSection() {
  return (
    <Box
      component="section"
      sx={{
        width: '100%',
        background: 'linear-gradient(180deg, #e6eeff 0%, #f8fafc 100%)',
        py: 7,
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={2} alignItems="center" textAlign="center">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '32px', sm: '48px' },
              fontWeight: 700,
              lineHeight: { xs: '44px', sm: '64px' },
              color: '#1e293b',
              minHeight: { xs: 44, sm: 64 },
            }}
          >
            <MotionTypewriter lines={[{ text: 'كل ما تحتاجه لتبيع وتشتري' }]} />
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: '16px', sm: '18px' },
              lineHeight: '30px',
              color: '#64748b',
              maxWidth: 680,
            }}
          >
            مميزات بيعات كاملة للمشتري والبائع، على الموقع وفي التطبيق بنفس التجربة.
          </Typography>

          <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1.5} sx={{ pt: 1 }}>
            <Button
              component={Link}
              href="/auth/register"
              variant="contained"
              sx={{
                height: 52,
                borderRadius: '16px',
                bgcolor: '#2563eb',
                px: 3.5,
                fontSize: '16px',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': { bgcolor: '#1d4ed8' },
              }}
            >
              أنشئ حسابك مجاناً
            </Button>
            <Button
              component={Link}
              href="/ads"
              variant="outlined"
              sx={{
                height: 52,
                borderRadius: '16px',
                borderColor: '#2563eb',
                borderWidth: '1.5px',
                px: 3.5,
                fontSize: '16px',
                fontWeight: 600,
                color: '#2563eb',
                textTransform: 'none',
                '&:hover': { bgcolor: '#eff6ff', borderColor: '#1d4ed8' },
              }}
            >
              تصفح الإعلانات
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
