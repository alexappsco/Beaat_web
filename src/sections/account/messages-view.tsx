'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Avatar,
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Icon } from '@iconify/react';

import { colors, radius, shadows } from 'src/theme/tokens';

type ChatMessage = {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
};

type Conversation = {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  online: boolean;
  preview: string;
  time: string;
  unread: number;
  ad: {
    title: string;
    price: string;
    image: string;
    href: string;
  };
  messages: ChatMessage[];
};

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    name: 'معرض الخليج للسيارات',
    avatar: '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
    verified: true,
    online: true,
    preview: 'السيارة متوفرة، ننتظرك للمعاينة اليوم',
    time: '10:42 ص',
    unread: 2,
    ad: {
      title: 'تويوتا لاند كروزر GXR 2023 فل كامل',
      price: '18,750 د.ك',
      image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
      href: '/ads/car-1',
    },
    messages: [
      { id: 'm1', fromMe: false, text: 'مرحباً بك في معرض الخليج للسيارات، كيف أقدر أساعدك؟', time: '10:30 ص' },
      { id: 'm2', fromMe: true, text: 'السلام عليكم، هل لاند كروزر 2023 متوفرة؟ وهل السعر نهائي؟', time: '10:34 ص' },
      { id: 'm3', fromMe: false, text: 'وعليكم السلام، نعم السيارة متوفرة والسعر قابل للتفاوض قليلاً.', time: '10:38 ص' },
      { id: 'm4', fromMe: true, text: 'ممتاز، هل يمكن المعاينة اليوم بعد الظهر؟', time: '10:40 ص' },
      { id: 'm5', fromMe: false, text: 'السيارة متوفرة، ننتظرك للمعاينة اليوم', time: '10:42 ص' },
    ],
  },
  {
    id: 'conv-2',
    name: 'عبدالله العتيبي',
    avatar: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
    verified: true,
    online: false,
    preview: 'تم، أرسلت لك موقع المعرض',
    time: 'أمس',
    unread: 0,
    ad: {
      title: 'نيسان باترول 2022 بلاتينيوم وكالة',
      price: '21,500 د.ك',
      image: '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
      href: '/ads/car-3',
    },
    messages: [
      { id: 'm6', fromMe: true, text: 'هل السيارة وكالة وسجل الصيانة موجود؟', time: 'أمس 5:12 م' },
      { id: 'm7', fromMe: false, text: 'تم، أرسلت لك موقع المعرض', time: 'أمس 5:20 م' },
    ],
  },
  {
    id: 'conv-3',
    name: 'معرض النخبة للسيارات',
    avatar: '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
    verified: true,
    online: true,
    preview: 'فحص السيارة تم في الوكالة يوم الثلاثاء',
    time: 'أمس',
    unread: 1,
    ad: {
      title: 'مرسيدس G-Class 2022 بحالة ممتازة',
      price: '64,000 د.ك',
      image: '/imgs/da3baccbef8d20df676fe55c109120a9456801e8.png',
      href: '/ads/car-2',
    },
    messages: [
      { id: 'm8', fromMe: false, text: 'فحص السيارة تم في الوكالة يوم الثلاثاء', time: 'أمس 2:05 م' },
    ],
  },
  {
    id: 'conv-4',
    name: 'سارة القحطاني',
    avatar: '/imgs/ed7f9141404922766b1cd0d459e7b426ec12c4d2.png',
    verified: false,
    online: false,
    preview: 'شكراً لك، سأتواصل معك قريباً',
    time: 'الاثنين',
    unread: 0,
    ad: {
      title: 'لكزس LX 600 2024 جديد صفر كيلومتر',
      price: '52,000 د.ك',
      image: '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
      href: '/ads/car-4',
    },
    messages: [
      { id: 'm9', fromMe: true, text: 'هل ما زالت السيارة متوفرة؟', time: 'الاثنين 11:15 ص' },
      { id: 'm10', fromMe: false, text: 'شكراً لك، سأتواصل معك قريباً', time: 'الاثنين 11:20 ص' },
    ],
  },
];

