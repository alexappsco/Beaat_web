'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { MotionHeading } from './MotionPrimitives';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  actionLabel,
  actionHref,
}: SectionTitleProps) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
      justifyContent="space-between"
      spacing={2}
      sx={{ width: '100%' }}
    >
      <MotionHeading>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '26px', sm: '32px' },
            fontWeight: 700,
            lineHeight: { xs: '36px', sm: '44px' },
            color: '#1e293b',
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            sx={{
              mt: 0.75,
              fontSize: { xs: '15px', sm: '16px' },
              lineHeight: '25px',
              color: '#64748b',
            }}
          >
            {subtitle}
          </Typography>
        )}
      </MotionHeading>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '15px',
            fontWeight: 600,
            color: '#2563eb',
            flexShrink: 0,
          }}
        >
          <span>{actionLabel}</span>
          <Icon icon="solar:arrow-left-linear" width={18} height={18} />
        </Link>
      )}
    </Stack>
  );
}
