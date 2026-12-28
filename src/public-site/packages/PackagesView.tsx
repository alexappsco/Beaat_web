'use client';

import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import PublicFooter from '../components/PublicFooter';
import PackagesSection from '../components/PackagesSection';
import FaqSection, { FaqItemData } from '../components/FaqSection';
import SectionTitle from '../components/SectionTitle';
import { MotionCard, MotionTypewriter } from '../components/MotionPrimitives';

const COMPARE_ROWS = [
  { feature: 'مدة الظهور', normal: '30 يوماً', superAd: '30 يوماً' },
  { feature: 'الظهور في الصفحة الرئيسية', normal: '—', superAd: '✓' },
  { feature: 'رفع الإعلان يومياً لأعلى القسم', normal: '—', superAd: '✓' },
  { feature: 'مضاعفة المشاهدات', normal: 'طبيعي', superAd: 'حتى 10 أضعاف' },
  { feature: 'عدد الصور والفيديو', normal: '13 صورة + فيديو 90 ث', superAd: '13 صورة + فيديو 90 ث' },
  { feature: 'إشعار الباحثين المطابقين', normal: '—', superAd: 'اختياري (مجاني)' },
  { feature: 'الاتصال داخل التطبيق', normal: '—', superAd: 'اختياري (مجاني)' },
  { feature: 'إحصائيات المشاهدات والتفاعل', normal: '✓', superAd: '✓ متقدمة' },
];

const PAYMENT_METHODS = [
  { title: 'كي نت (KNET)', subtitle: 'دفع فوري وآمن', icon: 'solar:card-bold-duotone' },
  { title: 'فيزا وماستركارد', subtitle: 'بطاقات الائتمان', icon: 'solar:card-2-bold-duotone' },
  { title: 'Apple Pay', subtitle: 'دفع سريع بلمسة', icon: 'ic:baseline-apple' },
  { title: 'محفظة بيعات', subtitle: 'استخدم رصيدك مباشرة', icon: 'solar:wallet-bold-duotone' },
  { title: 'نقاط المكافآت', subtitle: 'استبدل نقاطك بإعلانات', icon: 'solar:star-bold-duotone' },
  { title: 'أكواد الخصم', subtitle: 'خصومات فورية عند الدفع', icon: 'solar:ticket-sale-bold-duotone' },
];

const PACKAGES_FAQ: FaqItemData[] = [
  {
    question: 'هل الإعلان الأول مجاني فعلاً؟',
    answer:
      'نعم، في جميع الأقسام (عدا السيارات والعقارات) تحصل على إعلان عادي مجاني كل شهر لمدة 30 يوماً.',
  },
  {
    question: 'هل يمكنني ترقية إعلاني العادي إلى سوبر لاحقاً؟',
    answer:
      'بالتأكيد! يمكنك ترقية أي إعلان من لوحة التحكم بضغطة واحدة ودفع الفرق أو استخدام نقاطك.',
  },
  {
    question: 'ماذا يحدث بعد انتهاء مدة الـ 30 يوماً؟',
    answer:
      'يتم أرشفة الإعلان تلقائياً ويمكنك تجديده أو إعادة نشره في أي وقت من حسابك.',
  },
  {
    question: 'هل أسترد المبلغ إذا بعت المنتج قبل انتهاء المدة؟',
    answer:
      'رسوم الترقية تُحتسب لتفعيل الظهور المميز فور النشر، ويمكنك إغلاق الإعلان في أي وقت عند إتمام البيع.',
  },
];

