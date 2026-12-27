'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Divider, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import SectionTitle from './SectionTitle';

export interface PackagePlan {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

const DEFAULT_PLANS: PackagePlan[] = [
  {
    id: 'free',
    name: 'الباقة المجانية',
    price: 'مجاني',
    period: 'دائماً',
    description: 'مثالية للأفراد لبيع أغراضهم الشخصية بسهولة.',
    features: [
      'نشر حتى 5 إعلانات شهرياً',
      'ظهور قياسي في نتائج البحث',
      'محادثة مباشرة مع المشترين',
      'كسب نقاط المكافآت اليومية',
    ],
    ctaLabel: 'ابدأ مجاناً',
    ctaHref: '/auth/register',
  },
  {
    id: 'super',
    name: 'باقة السوبر',
    badge: 'الأكثر طلباً',
    price: '49 ر.س',
    period: '/ شهرياً',
    description: 'ضاعف مشاهداتك وبِع أسرع مع أولوية الظهور.',
    features: [
      'حتى 25 إعلاناً شهرياً',
      '3 إعلانات سوبر مميزة مجاناً',
      'أولوية الظهور في الصفحة الرئيسية',
      'تحليلات متقدمة للمشاهدات والتفاعل',
      'شارة بائع موثوق',
    ],
    highlighted: true,
    ctaLabel: 'اشترك الآن',
    ctaHref: '/packages',
  },
  {
    id: 'business',
    name: 'باقة المتاجر',
    price: '149 ر.س',
    period: '/ شهرياً',
    description: 'مصممة للمعارض والشركات لإدارة مخزونها باحترافية.',
    features: [
      'إعلانات غير محدودة شهرياً',
      '10 إعلانات سوبر مميزة',
      'صفحة متجر مخصصة بهويتك',
      'دعم فني مخصص وأولوية قصوى',
    ],
    ctaLabel: 'تواصل معنا',
    ctaHref: '/packages',
  },
];

interface PackagesSectionProps {
  plans?: PackagePlan[];
  showActionLink?: boolean;
}

export default function PackagesSection({
  plans = DEFAULT_PLANS,
  showActionLink = true,
}: PackagesSectionProps) {
  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#f8fafc', py: 8 }}>
      <Container maxWidth="lg">
        <Stack spacing={5}>
          <SectionTitle
            title="باقات تناسب احتياجك"
            subtitle="ابدأ مجاناً وقم بالترقية في أي وقت لتصل إلى مشترين أكثر"
            actionLabel={showActionLink ? 'مقارنة جميع الباقات' : undefined}
            actionHref={showActionLink ? '/packages' : undefined}
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {plans.map((plan) => (
              <Box
                key={plan.id}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '24px',
                  p: 3.5,
                  bgcolor: '#ffffff',
                  border: plan.highlighted
                    ? '2px solid #2563eb'
                    : '1px solid #e8eef5',
                  boxShadow: plan.highlighted
                    ? '0px 12px 32px rgba(37, 99, 235, 0.12)'
                    : '0px 4px 8px rgba(15, 23, 41, 0.04)',
                }}
              >
                <Box>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, color: '#1e293b' }}>
                      {plan.name}
                    </Typography>
                    {plan.badge && (
                      <Box
                        sx={{
                          borderRadius: '999px',
                          bgcolor: '#eff6ff',
                          px: 1.5,
                          py: 0.5,
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#2563eb',
                        }}
                      >
                        {plan.badge}
                      </Box>
                    )}
                  </Stack>

                  <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mt: 2 }}>
                    <Typography
                      sx={{ fontSize: '36px', fontWeight: 700, lineHeight: '44px', color: '#1e293b' }}
                    >
                      {plan.price}
                    </Typography>
                    <Typography sx={{ fontSize: '14px', color: '#64748b' }}>
                      {plan.period}
                    </Typography>
                  </Stack>

                  <Typography sx={{ mt: 1, fontSize: '14px', lineHeight: '22px', color: '#64748b' }}>
                    {plan.description}
                  </Typography>

                  <Divider sx={{ my: 3, borderColor: '#f1f5f9' }} />

                  <Stack spacing={1.5}>
                    {plan.features.map((feat) => (
                      <Stack key={feat} direction="row" alignItems="center" spacing={1.25}>
                        <Icon
                          icon="solar:check-circle-bold"
                          width={18}
                          height={18}
                          style={{ color: '#2563eb', flexShrink: 0 }}
                        />
                        <Typography sx={{ fontSize: '14px', color: '#334155' }}>
                          {feat}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>

                <Button
                  component={Link}
                  href={plan.ctaHref}
                  fullWidth
                  variant={plan.highlighted ? 'contained' : 'outlined'}
                  sx={{
                    mt: 4,
                    height: 48,
                    borderRadius: '14px',
                    fontSize: '15px',
                    fontWeight: 600,
                    textTransform: 'none',
                    ...(plan.highlighted
                      ? {
                          bgcolor: '#2563eb',
                          color: '#ffffff',
                          '&:hover': { bgcolor: '#1d4ed8' },
                        }
                      : {
                          borderColor: '#e2e8f0',
                          bgcolor: '#f8fafc',
                          color: '#1e293b',
                          '&:hover': { bgcolor: '#f1f5f9', borderColor: '#cbd5e1' },
                        }),
                  }}
                >
                  {plan.ctaLabel}
                </Button>
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
