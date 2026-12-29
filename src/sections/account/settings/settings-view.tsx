'use client';

import React, { useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { Icon } from '@iconify/react';

const PRIVACY_ITEMS = [
  {
    key: 'showPhone',
    title: 'إظهار رقم الهاتف',
    subtitle: 'اسمح للمشترين برؤية رقمك في إعلاناتك',
  },
  {
    key: 'allowFollow',
    title: 'السماح بمتابعتك',
    subtitle: 'يمكن للآخرين متابعة إعلاناتك وحسابك',
  },
  {
    key: 'inAppCall',
    title: 'الاتصال داخل التطبيق',
    subtitle: 'تواصل دون إظهار رقم هاتفك',
  },
] as const;

const SECURITY_ITEMS = [
  {
    key: 'twoFactor',
    title: 'المصادقة الثنائية (2FA)',
    subtitle: 'طبقة حماية إضافية عند تسجيل الدخول',
  },
  {
    key: 'trustedDevices',
    title: 'الأجهزة الموثوقة',
    subtitle: 'إدارة الأجهزة التي سجلت منها الدخول',
  },
  {
    key: 'loginHistory',
    title: 'سجل الدخول',
    subtitle: 'راجع آخر عمليات تسجيل الدخول لحسابك',
  },
  {
    key: 'blockedUsers',
    title: 'المستخدمون المحظورون',
    subtitle: 'أدر قائمة من قمت بحظرهم',
  },
] as const;

export default function SettingsView() {
  const [fullName, setFullName] = useState('محمد حمدي');
  const [email, setEmail] = useState('name@email.com');
  const [phone, setPhone] = useState('5xxxxxxx');
  const [region, setRegion] = useState('');
  const [saved, setSaved] = useState(false);

  const [toggles, setToggles] = useState<Record<string, boolean>>({
    showPhone: true,
    allowFollow: true,
    inAppCall: true,
    twoFactor: true,
    trustedDevices: true,
    loginHistory: true,
    blockedUsers: true,
  });

  const handleToggle = (key: string) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Stack spacing={3}>
      {/* Page Header */}
      <Box>
        <Typography sx={{ fontSize: { xs: '26px', sm: '30px' }, fontWeight: 700, color: '#1e293b' }}>
          إعدادات الحساب
        </Typography>
        <Typography sx={{ mt: 0.5, fontSize: '14px', color: '#64748b' }}>
          أدر ملفك الشخصي والخصوصية والأمان
        </Typography>
      </Box>

      {/* Profile Card */}
      <Box
        sx={{
          borderRadius: '24px',
          border: '1px solid #e8eef5',
          bgcolor: '#ffffff',
          p: { xs: 3, sm: 4 },
        }}
      >
        <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', mb: 3 }}>
          الملف الشخصي
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
          sx={{ mb: 3.5 }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src="/imgs/avatar-ahmed.png"
                alt={fullName}
                sx={{ width: 64, height: 64 }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  bgcolor: '#2563eb',
                  color: '#ffffff',
                  border: '2px solid #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon icon="solar:check-read-linear" width={12} height={12} />
              </Box>
            </Box>
            <Box>
              <Typography sx={{ fontSize: '17px', fontWeight: 700, color: '#1e293b' }}>
                {fullName}
              </Typography>
              <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                عضو منذ 2026
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="outlined"
            sx={{
              borderRadius: '12px',
              borderColor: '#2563eb',
              color: '#2563eb',
              px: 2.5,
              fontSize: '14px',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': { bgcolor: '#eff6ff', borderColor: '#1d4ed8' },
            }}
          >
            تغيير الصورة
          </Button>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 2.5,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#334155', mb: 1 }}>
              الاسم الكامل
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#f8fafc' } }}
            />
          </Box>

          <Box>
            <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#334155', mb: 1 }}>
              البريد الإلكتروني
            </Typography>
            <TextField
              fullWidth
              size="small"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#f8fafc' } }}
            />
          </Box>

          <Box>
            <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#334155', mb: 1 }}>
              رقم الهاتف
            </Typography>
            <Stack
              direction="row"
              alignItems="center"
              sx={{
                borderRadius: '12px',
                border: '1px solid rgba(0, 0, 0, 0.23)',
                bgcolor: '#f8fafc',
                px: 1.5,
                height: 40,
              }}
            >
              <Typography sx={{ fontSize: '14px', fontWeight: 600, color: '#475569', pl: 1.5, borderLeft: '1px solid #e2e8f0' }}>
                +965
              </Typography>
              <Box
                component="input"
                value={phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                sx={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  bgcolor: 'transparent',
                  px: 1.5,
                  fontSize: '14px',
                  color: '#1e293b',
                }}
              />
            </Stack>
          </Box>

          <Box>
            <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#334155', mb: 1 }}>
              المنطقة
            </Typography>
            <Select
              fullWidth
              size="small"
              displayEmpty
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              sx={{ borderRadius: '12px', bgcolor: '#f8fafc' }}
            >
              <MenuItem value="" disabled>
                اختر المنطقة
              </MenuItem>
              <MenuItem value="kuwait-city">مدينة الكويت</MenuItem>
              <MenuItem value="hawalli">حولي</MenuItem>
              <MenuItem value="salmiya">السالمية</MenuItem>
              <MenuItem value="jahra">الجهراء</MenuItem>
            </Select>
          </Box>
        </Box>
      </Box>

      {/* Privacy Card */}
      <Box
        sx={{
          borderRadius: '24px',
          border: '1px solid #e8eef5',
          bgcolor: '#ffffff',
          p: { xs: 3, sm: 4 },
        }}
      >
        <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', mb: 2.5 }}>
          الخصوصية
        </Typography>

        <Stack spacing={1.5}>
          {PRIVACY_ITEMS.map((item) => (
            <Stack
              key={item.key}
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={2}
              sx={{
                borderRadius: '16px',
                border: '1px solid #f1f5f9',
                bgcolor: '#f8fafc',
                px: 2.5,
                py: 1.75,
              }}
            >
              <Box>
                <Typography sx={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>
                  {item.title}
                </Typography>
                <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                  {item.subtitle}
                </Typography>
              </Box>
              <Switch
                checked={!!toggles[item.key]}
                onChange={() => handleToggle(item.key)}
                color="primary"
              />
            </Stack>
          ))}
        </Stack>
      </Box>

      {/* Security Card */}
      <Box
        sx={{
          borderRadius: '24px',
          border: '1px solid #e8eef5',
          bgcolor: '#ffffff',
          p: { xs: 3, sm: 4 },
        }}
      >
        <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', mb: 2.5 }}>
          الأمان
        </Typography>

        <Stack spacing={1.5}>
          {SECURITY_ITEMS.map((item) => (
            <Stack
              key={item.key}
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={2}
              sx={{
                borderRadius: '16px',
                border: '1px solid #f1f5f9',
                bgcolor: '#f8fafc',
                px: 2.5,
                py: 1.75,
              }}
            >
              <Box>
                <Typography sx={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>
                  {item.title}
                </Typography>
                <Typography sx={{ fontSize: '13px', color: '#64748b' }}>
                  {item.subtitle}
                </Typography>
              </Box>
              <Switch
                checked={!!toggles[item.key]}
                onChange={() => handleToggle(item.key)}
                color="primary"
              />
            </Stack>
          ))}
        </Stack>
      </Box>

      {/* Data & Account Card */}
      <Box
        sx={{
          borderRadius: '24px',
          border: '1px solid #fecaca',
          bgcolor: '#fef2f2',
          p: { xs: 3, sm: 4 },
        }}
      >
        <Typography sx={{ fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
          البيانات والحساب
        </Typography>
        <Typography sx={{ mt: 0.75, fontSize: '14px', color: '#64748b' }}>
          يمكنك تنزيل نسخة من بياناتك، أو حذف حسابك نهائياً. حذف الحساب لا يمكن التراجع عنه.
        </Typography>

        <Stack direction="row" flexWrap="wrap" justifyContent="flex-end" gap={1.5} sx={{ mt: 2.5 }}>
          <Button
            variant="outlined"
            sx={{
              borderRadius: '12px',
              borderColor: '#2563eb',
              bgcolor: '#ffffff',
              color: '#2563eb',
              px: 2.5,
              fontSize: '14px',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': { bgcolor: '#eff6ff', borderColor: '#1d4ed8' },
            }}
          >
            تنزيل بياناتي
          </Button>
          <Button
            variant="contained"
            sx={{
              borderRadius: '12px',
              bgcolor: '#fee2e2',
              color: '#ef4444',
              px: 2.5,
              fontSize: '14px',
              fontWeight: 600,
              boxShadow: 'none',
              textTransform: 'none',
              '&:hover': { bgcolor: '#fecaca', boxShadow: 'none' },
            }}
          >
            حذف الحساب
          </Button>
        </Stack>
      </Box>

      {/* Bottom Actions */}
      <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={2} sx={{ pt: 1 }}>
        <Button
          variant="contained"
          onClick={handleSave}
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
          {saved ? 'تم الحفظ ✓' : 'حفظ التغييرات'}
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
          إلغاء
        </Button>
      </Stack>
    </Stack>
  );
}