export default function MessagesView() {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState('conv-1');
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) => c.name.toLowerCase().includes(q) || c.preview.toLowerCase().includes(q)
    );
  }, [conversations, search]);

  const active = conversations.find((c) => c.id === activeId) || conversations[0];

  const selectConversation = (id: string) => {
    setActiveId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  };

  const sendMessage = () => {
    const text = draft.trim();
    if (!text || !active) return;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? {
              ...c,
              preview: text,
              time: 'الآن',
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, fromMe: true, text, time: 'الآن' },
              ],
            }
          : c
      )
    );
    setDraft('');
  };

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
      <Stack spacing={3}>
        {/* Header */}
        <Box sx={{ textAlign: 'start' }}>
          <Typography sx={{ fontSize: { xs: 24, md: 30 }, fontWeight: 800, color: colors.ink }}>
            الرسائل
          </Typography>
          <Typography sx={{ mt: 0.5, fontSize: 14, color: colors.muted }}>
            تواصل مع المعلنين وتابع محادثاتك في مكان واحد
          </Typography>
        </Box>

        {/* Split chat container */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '340px minmax(0, 1fr)' },
            bgcolor: colors.white,
            border: `1px solid ${colors.line}`,
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: shadows.card,
            height: { xs: 'calc(100dvh - 280px)', md: 'calc(100dvh - 240px)' },
            minHeight: { xs: 480, md: 560 },
            maxHeight: { md: 760 },
          }}
        >
          {/* Start / Right sidebar */}
          <Box
            sx={{
              display: { xs: activeId ? 'none' : 'flex', md: 'flex' },
              flexDirection: 'column',
              borderInlineEnd: `1px solid ${colors.line}`,
              minWidth: 0,
              minHeight: 0,
              height: '100%',
            }}
          >
            <Box sx={{ p: 2, borderBottom: `1px solid ${colors.line}` }}>
              <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث في المحادثات"
                fullWidth
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Icon icon="solar:magnifer-linear" width={19} height={19} color={colors.muted} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    height: 44,
                    borderRadius: '12px',
                    bgcolor: '#f8fafc',
                    fontSize: 14,
                  },
                }}
              />
            </Box>

            <Box sx={{ flex: 1, overflowY: 'auto' }}>
              {filtered.map((conv) => {
                const selected = conv.id === active?.id;
                return (
                  <Stack
                    key={conv.id}
                    direction="row"
                    spacing={1.25}
                    alignItems="flex-start"
                    onClick={() => selectConversation(conv.id)}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      bgcolor: selected ? colors.tint : colors.white,
                      borderInlineStart: selected ? `3px solid ${colors.primary}` : '3px solid transparent',
                      borderBottom: `1px solid #f1f5f9`,
                      transition: 'background-color 0.15s',
                      '&:hover': { bgcolor: selected ? colors.tint : '#f8fafc' },
                    }}
                  >
                    <Box sx={{ position: 'relative', flexShrink: 0 }}>
                      <Avatar src={conv.avatar} alt={conv.name} sx={{ width: 46, height: 46 }} />
                      {conv.online && (
                        <Box
                          sx={{
                            position: 'absolute',
                            insetInlineEnd: 0,
                            bottom: 0,
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: colors.success,
                            border: `2px solid ${colors.white}`,
                          }}
                        />
                      )}
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontSize: 14,
                              fontWeight: 700,
                              color: colors.ink,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {conv.name}
                          </Typography>
                          {conv.verified && (
                            <Icon icon="solar:verified-check-bold" width={15} height={15} color={colors.primary} />
                          )}
                        </Stack>
                        <Typography sx={{ fontSize: 11, color: colors.muted, flexShrink: 0 }}>
                          {conv.time}
                        </Typography>
                      </Stack>

                      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1} sx={{ mt: 0.5 }}>
                        <Typography
                          sx={{
                            fontSize: 13,
                            color: colors.muted,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {conv.preview}
                        </Typography>
                        {conv.unread > 0 && (
                          <Box
                            sx={{
                              minWidth: 20,
                              height: 20,
                              borderRadius: radius.pill,
                              bgcolor: colors.primary,
                              color: colors.white,
                              display: 'grid',
                              placeItems: 'center',
                              px: 0.5,
                              fontSize: 11,
                              fontWeight: 700,
                              flexShrink: 0,
                            }}
                          >
                            {conv.unread}
                          </Box>
                        )}
                      </Stack>
                    </Box>
                  </Stack>
                );
              })}

              {filtered.length === 0 && (
                <Box sx={{ p: 4, textAlign: 'center', color: colors.muted, fontSize: 14 }}>
                  لا توجد محادثات مطابقة
                </Box>
              )}
            </Box>
          </Box>

          {/* End / Left thread pane */}
          {active && (
            <Box
              sx={{
                display: { xs: activeId ? 'flex' : 'none', md: 'flex' },
                flexDirection: 'column',
                minWidth: 0,
                minHeight: 0,
                height: '100%',
              }}
            >
              {/* Active user header */}
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                justifyContent="space-between"
                sx={{ p: 2, borderBottom: `1px solid ${colors.line}`, flexShrink: 0 }}
              >
                <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0 }}>
                  <IconButton
                    onClick={() => setActiveId('')}
                    aria-label="العودة للمحادثات"
                    sx={{ display: { xs: 'inline-flex', md: 'none' }, color: colors.ink, p: 0.5 }}
                  >
                    <Icon icon="solar:arrow-right-linear" width={22} height={22} />
                  </IconButton>
                  <Avatar src={active.avatar} alt={active.name} sx={{ width: 44, height: 44 }} />
                  <Box sx={{ minWidth: 0 }}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Typography sx={{ fontSize: 15, fontWeight: 700, color: colors.ink }}>
                        {active.name}
                      </Typography>
                      {active.verified && (
                        <Icon icon="solar:verified-check-bold" width={16} height={16} color={colors.primary} />
                      )}
                    </Stack>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Box
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          bgcolor: active.online ? colors.success : colors.muted,
                        }}
                      />
                      <Typography sx={{ fontSize: 12, color: colors.muted }}>
                        {active.online ? 'متصل الآن' : 'غير متصل'}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>

                <Button
                  variant="outlined"
                  startIcon={<Icon icon="solar:phone-calling-linear" width={18} height={18} />}
                  sx={{
                    height: 38,
                    borderRadius: '12px',
                    fontSize: 13,
                    fontWeight: 700,
                    borderColor: colors.line,
                    color: colors.ink,
                    flexShrink: 0,
                    '&:hover': { borderColor: '#cbd5e1', bgcolor: '#f8fafc' },
                  }}
                >
                  اتصال
                </Button>
              </Stack>

              {/* Pinned ad context strip */}
              <Box
                component={Link}
                href={active.ad.href}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  p: 1.5,
                  bgcolor: '#f8fafc',
                  borderBottom: `1px solid ${colors.line}`,
                  textDecoration: 'none',
                  flexShrink: 0,
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '12px',
                    bgcolor: colors.line,
                    backgroundImage: `url(${active.ad.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    flexShrink: 0,
                  }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontSize: 11, color: colors.muted, mb: 0.25 }}>
                    الإعلان موضع المحادثة
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: colors.ink,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {active.ad.title}
                  </Typography>
                  <Typography sx={{ fontSize: 14, fontWeight: 800, color: colors.primary }}>
                    {active.ad.price}
                  </Typography>
                </Box>
                <Icon icon="solar:arrow-left-linear" width={18} height={18} color={colors.muted} />
              </Box>

              {/* Messages */}
              <Stack
                spacing={2}
                sx={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: 'auto',
                  p: 2.5,
                  bgcolor: colors.background,
                  alignItems: 'stretch',
                }}
              >
                {active.messages.map((msg) => (
                  <Stack
                    key={msg.id}
                    alignItems={msg.fromMe ? 'flex-end' : 'flex-start'}
                    spacing={0.5}
                  >
                    <Box
                      sx={{
                        maxWidth: '76%',
                        px: 2,
                        py: 1.25,
                        borderRadius: '16px',
                        bgcolor: msg.fromMe ? colors.primary : colors.white,
                        color: msg.fromMe ? colors.white : colors.ink,
                        border: msg.fromMe ? 'none' : `1px solid ${colors.line}`,
                        fontSize: 14,
                        lineHeight: 1.7,
                        boxShadow: shadows.card,
                      }}
                    >
                      {msg.text}
                    </Box>
                    <Typography sx={{ fontSize: 11, color: colors.muted, px: 0.5 }}>
                      {msg.time}
                    </Typography>
                  </Stack>
                ))}
              </Stack>

              {/* Composer */}
              <Stack
                direction="row"
                spacing={1.25}
                alignItems="center"
                sx={{ p: 2, borderTop: `1px solid ${colors.line}`, flexShrink: 0 }}
              >
                <TextField
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') sendMessage();
                  }}
                  placeholder="اكتب رسالتك..."
                  fullWidth
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      height: 46,
                      borderRadius: '14px',
                      bgcolor: '#f8fafc',
                      fontSize: 14,
                    },
                  }}
                />
                <IconButton
                  onClick={sendMessage}
                  aria-label="إرسال"
                  sx={{
                    width: 46,
                    height: 46,
                    bgcolor: colors.primary,
                    color: colors.white,
                    flexShrink: 0,
                    '&:hover': { bgcolor: '#1d4ed8' },
                  }}
                >
                  <Icon icon="solar:plain-linear" width={21} height={21} />
                </IconButton>
              </Stack>
            </Box>
          )}
        </Box>
      </Stack>
    </Container>
  );
}
