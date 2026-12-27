'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Container,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Icon } from '@iconify/react';
import PublicFooter from '../components/PublicFooter';
import { colors } from 'src/theme/tokens';

type CategoryId = 'cars' | 'real-estate' | 'electronics' | 'jobs' | 'fashion' | 'services' | 'hobbies';

const CATEGORY_LABELS: Record<CategoryId | 'all', string> = {
  all: 'جميع الأقسام',
  cars: 'السيارات',
  'real-estate': 'العقارات',
  electronics: 'الإلكترونيات',
  jobs: 'الوظائف',
  fashion: 'الموضة',
  services: 'الخدمات',
  hobbies: 'الهوايات',
};

const CATEGORY_TITLES: Record<string, string> = {
  all: 'جميع الإعلانات',
  cars: 'سيارات للبيع',
  'real-estate': 'عقارات للبيع والإيجار',
  electronics: 'إلكترونيات',
  jobs: 'وظائف',
  fashion: 'موضة وأزياء',
  services: 'خدمات',
  hobbies: 'هوايات',
};

const SORT_OPTIONS = [
  { id: 'newest', label: 'الأحدث' },
  { id: 'price_asc', label: 'الأقل سعراً' },
  { id: 'price_desc', label: 'الأعلى سعراً' },
] as const;

type SortId = (typeof SORT_OPTIONS)[number]['id'];

type Listing = {
  id: string;
  title: string;
  price: number;
  priceLabel: string;
  location: string;
  time: string;
  image: string;
  category: string;
  condition: string;
  brand: string;
  featured?: boolean;
};

const CAR_LISTINGS: Listing[] = [
  {
    id: 'car-1',
    title: 'تويوتا لاند كروزر GXR 2023 فل كامل',
    price: 18750,
    priceLabel: '18,750 د.ك',
    location: 'حولي',
    time: 'منذ ساعتين',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
    category: 'سيارات',
    condition: 'مستعمل',
    brand: 'تويوتا',
    featured: true,
  },
  {
    id: 'car-2',
    title: 'مرسيدس G-Class 2022 بحالة ممتازة 18 ألف كم',
    price: 64000,
    priceLabel: '64,000 د.ك',
    location: 'العاصمة',
    time: 'منذ 5 ساعات',
    image: '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
    category: 'سيارات',
    condition: 'مستعمل',
    brand: 'مرسيدس',
  },
  {
    id: 'car-3',
    title: 'نيسان باترول 2022 بلاتينيوم وكالة',
    price: 21500,
    priceLabel: '21,500 د.ك',
    location: 'السالمية',
    time: 'منذ يوم',
    image: '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
    category: 'سيارات',
    condition: 'مستعمل',
    brand: 'نيسان',
  },
  {
    id: 'car-4',
    title: 'لكزس LX 600 2024 جديد صفر كيلومتر',
    price: 52000,
    priceLabel: '52,000 د.ك',
    location: 'الشويخ',
    time: 'منذ يومين',
    image: '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
    category: 'سيارات',
    condition: 'جديد',
    brand: 'لكزس',
    featured: true,
  },
  {
    id: 'car-5',
    title: 'تويوتا كامري 2021 SE نظيفة جداً',
    price: 6900,
    priceLabel: '6,900 د.ك',
    location: 'الفروانية',
    time: 'منذ 3 أيام',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
    category: 'سيارات',
    condition: 'مستعمل',
    brand: 'تويوتا',
  },
];

const BRAND_OPTIONS = ['تويوتا', 'نيسان', 'مرسيدس', 'لكزس'];

const CONDITION_OPTIONS = [
  { id: 'new', label: 'جديد' },
  { id: 'used', label: 'مستعمل' },
];

