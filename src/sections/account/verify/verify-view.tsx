'use client';

import React, { useRef, useState } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

export default function VerifyView() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file.name);
      setSubmitted(false);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <Stack spacing={2.5}>
      {/* Page Header */}
      <Box>
        <Typography sx={{ fontSize: { xs: '26px', sm: '30px' }, fontWeight: 700, color: '#1e293b' }}>
          توثيق الحساب
        </Typography>
        <Typography sx={{ mt: 0.5, fontSize: '14px', color: '#64748b' }}>
          احصل على شارة «موثّق» وزد ثقة المشترين بإعلاناتك
        </Typography>
      </Box>

      {/* Progress Card */}
      <Box
        sx={{
          borderRadius: '22px',
          border: '1px solid #e8eef5',
          bgcolor: '#ffffff',
          p: { xs: 2.5, sm: 3.5 },
        }}
      >
        <Stack spacing={2}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  flexShrink: 0,
                  borderRadius: '14px',
                  bgcolor: '#2563eb',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon icon="solar:shield-check-bold" width={24} height={24} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
                  اكتمل توثيق خطوتين من ثلاث
                </Typography>
                <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                  أكمل الخطوة الأخيرة لتحصل على شارة «موثّق» في ملفك وإعلاناتك.
                </Typography>
              </Box>
            </Stack>

            <Box
              sx={{
                borderRadius: '999px',
                bgcolor: '#fef3c7',
                px: 1.75,
                py: 0.5,
                fontSize: '12px',
                fontWeight: 600,
                color: '#b45309',
                whiteSpace: 'nowrap',
              }}
            >
              قيد الإكمال
            </Box>
          </Stack>

          <Box
            sx={{
              height: 8,
              width: '100%',
              overflow: 'hidden',
              borderRadius: '999px',
              bgcolor: '#e2e8f0',
            }}
          >
            <Box
              sx={{
                height: '100%',
                width: submitted ? '100%' : '66%',
                borderRadius: '999px',
                bgcolor: '#2563eb',
                transition: 'width 0.3s ease',
              }}
            />
          </Box>
        </Stack>
      </Box>

      {/* Step 1: Phone */}
      <Box
        sx={{
          borderRadius: '22px',
          border: '1px solid #e8eef5',
          bgcolor: '#ffffff',
          p: { xs: 2.5, sm: 3 },
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box
              sx={{
                width: 44,
                height: 44,
                flexShrink: 0,
                borderRadius: '12px',
                bgcolor: '#eff6ff',
                color: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon icon="solar:smartphone-linear" width={22} height={22} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
                1 · رقم الهاتف
              </Typography>
              <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                تم التحقق من رقمك عبر رمز نصي
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              borderRadius: '999px',
              bgcolor: '#ecfdf5',
              px: 1.75,
              py: 0.5,
              fontSize: '12px',
              fontWeight: 600,
              color: '#10b981',
              whiteSpace: 'nowrap',
            }}
          >
            تم التحقق
          </Box>
        </Stack>
      </Box>

      {/* Step 2: Email */}
      <Box
        sx={{
          borderRadius: '22px',
          border: '1px solid #e8eef5',
          bgcolor: '#ffffff',
          p: { xs: 2.5, sm: 3 },
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box
              sx={{
                width: 44,
                height: 44,
                flexShrink: 0,
                borderRadius: '12px',
                bgcolor: '#eff6ff',
                color: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon icon="solar:letter-linear" width={22} height={22} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
                2 · البريد الإلكتروني
              </Typography>
              <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                تم تأكيد بريدك من خلال رابط التفعيل
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              borderRadius: '999px',
              bgcolor: '#ecfdf5',
              px: 1.75,
              py: 0.5,
              fontSize: '12px',
              fontWeight: 600,
              color: '#10b981',
              whiteSpace: 'nowrap',
            }}
          >
            تم التحقق
          </Box>
        </Stack>
      </Box>

      {/* Step 3: ID Verification */}
      <Box
        sx={{
          borderRadius: '22px',
          border: '1px solid #e8eef5',
          bgcolor: '#ffffff',
          p: { xs: 2.5, sm: 3.5 },
        }}
      >
        <Stack spacing={2.5}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  flexShrink: 0,
                  borderRadius: '12px',
                  bgcolor: '#eff6ff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon icon="solar:user-id-linear" width={22} height={22} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
                  3 · إثبات الهوية
                </Typography>
                <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                  ارفع صورة واضحة لهويتك الشخصية. تتم المراجعة خلال 24 إلى 48 ساعة.
                </Typography>
              </Box>
            </Stack>

            <Box
              sx={{
                borderRadius: '999px',
                bgcolor: submitted ? '#ecfdf5' : '#fef3c7',
                px: 1.75,
                py: 0.5,
                fontSize: '12px',
                fontWeight: 600,
                color: submitted ? '#10b981' : '#b45309',
                whiteSpace: 'nowrap',
              }}
            >
              {submitted ? 'قيد المراجعة' : 'مطلوب'}
            </Box>
          </Stack>

          {/* Dropzone */}
          <Box
            onClick={() => fileInputRef.current?.click()}
            sx={{
              borderRadius: '18px',
              border: '1.5px dashed #93c5fd',
              bgcolor: '#f8fafc',
              py: 5,
              px: 3,
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'background-color 0.2s, border-color 0.2s',
              '&:hover': { bgcolor: '#eff6ff', borderColor: '#2563eb' },
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
            <Stack spacing={1.25} alignItems="center">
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
                <Icon icon="solar:upload-linear" width={24} height={24} />
              </Box>
              <Typography sx={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>
                {selectedFile ? `تم اختيار الملف: ${selectedFile}` : 'اسحب الصور هنا أو اضغط للاختيار'}
              </Typography>
              <Typography sx={{ fontSize: '12px', color: '#64748b' }}>
                حتى 13 صورة · فيديو واحد بحد أقصى 90 ثانية · يُفضّل صور عالية الجودة
              </Typography>
            </Stack>
          </Box>

          {/* Actions */}
          <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={2}>
            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{
                height: 44,
                borderRadius: '12px',
                bgcolor: '#2563eb',
                px: 3.5,
                fontSize: '14px',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': { bgcolor: '#1d4ed8' },
              }}
            >
              {submitted ? 'تم الإرسال للمراجعة ✓' : 'إرسال للمراجعة'}
            </Button>
            <Button
              variant="text"
              sx={{
                height: 44,
                borderRadius: '12px',
                color: '#475569',
                px: 2.5,
                fontSize: '14px',
                fontWeight: 600,
                textTransform: 'none',
              }}
            >
              حفظ لاحقاً
            </Button>
          </Stack>
        </Stack>
      </Box>

      {/* Benefits Banner */}
      <Box
        sx={{
          borderRadius: '22px',
          border: '1px solid #dbeafe',
          bgcolor: '#eff6ff',
          p: { xs: 2.5, sm: 3 },
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Box
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: '12px',
              bgcolor: '#2563eb',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon icon="solar:verified-check-bold" width={22} height={22} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>
              ما الذي تحصل عليه؟
            </Typography>
            <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
              شارة موثّق بجانب اسمك، وأولوية في نتائج البحث، وثقة أعلى من المشترين.
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
}
