'use client';

import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Divider, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import SectionTitle from './SectionTitle';
import { MotionCard } from './MotionPrimitives';

const OPTIONAL_ADDONS = [
  {
    title: 'الترويج على وسائل التواصل',
    subtitle: 'مدفوع · 30 يوماً',
    icon: 'solar:megaphone-linear',
  },
  {
    title: 'إشعار الباحثين المطابقين',
    subtitle: 'مجاني',
    icon: 'solar:bell-linear',
  },
  {
    title: 'الاتصال داخل التطبيق',
    subtitle: 'مجاني · دون إظهار رقمك',
    icon: 'solar:phone-linear',
  },
];

interface PackagesSectionProps {
  showActionLink?: boolean;
  showAddons?: boolean;
  showTitle?: boolean;
}

export default function PackagesSection({
  showActionLink = true,
  showAddons = true,
  showTitle = true,
}: PackagesSectionProps) {
  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#f8fafc', py: 8 }}>
      <Container maxWidth="lg">
        <Stack spacing={5}>
          {showTitle && (
            <SectionTitle
              title="اختر الإعلان المناسب"
              subtitle="ابدأ بإعلان عادي، وارتقِ إلى سوبر عندما تحتاج لظهور أكبر"
              actionLabel={showActionLink ? 'تفاصيل الباقات' : undefined}
              actionHref={showActionLink ? '/packages' : undefined}
            />
          )}

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                lg: showAddons ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)',
              },
              maxWidth: showAddons ? '100%' : 820,
              mx: showAddons ? 0 : 'auto',
              width: '100%',
              gap: 3,
              alignItems: 'stretch',
            }}
          >
            {/* Card 1: Normal Ad */}
            <MotionCard index={0} style={{ height: '100%' }}>
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '24px',
                  border: '1px solid #e8eef5',
                  bgcolor: '#ffffff',
                  p: 3.5,
                  boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                }}
              >
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1.25}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, color: '#1e293b' }}>
                      إعلان عادي
                    </Typography>
                    <Box
                      sx={{
                        borderRadius: '999px',
                        bgcolor: '#eff6ff',
                        px: 1.25,
                        py: 0.25,
                        fontSize: '12px',
                        fontWeight: 600,
                        color: '#2563eb',
                      }}
                    >
                      للبداية
                    </Box>
                  </Stack>

                  <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mt: 2 }}>
                    <Typography sx={{ fontSize: '36px', fontWeight: 700, color: '#1e293b' }}>
                      مجاني*
                    </Typography>
                    <Typography sx={{ fontSize: '14px', color: '#64748b' }}>
                      / أول إعلان شهرياً
                    </Typography>
                  </Stack>

                  <Typography sx={{ mt: 1, fontSize: '14px', color: '#64748b' }}>
                    ظهور طبيعي في نتائج البحث
                  </Typography>

                  <Divider sx={{ my: 3, borderColor: '#f1f5f9' }} />

                  <Stack spacing={1.5}>
                    {[
                      'ظهور لمدة 30 يوماً',
                      'أول إعلان عادي مجاني شهرياً*',
                      'حتى 13 صورة وفيديو 90 ثانية',
                      'إحصائيات الإعلان',
                      'إدارة من لوحة التحكم',
                    ].map((feat) => (
                      <Stack key={feat} direction="row" alignItems="center" spacing={1.25}>
                        <Icon
                          icon="solar:check-circle-linear"
                          width={18}
                          height={18}
                          style={{ color: '#60a5fa', flexShrink: 0 }}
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
                  href="/auth/register"
                  fullWidth
                  variant="outlined"
                  sx={{
                    mt: 4,
                    height: 48,
                    borderRadius: '14px',
                    borderColor: '#2563eb',
                    borderWidth: '1.5px',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#2563eb',
                    textTransform: 'none',
                    '&:hover': { bgcolor: '#eff6ff', borderColor: '#1d4ed8' },
                  }}
                >
                  اختر الباقة
                </Button>
              </Box>
            </MotionCard>

            {/* Card 2: Super Ad (Solid Blue) */}
            <MotionCard index={1} style={{ height: '100%' }}>
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '24px',
                  bgcolor: '#2563eb',
                  color: '#ffffff',
                  p: 3.5,
                  boxShadow: '0px 18px 40px rgba(37, 99, 235, 0.25)',
                }}
              >
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1.25}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700 }}>
                      إعلان سوبر
                    </Typography>
                    <Box
                      sx={{
                        borderRadius: '999px',
                        bgcolor: '#ffffff',
                        px: 1.25,
                        py: 0.25,
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#2563eb',
                      }}
                    >
                      الأقوى
                    </Box>
                  </Stack>

                  <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mt: 2 }}>
                    <Typography sx={{ fontSize: '36px', fontWeight: 700 }}>
                      15
                    </Typography>
                    <Typography sx={{ fontSize: '14px', color: '#dbeafe' }}>
                      د.ك / إعلان
                    </Typography>
                  </Stack>

                  <Typography sx={{ mt: 1, fontSize: '14px', color: '#dbeafe' }}>
                    أقصى ظهور لإعلانك لمدة 30 يوماً
                  </Typography>

                  <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.2)' }} />

                  <Stack spacing={1.5}>
                    {[
                      'ظهور مميز في الصفحة الرئيسية',
                      'رفع الإعلان يومياً إلى أعلى القسم',
                      'مشاهدات تصل إلى 10 أضعاف',
                      'إشعار الباحثين المطابقين (اختياري)',
                      'الاتصال داخل التطبيق (اختياري)',
                    ].map((feat) => (
                      <Stack key={feat} direction="row" alignItems="center" spacing={1.25}>
                        <Icon
                          icon="solar:check-circle-linear"
                          width={18}
                          height={18}
                          style={{ color: '#ffffff', flexShrink: 0 }}
                        />
                        <Typography sx={{ fontSize: '14px', color: '#ffffff' }}>
                          {feat}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>

                <Button
                  component={Link}
                  href="/packages"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 4,
                    height: 48,
                    borderRadius: '14px',
                    bgcolor: '#ffffff',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#2563eb',
                    textTransform: 'none',
                    '&:hover': { bgcolor: '#f8fafc' },
                  }}
                >
                  اختر الباقة
                </Button>
              </Box>
            </MotionCard>

            {/* Card 3: Optional Add-ons */}
            {showAddons && (
              <MotionCard index={2} style={{ height: '100%' }}>
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '24px',
                  border: '1px solid #e8eef5',
                  bgcolor: '#ffffff',
                  p: 3.5,
                  boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                }}
              >
                <Typography sx={{ fontSize: '20px', fontWeight: 700, color: '#1e293b' }}>
                  إضافات اختيارية
                </Typography>
                <Typography sx={{ mt: 0.75, fontSize: '14px', color: '#64748b' }}>
                  تظهر بعد اختيار إعلان سوبر
                </Typography>

                <Stack spacing={1.75} sx={{ mt: 3 }}>
                  {OPTIONAL_ADDONS.map((addon) => (
                    <Stack
                      key={addon.title}
                      direction="row"
                      alignItems="center"
                      spacing={1.5}
                      sx={{
                        borderRadius: '16px',
                        border: '1px solid #f1f5f9',
                        bgcolor: '#f8fafc',
                        p: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                          borderRadius: '12px',
                          bgcolor: '#eff6ff',
                          color: '#2563eb',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon icon={addon.icon} width={20} height={20} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                          {addon.title}
                        </Typography>
                        <Typography sx={{ fontSize: '12px', color: '#64748b', mt: 0.25 }}>
                          {addon.subtitle}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Box>
              </MotionCard>
            )}
          </Box>

          <Typography sx={{ fontSize: '13px', color: '#64748b', textAlign: 'center' }}>
            * السيارات والعقارات: الإعلان العادي مدفوع من أول إعلان. في بقية الأقسام: أول إعلان عادي مجاني شهرياً، والإعلانات العادية الإضافية مدفوعة.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