export default function BrowseResultsView() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const categoryKey = (categoryParam in CATEGORY_LABELS ? categoryParam : 'all') as
    | CategoryId
    | 'all';

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryKey === 'all' ? 'all' : categoryKey);
  const [location, setLocation] = useState('الكويت');
  const [sort, setSort] = useState<SortId>('newest');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>(['جديد', 'مستعمل']);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [region, setRegion] = useState('الكل');
  const [page, setPage] = useState(1);

  const title = CATEGORY_TITLES[selectedCategory] || 'نتائج التصفح';

  const listings = useMemo(() => {
    let items = [...CAR_LISTINGS];

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      items = items.filter((item) => item.title.toLowerCase().includes(q));
    }
    if (selectedBrands.length > 0) {
      items = items.filter((item) => selectedBrands.includes(item.brand));
    }
    if (selectedConditions.length > 0) {
      items = items.filter((item) => selectedConditions.includes(item.condition));
    }
    if (minPrice) {
      const min = Number(minPrice);
      if (!Number.isNaN(min)) items = items.filter((item) => item.price >= min);
    }
    if (maxPrice) {
      const max = Number(maxPrice);
      if (!Number.isNaN(max)) items = items.filter((item) => item.price <= max);
    }
    if (region !== 'الكل') {
      items = items.filter((item) => item.location === region);
    }

    if (sort === 'price_asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') items.sort((a, b) => b.price - a.price);

    return items;
  }, [query, selectedBrands, selectedConditions, minPrice, maxPrice, region, sort]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleCondition = (label: string) => {
    setSelectedConditions((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column', bgcolor: colors.background }}>
      <Box component="main" sx={{ flex: 1, py: { xs: 3, md: 4 } }}>
        <Container maxWidth="lg">
          <Stack spacing={3}>
            {/* Breadcrumb */}
            <Stack direction="row" spacing={1} alignItems="center" sx={{ color: colors.muted, fontSize: 13 }}>
              <Link href="/" style={{ color: colors.muted }}>
                الرئيسية
              </Link>
              <Typography sx={{ fontSize: 13, color: '#94a3b8' }}>/</Typography>
              <Link href="/ads" style={{ color: colors.muted }}>
                الإعلانات
              </Link>
              <Typography sx={{ fontSize: 13, color: '#94a3b8' }}>/</Typography>
              <Typography sx={{ fontSize: 13, color: colors.ink, fontWeight: 600 }}>
                {CATEGORY_LABELS[categoryKey] || 'السيارات'}
              </Typography>
            </Stack>

            {/* Search bar */}
            <Box
              sx={{
                bgcolor: '#ffffff',
                border: `1px solid ${colors.line}`,
                borderRadius: '20px',
                p: { xs: 2, md: 2.5 },
                boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
              }}
            >
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={1.5}
                alignItems={{ xs: 'stretch', md: 'center' }}
              >
                <TextField
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث عن سيارة، ماركة أو موديل..."
                  fullWidth
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Icon icon="solar:magnifer-linear" width={20} height={20} color={colors.muted} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: '#f8fafc',
                      borderRadius: '14px',
                      height: 48,
                    },
                  }}
                />

                <Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  size="small"
                  sx={{
                    minWidth: { md: 180 },
                    height: 48,
                    borderRadius: '14px',
                    bgcolor: '#f8fafc',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.line },
                  }}
                >
                  <MenuItem value="all">جميع الأقسام</MenuItem>
                  <MenuItem value="cars">السيارات</MenuItem>
                  <MenuItem value="real-estate">العقارات</MenuItem>
                  <MenuItem value="electronics">الإلكترونيات</MenuItem>
                </Select>

                <Select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  size="small"
                  sx={{
                    minWidth: { md: 150 },
                    height: 48,
                    borderRadius: '14px',
                    bgcolor: '#f8fafc',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.line },
                  }}
                  startAdornment={
                    <InputAdornment position="start" sx={{ mr: 0.5 }}>
                      <Icon icon="solar:map-point-linear" width={18} height={18} color={colors.muted} />
                    </InputAdornment>
                  }
                >
                  <MenuItem value="الكويت">الكويت</MenuItem>
                  <MenuItem value="حولي">حولي</MenuItem>
                  <MenuItem value="العاصمة">العاصمة</MenuItem>
                  <MenuItem value="السالمية">السالمية</MenuItem>
                </Select>

                <Button
                  variant="contained"
                  sx={{
                    height: 48,
                    minWidth: { md: 120 },
                    borderRadius: '14px',
                    fontSize: 15,
                    fontWeight: 700,
                    px: 3,
                  }}
                >
                  بحث
                </Button>
              </Stack>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 320px' },
                gap: 3,
                alignItems: 'start',
              }}
            >
              {/* Main results */}
              <Stack spacing={2.5}>
                {/* Results header */}
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={2}
                >
                  <Box>
                    <Typography sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800, color: colors.ink, lineHeight: 1.3 }}>
                      {title}
                    </Typography>
                    <Typography sx={{ mt: 0.5, fontSize: 14, color: colors.muted }}>
                      {listings.length} إعلان · مرتب حسب: {SORT_OPTIONS.find((o) => o.id === sort)?.label}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                    <Typography sx={{ fontSize: 13, color: colors.muted, fontWeight: 600, ml: 0.5 }}>
                      الترتيب:
                    </Typography>
                    {SORT_OPTIONS.map((option) => {
                      const active = sort === option.id;
                      return (
                        <Chip
                          key={option.id}
                          label={option.label}
                          onClick={() => setSort(option.id)}
                          sx={{
                            height: 36,
                            borderRadius: '999px',
                            fontSize: 13,
                            fontWeight: 600,
                            bgcolor: active ? colors.primary : '#ffffff',
                            color: active ? '#ffffff' : colors.ink,
                            border: `1px solid ${active ? colors.primary : colors.line}`,
                            '&:hover': {
                              bgcolor: active ? '#1d4ed8' : '#f8fafc',
                            },
                          }}
                        />
                      );
                    })}
                  </Stack>
                </Stack>

                {/* Listing cards */}
                <Stack spacing={2}>
                  {listings.map((ad) => {
                    const isFav = !!favorites[ad.id];
                    return (
                      <Box
                        key={ad.id}
                        component={Link}
                        href={`/ads/${ad.id}`}
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: { xs: '1fr', sm: '220px minmax(0, 1fr) auto' },
                          gap: { xs: 0, sm: 2.5 },
                          bgcolor: '#ffffff',
                          border: `1px solid ${colors.line}`,
                          borderRadius: '20px',
                          overflow: 'hidden',
                          boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
                          transition: 'transform 0.2s, box-shadow 0.2s',
                          textDecoration: 'none',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.08)',
                          },
                        }}
                      >
                        {/* Image */}
                        <Box
                          sx={{
                            position: 'relative',
                            minHeight: { xs: 200, sm: 170 },
                            backgroundImage: `url(${ad.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                          }}
                        >
                          {ad.featured && (
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 12,
                                right: 12,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 0.5,
                                borderRadius: '999px',
                                bgcolor: '#fef3c7',
                                px: 1.25,
                                py: 0.5,
                                fontSize: 11,
                                fontWeight: 700,
                                color: '#b45309',
                              }}
                            >
                              <Icon icon="solar:crown-bold" width={13} height={13} />
                              <span>مميز</span>
                            </Box>
                          )}
                        </Box>

                        {/* Middle */}
                        <Stack spacing={1.25} sx={{ p: { xs: 2, sm: 2.25 }, py: { sm: 2.5 }, minWidth: 0 }}>
                          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                            <Box
                              sx={{
                                px: 1.25,
                                py: 0.5,
                                borderRadius: '999px',
                                bgcolor: colors.tint,
                                color: colors.primary,
                                fontSize: 11,
                                fontWeight: 700,
                              }}
                            >
                              {ad.category}
                            </Box>
                            <Box
                              sx={{
                                px: 1.25,
                                py: 0.5,
                                borderRadius: '999px',
                                bgcolor: '#f1f5f9',
                                color: '#475569',
                                fontSize: 11,
                                fontWeight: 700,
                              }}
                            >
                              {ad.condition}
                            </Box>
                          </Stack>

                          <Typography
                            sx={{
                              fontSize: { xs: 17, md: 19 },
                              fontWeight: 700,
                              color: colors.ink,
                              lineHeight: 1.5,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {ad.title}
                          </Typography>

                          <Stack direction="row" spacing={2} alignItems="center" sx={{ color: colors.muted, fontSize: 13 }}>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Icon icon="solar:map-point-linear" width={15} height={15} />
                              <span>{ad.location}</span>
                            </Stack>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Icon icon="solar:clock-circle-linear" width={15} height={15} />
                              <span>{ad.time}</span>
                            </Stack>
                          </Stack>

                          <Typography sx={{ fontSize: 13, color: '#94a3b8' }}>
                            {ad.brand} · ناقل أوتوماتيك · ضمان متاح
                          </Typography>
                        </Stack>

                        {/* Price / actions */}
                        <Stack
                          alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
                          justifyContent="space-between"
                          sx={{ p: { xs: 2, sm: 2.25 }, pt: { xs: 0, sm: 2.25 }, minWidth: { sm: 150 } }}
                        >
                          <IconButton
                            onClick={(e) => toggleFavorite(e, ad.id)}
                            aria-label="حفظ في المفضلة"
                            sx={{
                              alignSelf: { xs: 'flex-end', sm: 'flex-end' },
                              width: 38,
                              height: 38,
                              border: `1px solid ${colors.line}`,
                              bgcolor: '#ffffff',
                              color: isFav ? '#ef4444' : '#64748b',
                              mb: { sm: 'auto' },
                              '&:hover': { bgcolor: '#f8fafc' },
                            }}
                          >
                            <Icon icon={isFav ? 'solar:heart-bold' : 'solar:heart-linear'} width={20} height={20} />
                          </IconButton>

                          <Box sx={{ textAlign: { xs: 'right', sm: 'left' } }}>
                            <Typography sx={{ fontSize: 22, fontWeight: 800, color: colors.primary, lineHeight: 1.2 }}>
                              {ad.priceLabel}
                            </Typography>
                            <Typography sx={{ mt: 0.5, fontSize: 12, color: colors.muted }}>
                              قابل للتفاوض
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>

                {/* Pagination */}
                <Stack direction="row" spacing={1} justifyContent="center" alignItems="center" sx={{ pt: 2 }}>
                  {[1, 2, 3].map((p) => {
                    const active = p === page;
                    return (
                      <Button
                        key={p}
                        onClick={() => setPage(p)}
                        sx={{
                          minWidth: 42,
                          height: 42,
                          borderRadius: '12px',
                          fontSize: 14,
                          fontWeight: 700,
                          bgcolor: active ? colors.primary : '#ffffff',
                          color: active ? '#ffffff' : colors.ink,
                          border: `1px solid ${active ? colors.primary : colors.line}`,
                          '&:hover': { bgcolor: active ? '#1d4ed8' : '#f8fafc' },
                        }}
                      >
                        {p}
                      </Button>
                    );
                  })}
                  <IconButton
                    aria-label="الصفحة التالية"
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '12px',
                      border: `1px solid ${colors.line}`,
                      bgcolor: '#ffffff',
                      color: colors.ink,
                    }}
                  >
                    <Icon icon="solar:alt-arrow-left-linear" width={18} height={18} />
                  </IconButton>
                </Stack>
              </Stack>

              {/* Filters sidebar */}
              <Box
                sx={{
                  bgcolor: '#ffffff',
                  border: `1px solid ${colors.line}`,
                  borderRadius: '20px',
                  p: 2.5,
                  position: { lg: 'sticky' },
                  top: { lg: 96 },
                }}
              >
                <Stack spacing={2.5}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: 18, fontWeight: 800, color: colors.ink }}>
                      الفلاتر
                    </Typography>
                    <Button
                      size="small"
                      onClick={() => {
                        setSelectedBrands([]);
                        setSelectedConditions(['جديد', 'مستعمل']);
                        setMinPrice('');
                        setMaxPrice('');
                        setRegion('الكل');
                      }}
                      sx={{ color: colors.primary, fontWeight: 600, minWidth: 'auto', px: 0 }}
                    >
                      مسح الكل
                    </Button>
                  </Stack>

                  <Divider sx={{ borderColor: '#eef2f7' }} />

                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 700, color: colors.ink, mb: 1 }}>
                      الحالة
                    </Typography>
                    <Stack spacing={0.25}>
                      {CONDITION_OPTIONS.map((option) => (
                        <FormControlLabel
                          key={option.id}
                          control={
                            <Checkbox
                              checked={selectedConditions.includes(option.label)}
                              onChange={() => toggleCondition(option.label)}
                              size="small"
                              sx={{ color: '#cbd5e1', '&.Mui-checked': { color: colors.primary } }}
                            />
                          }
                          label={<Typography sx={{ fontSize: 14, color: colors.ink }}>{option.label}</Typography>}
                        />
                      ))}
                    </Stack>
                  </Box>

                  <Divider sx={{ borderColor: '#eef2f7' }} />

                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 700, color: colors.ink, mb: 1.25 }}>
                      الماركة
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      {BRAND_OPTIONS.map((brand) => {
                        const active = selectedBrands.includes(brand);
                        return (
                          <Chip
                            key={brand}
                            label={brand}
                            onClick={() => toggleBrand(brand)}
                            sx={{
                              height: 34,
                              borderRadius: '999px',
                              fontSize: 13,
                              fontWeight: 600,
                              bgcolor: active ? colors.tint : '#ffffff',
                              color: active ? colors.primary : colors.ink,
                              border: `1px solid ${active ? '#bfdbfe' : colors.line}`,
                              '&:hover': { bgcolor: active ? '#dbeafe' : '#f8fafc' },
                            }}
                          />
                        );
                      })}
                    </Stack>
                  </Box>

                  <Divider sx={{ borderColor: '#eef2f7' }} />

                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 700, color: colors.ink, mb: 1.25 }}>
                      نطاق السعر
                    </Typography>
                    <Stack direction="row" spacing={1.25}>
                      <TextField
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        placeholder="من"
                        size="small"
                        type="number"
                        fullWidth
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#f8fafc' } }}
                      />
                      <TextField
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        placeholder="إلى"
                        size="small"
                        type="number"
                        fullWidth
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#f8fafc' } }}
                      />
                    </Stack>
                    <Typography sx={{ mt: 1, fontSize: 12, color: colors.muted }}>
                      الأسعار بالدينار الكويتي (د.ك)
                    </Typography>
                  </Box>

                  <Divider sx={{ borderColor: '#eef2f7' }} />

                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 700, color: colors.ink, mb: 1.25 }}>
                      الموقع
                    </Typography>
                    <Select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      fullWidth
                      size="small"
                      sx={{
                        height: 44,
                        borderRadius: '12px',
                        bgcolor: '#f8fafc',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.line },
                      }}
                    >
                      <MenuItem value="الكل">كل المناطق</MenuItem>
                      <MenuItem value="العاصمة">العاصمة</MenuItem>
                      <MenuItem value="حولي">حولي</MenuItem>
                      <MenuItem value="السالمية">السالمية</MenuItem>
                      <MenuItem value="الشويخ">الشويخ</MenuItem>
                      <MenuItem value="الفروانية">الفروانية</MenuItem>
                    </Select>
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ height: 46, borderRadius: '14px', fontSize: 15, fontWeight: 700, mt: 0.5 }}
                  >
                    تطبيق الفلاتر
                  </Button>
                </Stack>
              </Box>
            </Box>
          </Stack>
        </Container>
      </Box>

      <PublicFooter />
    </Box>
  );
}
