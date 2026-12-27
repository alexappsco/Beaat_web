'use client';

import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

export interface FeatureShowcaseItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  icon: string;
  highlightValue: string;
  highlightLabel: string;
  reverse?: boolean;
  bgGray?: boolean;
}

export default function FeatureShowcaseRow({
  badge,
  title,
  description,
  bullets,
  icon,
  highlightValue,
  highlightLabel,
  reverse = false,
  bgGray = false,
}: FeatureShowcaseItem) {
  return (
    <Box
      component="section"
      sx={{
        width: '100%',
        bgcolor: bgGray ? '#f8fafc' : '#ffffff',
        py: 8,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', lg: reverse ? 'row-reverse' : 'row' }}
          alignItems="center"
          justifyContent="space-between"
          spacing={6}
        >
          {/* Text */}
          <Stack spacing={2.25} alignItems="flex-start" sx={{ maxWidth: 540, width: '100%' }}>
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
              {badge}
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '26px', sm: '32px' },
                fontWeight: 700,
                lineHeight: { xs: '38px', sm: '44px' },
                color: '#1e293b',
              }}
            >
              {title}
            </Typography>

            <Typography sx={{ fontSize: '16px', lineHeight: '28px', color: '#64748b' }}>
              {description}
            </Typography>

            <Stack spacing={1.25} sx={{ pt: 0.5 }}>
              {bullets.map((bullet) => (
                <Stack key={bullet} direction="row" alignItems="center" spacing={1.25}>
                  <Icon
                    icon="solar:check-circle-bold"
                    width={20}
                    height={20}
                    style={{ color: '#2563eb', flexShrink: 0 }}
                  />
                  <Typography sx={{ fontSize: '15px', color: '#334155' }}>
                    {bullet}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>

          {/* Visual Card */}
          <Box
            sx={{
              width: '100%',
              maxWidth: 480,
              borderRadius: '28px',
              border: '1px solid #e8eef5',
              bgcolor: bgGray ? '#ffffff' : '#f8fafc',
              p: 4,
              boxShadow: '0px 12px 32px rgba(15, 23, 41, 0.05)',
            }}
          >
            <Stack spacing={3} alignItems="center" textAlign="center">
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: '22px',
                  bgcolor: '#eff6ff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon icon={icon} width={38} height={38} />
              </Box>

              <Box>
                <Typography sx={{ fontSize: '32px', fontWeight: 700, color: '#1e293b' }}>
                  {highlightValue}
                </Typography>
                <Typography sx={{ mt: 0.5, fontSize: '15px', color: '#64748b' }}>
                  {highlightLabel}
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
