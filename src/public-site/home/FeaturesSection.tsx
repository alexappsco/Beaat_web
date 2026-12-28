'use client';

import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import SectionTitle from '../components/SectionTitle';
import { MotionCard } from '../components/MotionPrimitives';

const FEATURES = [
  {
    title: 'كتابة الإعلان بالذكاء الاصطناعي',
    description:
      'ارفع صور منتجك فقط، وسيقوم الذكاء الاصطناعي باقتراح العنوان، الوصف، والقسم الأنسب تلقائياً.',
    icon: 'solar:magic-stick-3-bold-duotone',
  },
  {
    title: 'محادثة فورية وآمنة',
    description:
      'تواصل مع المشترين والبائعين داخل التطبيق دون الحاجة لمشاركة رقمك الشخصي إلا وقت رغبتك.',
    icon: 'solar:chat-line-bold-duotone',
  },
  {
    title: 'بحث ذكي وفلاتر دقيقة',
    description:
      'اعثر على ما تبحث عنه بسرعة عبر فلاتر المدينة، السعر، الحالة، والتصنيف الفرعي.',
    icon: 'solar:filter-bold-duotone',
  },
  {
    title: 'توثيق الحسابات وشارة الثقة',
    description:
      'نظام توثيق موثوق يرفع من أمان التعاملات ويزيد ثقة المشترين في إعلاناتك.',
    icon: 'solar:shield-check-bold-duotone',
  },
  {
    title: 'إحصائيات وتقارير لحظية',
    description:
      'راقب عدد المشاهدات، النقرات، والرسائل لكل إعلان من لوحة تحكم واضحة وسهلة.',
    icon: 'solar:chart-square-bold-duotone',
  },
  {
    title: 'إعلانات فيديو تفاعلية',
    description:
      'اعرض تفاصيل سيارتك أو عقارك عبر مقاطع فيديو قصيرة تجذب المشترين الجادين.',
    icon: 'solar:videocamera-record-bold-duotone',
  },
];

export default function FeaturesSection() {
  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#ffffff', py: 8 }}>
      <Container maxWidth="lg">
        <Stack spacing={5}>
          <SectionTitle
            title="كل ما تحتاجه للبيع والشراء"
            subtitle="أدوات ذكية مصممة لتجعل تجربة البيع أسرع وأكثر أماناً"
            actionLabel="استكشف جميع المميزات"
            actionHref="/features"
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {FEATURES.map((feat, idx) => (
              <MotionCard key={feat.title} index={idx} style={{ height: '100%' }}>
                <Box
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    borderRadius: '24px',
                    border: '1px solid #e8eef5',
                    bgcolor: '#f8fafc',
                    p: 3.5,
                    transition: 'border-color 0.2s, background-color 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      borderColor: '#bfdbfe',
                      bgcolor: '#ffffff',
                      boxShadow: '0px 4px 12px rgba(15, 23, 41, 0.05)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '14px',
                      bgcolor: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon icon={feat.icon} width={26} height={26} />
                  </Box>
                  <Typography sx={{ fontSize: '19px', fontWeight: 700, color: '#1e293b' }}>
                    {feat.title}
                  </Typography>
                  <Typography sx={{ fontSize: '15px', lineHeight: '25px', color: '#64748b' }}>
                    {feat.description}
                  </Typography>
                </Box>
              </MotionCard>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
