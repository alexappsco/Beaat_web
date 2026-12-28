'use client';

import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import SectionTitle from '../components/SectionTitle';
import { MotionCard } from '../components/MotionPrimitives';

const STEPS = [
  {
    number: '01',
    title: 'أنشئ حسابك',
    description:
      'سجّل برقم هاتفك أو عبر Google وApple في أقل من دقيقة، ثم وثّق حسابك لتحصل على شارة الثقة.',
    icon: 'solar:user-bold',
  },
  {
    number: '02',
    title: 'انشر إعلانك',
    description:
      'ارفع الصور ودع الذكاء الاصطناعي يكتب العنوان والوصف، ثم اختر نوع الإعلان وانشر.',
    icon: 'solar:stars-bold',
  },
  {
    number: '03',
    title: 'تواصل وبِع',
    description:
      'استقبل الرسائل والمكالمات داخل التطبيق، وتابع المشاهدات والتفاعل من لوحة التحكم.',
    icon: 'solar:chat-round-dots-bold',
  },
];

export default function HowItWorksSection() {
  return (
    <Box component="section" sx={{ width: '100%', bgcolor: '#f8fafc', py: 7 }}>
      <Container maxWidth="lg">
        <Stack spacing={4}>
          <SectionTitle
            title="ابدأ في ثلاث خطوات"
            subtitle="من إنشاء الحساب إلى أول رسالة من مشترٍ"
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {STEPS.map((step, idx) => (
              <MotionCard key={step.number} index={idx} staggerStep={0.25} style={{ height: '100%' }}>
                <Box
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.75,
                    borderRadius: '24px',
                    border: '1px solid #e8eef5',
                    bgcolor: '#ffffff',
                    p: 3.5,
                    boxShadow: '0px 4px 8px rgba(15, 23, 41, 0.06)',
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: '16px',
                        bgcolor: '#eff6ff',
                        color: '#2563eb',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon icon={step.icon} width={28} height={28} />
                    </Box>
                    <Typography
                      sx={{ fontSize: '44px', fontWeight: 700, lineHeight: '52px', color: '#dbe7ff' }}
                    >
                      {step.number}
                    </Typography>
                  </Stack>

                  <Typography sx={{ fontSize: '22px', fontWeight: 600, lineHeight: '32px', color: '#1e293b' }}>
                    {step.title}
                  </Typography>

                  <Typography sx={{ fontSize: '15px', lineHeight: '26px', color: '#64748b' }}>
                    {step.description}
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
