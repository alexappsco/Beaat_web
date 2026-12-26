'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Container, Divider, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

const FOOTER_COLUMNS = [
  {
    title: 'المنصة',
    links: [
      { label: 'الرئيسية', href: '/' },
      { label: 'تصفح الإعلانات', href: '/ads' },
      { label: 'المميزات', href: '/features' },
      { label: 'الباقات والأسعار', href: '/packages' },
    ],
  },
  {
    title: 'الأقسام الشائعة',
    links: [
      { label: 'السيارات والمركبات', href: '/ads?category=cars' },
      { label: 'العقارات', href: '/ads?category=real-estate' },
      { label: 'الإلكترونيات', href: '/ads?category=electronics' },
      { label: 'الأثاث والمنزل', href: '/ads?category=furniture' },
    ],
  },
  {
    title: 'الدعم والقانونية',
    links: [
      { label: 'مركز المساعدة', href: '/help' },
      { label: 'الأسئلة الشائعة', href: '/help#faq' },
      { label: 'شروط الاستخدام', href: '/help#terms' },
      { label: 'سياسة الخصوصية', href: '/help#privacy' },
    ],
  },
];

export default function PublicFooter() {
  return (
    <Box component="footer" sx={{ width: '100%', bgcolor: '#0f172a', color: '#ffffff' }}>
      <Container maxWidth="lg" sx={{ py: 7 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '4fr 8fr' },
            gap: 5,
          }}
        >
          {/* Brand Column */}
          <Stack spacing={2} alignItems="flex-start">
            <Link
              href="/"
              style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '11px',
                  bgcolor: '#2563eb',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon icon="solar:tag-bold" width={20} height={20} />
              </Box>
              <Typography sx={{ fontSize: '26px', fontWeight: 700, lineHeight: '40px' }}>
                بيعات
              </Typography>
            </Link>

            <Typography
              sx={{ maxWidth: 320, fontSize: '14px', lineHeight: '24px', color: '#94a3b8' }}
            >
              منصة الإعلانات المبوبة الأولى للبيع والشراء بسهولة وأمان. تواصل مباشر، إعلانات سوبر، ونقاط مكافآت مع كل نشاط.
            </Typography>

            <Stack direction="row" spacing={1.5} sx={{ pt: 0.5 }}>
              <Box
                component="a"
                href="#app-download"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  borderRadius: '12px',
                  border: '1px solid #1e293b',
                  bgcolor: 'rgba(30, 41, 59, 0.6)',
                  px: 1.75,
                  py: 1,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#fff',
                  '&:hover': { bgcolor: '#1e293b' },
                }}
              >
                <Icon icon="ic:baseline-apple" width={18} height={18} />
                <span>App Store</span>
              </Box>
              <Box
                component="a"
                href="#app-download"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  borderRadius: '12px',
                  border: '1px solid #1e293b',
                  bgcolor: 'rgba(30, 41, 59, 0.6)',
                  px: 1.75,
                  py: 1,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#fff',
                  '&:hover': { bgcolor: '#1e293b' },
                }}
              >
                <Icon icon="logos:google-play-icon" width={16} height={16} />
                <span>Google Play</span>
              </Box>
            </Stack>
          </Stack>

          {/* Link Columns */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)' },
              gap: 4,
            }}
          >
            {FOOTER_COLUMNS.map((col) => (
              <Stack key={col.title} spacing={2}>
                <Typography sx={{ fontSize: '15px', fontWeight: 600, color: '#fff' }}>
                  {col.title}
                </Typography>
                <Stack spacing={1.25}>
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      style={{ fontSize: '14px', color: '#94a3b8' }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </Stack>
              </Stack>
            ))}
          </Box>
        </Box>

        <Divider sx={{ my: 4, borderColor: '#1e293b' }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
          sx={{ fontSize: '13px', color: '#64748b' }}
        >
          <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
            © {new Date().getFullYear()} بيعات. جميع الحقوق محفوظة.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Link href="/help#terms" style={{ color: '#64748b' }}>
              الشروط والأحكام
            </Link>
            <Link href="/help#privacy" style={{ color: '#64748b' }}>
              الخصوصية
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