export default function PackagesView() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: '#ffffff' }}>
      <Box component="main" sx={{ flex: 1 }}>
        {/* Hero */}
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
                  fontSize: { xs: '32px', sm: '46px' },
                  fontWeight: 700,
                  lineHeight: { xs: '44px', sm: '62px' },
                  color: '#1e293b',
                  minHeight: { xs: 44, sm: 62 },
                }}
              >
                <MotionTypewriter lines={[{ text: 'باقات إعلانات بسيطة وواضحة' }]} />
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: '16px', sm: '18px' },
                  lineHeight: '30px',
                  color: '#64748b',
                  maxWidth: 640,
                }}
              >
                اختر الباقة المناسبة لإعلانك، وابدأ مجاناً أو ضاعف وصولك مع إعلانات السوبر.
              </Typography>
            </Stack>
          </Container>
        </Box>

        {/* Plans */}
        <PackagesSection showActionLink={false} showAddons={false} showTitle={false} />

        {/* Compare Table */}
        <Box component="section" sx={{ width: '100%', bgcolor: '#ffffff', py: 8 }}>
          <Container maxWidth="lg">
            <Stack spacing={4}>
              <SectionTitle
                title="قارن بين الباقات"
                subtitle="نظرة سريعة على الفروقات بين الإعلان العادي وإعلان السوبر"
              />

              <MotionCard hoverLift={false}>
                <Box
                  sx={{
                    overflowX: 'auto',
                    borderRadius: '24px',
                    border: '1px solid #e8eef5',
                    bgcolor: '#ffffff',
                    boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.04)',
                  }}
                >
                  <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
                    <Box component="thead" sx={{ bgcolor: '#f8fafc' }}>
                      <Box component="tr">
                        <Box
                          component="th"
                          sx={{ p: 2.5, textAlign: 'right', fontSize: '15px', fontWeight: 700, color: '#1e293b' }}
                        >
                          الميزة
                        </Box>
                        <Box
                          component="th"
                          sx={{ p: 2.5, textAlign: 'center', fontSize: '15px', fontWeight: 700, color: '#1e293b' }}
                        >
                          إعلان عادي
                        </Box>
                        <Box
                          component="th"
                          sx={{ p: 2.5, textAlign: 'center', fontSize: '15px', fontWeight: 700, color: '#2563eb' }}
                        >
                          إعلان سوبر
                        </Box>
                      </Box>
                    </Box>
                    <Box component="tbody">
                      {COMPARE_ROWS.map((row) => (
                        <Box
                          component="tr"
                          key={row.feature}
                          sx={{ borderTop: '1px solid #f1f5f9' }}
                        >
                          <Box
                            component="td"
                            sx={{ p: 2.25, fontSize: '14px', fontWeight: 600, color: '#334155' }}
                          >
                            {row.feature}
                          </Box>
                          <Box
                            component="td"
                            sx={{ p: 2.25, textAlign: 'center', fontSize: '14px', color: '#64748b' }}
                          >
                            {row.normal}
                          </Box>
                          <Box
                            component="td"
                            sx={{ p: 2.25, textAlign: 'center', fontSize: '14px', fontWeight: 600, color: '#2563eb' }}
                          >
                            {row.superAd}
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </MotionCard>
            </Stack>
          </Container>
        </Box>

        {/* Payment Methods */}
        <Box component="section" sx={{ width: '100%', bgcolor: '#f8fafc', py: 8 }}>
          <Container maxWidth="lg">
            <Stack spacing={4}>
              <SectionTitle
                title="ادفع بالطريقة التي تناسبك"
                subtitle="خيارات دفع متعددة وآمنة بالكامل"
              />

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                  gap: 2.5,
                }}
              >
                {PAYMENT_METHODS.map((pm, idx) => (
                  <MotionCard key={pm.title} index={idx} style={{ height: '100%' }}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={2}
                      sx={{
                        height: '100%',
                        borderRadius: '20px',
                        border: '1px solid #e8eef5',
                        bgcolor: '#ffffff',
                        p: 2.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          flexShrink: 0,
                          borderRadius: '14px',
                          bgcolor: '#eff6ff',
                          color: '#2563eb',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon icon={pm.icon} width={24} height={24} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
                          {pm.title}
                        </Typography>
                        <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                          {pm.subtitle}
                        </Typography>
                      </Box>
                    </Stack>
                  </MotionCard>
                ))}
              </Box>
            </Stack>
          </Container>
        </Box>

        {/* FAQ */}
        <FaqSection
          title="أسئلة عن الباقات"
          subtitle="كل ما تحتاج معرفته حول الأسعار والترقية"
          items={PACKAGES_FAQ}
        />
      </Box>
      <PublicFooter />
    </Box>
  );
}
