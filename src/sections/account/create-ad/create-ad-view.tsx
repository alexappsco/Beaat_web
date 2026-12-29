'use client';

import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import AddIcon from '@mui/icons-material/Add';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { useRouter } from 'src/i18n/routing';
import { paths } from 'src/routes/paths';
import { colors } from 'src/theme/tokens';

import AccountPageHeader from '../shared/account-page-header';
import { CREATE_AD_DEFAULT_PHOTOS, saveAccountAd } from './create-ad-api';

const STEPS = ['stepCategory', 'stepDetails', 'stepAdvertiser', 'stepPackage', 'stepReview'] as const;
const FILTERS = ['categoryCars', 'filterBrand', 'filterModel', 'filterYear', 'filterColor', 'conditionUsed'] as const;
const NEXT_LABEL = ['stepDetails', 'nextAdvertiser', 'nextPackage', 'nextReview', 'publishAd'] as const;

export default function CreateAdView() {
  const t = useTranslations('Account');
  const router = useRouter();
  const [step, setStep] = useState(2);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('18,750');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState(CREATE_AD_DEFAULT_PHOTOS);
  const [contact, setContact] = useState<'phone' | 'chat'>('chat');
  const [pack, setPack] = useState<'free' | 'super'>('free');
  const [error, setError] = useState('');

  const canContinueDetails = title.trim() && price.trim() && location;

  const persistAd = (status: 'active' | 'draft') => {
    saveAccountAd({
      title: title.trim() || t('adTitlePlaceholder'),
      price: price.trim() || '0',
      image: photos[0] ?? CREATE_AD_DEFAULT_PHOTOS[0],
      status,
    });
  };

  const goNext = () => {
    if (step === 2 && !canContinueDetails) {
      setError(t('requiredFields'));
      return;
    }
    setError('');
    if (step < 5) {
      setStep((value) => value + 1);
      return;
    }
    persistAd('active');
    router.push(paths.account.ads);
  };

  const nextLabel = useMemo(() => {
    if (step === 1) return t('stepDetails');
    if (step === 5) return t('publishAd');
    return t(NEXT_LABEL[step - 1]);
  }, [step, t]);

  return (
    <Stack spacing={2.5}>
      <AccountPageHeader title={t('createAdTitle')} hint={t('createAdHint')} showProfile={false} />

      <Box
        sx={{
          bgcolor: colors.white,
          borderRadius: '16px',
          border: `1px solid ${colors.line}`,
          px: { xs: 1.5, md: 2.5 },
          py: 2,
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={1}
          sx={{ overflowX: 'auto', pb: 0.5 }}
        >
          {STEPS.map((key, index) => {
            const number = index + 1;
            const done = number < step;
            const current = number === step;
            return (
              <Stack key={key} direction="row" alignItems="center" spacing={1} sx={{ flex: 1, minWidth: 0 }}>
                <Stack alignItems="center" spacing={0.75} sx={{ minWidth: 0 }}>
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                      bgcolor: done || current ? colors.primary : colors.white,
                      color: done || current ? colors.white : colors.muted,
                      border: `1.5px solid ${done || current ? colors.primary : colors.line}`,
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    {done ? <CheckIcon sx={{ fontSize: 16 }} /> : number}
                  </Box>
                  <Typography
                    sx={{
                      fontSize: { xs: 10, md: 12 },
                      fontWeight: current ? 700 : 500,
                      color: current ? colors.primary : colors.muted,
                      textAlign: 'center',
                      lineHeight: 1.3,
                    }}
                  >
                    {t(key)}
                  </Typography>
                </Stack>
                {number < STEPS.length && (
                  <Box
                    sx={{
                      flex: 1,
                      height: 2,
                      bgcolor: done ? colors.primary : colors.line,
                      minWidth: 12,
                      mb: 2.5,
                    }}
                  />
                )}
              </Stack>
            );
          })}
        </Stack>
      </Box>

      {step === 1 && (
        <SectionCard title={t('stepCategory')} hint={t('categoryHint')}>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {(['categoryCars', 'categoryRealEstate', 'categoryElectronics'] as const).map((key) => (
              <Chip key={key} label={t(key)} active={key === 'categoryCars'} />
            ))}
          </Stack>
        </SectionCard>
      )}

      {step === 2 && (
        <>
          <SectionCard title={t('filtersTitle')}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {FILTERS.map((key) => (
                <Chip key={key} label={t(key)} />
              ))}
            </Stack>
          </SectionCard>

          <SectionCard title={t('detailsTitle')}>
            <Stack spacing={2}>
              <Field label={t('adTitle')}>
                <input
                  className="account-input"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder={t('adTitlePlaceholder')}
                />
              </Field>

              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
                <Field label={t('priceLabel')}>
                  <input
                    className="account-input"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                  />
                </Field>
                <Field label={t('locationLabel')}>
                  <select
                    className="account-select"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                  >
                    <option value="">{t('locationPlaceholder')}</option>
                    <option value="hawalli">{t('locationHawalli')}</option>
                    <option value="jahra">{t('locationJahra')}</option>
                    <option value="salmiya">{t('locationSalmiya')}</option>
                  </select>
                </Field>
              </Box>

              <Field label={t('descriptionLabel')}>
                <textarea
                  className="account-textarea"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder={t('descriptionPlaceholder')}
                />
              </Field>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  onClick={() => setDescription(t('aiDescription'))}
                  startIcon={<AutoAwesomeIcon />}
                  sx={{
                    borderRadius: 99,
                    bgcolor: colors.tint,
                    color: colors.primary,
                    px: 2,
                    '&:hover': { bgcolor: '#DBEAFE' },
                  }}
                >
                  {t('writeWithAi')}
                </Button>
              </Box>
            </Stack>
          </SectionCard>

          <SectionCard title={t('mediaTitle')}>
            <Box
              component="label"
              sx={{
                display: 'grid',
                placeItems: 'center',
                gap: 1,
                minHeight: 180,
                borderRadius: '16px',
                border: `1.5px dashed ${colors.primary}`,
                bgcolor: '#F8FBFF',
                cursor: 'pointer',
                px: 2,
                textAlign: 'center',
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  bgcolor: colors.tint,
                  color: colors.primary,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <FileUploadOutlinedIcon />
              </Box>
              <Typography sx={{ fontWeight: 700, color: colors.ink }}>{t('uploadTitle')}</Typography>
              <Typography sx={{ fontSize: 13, color: colors.muted }}>{t('uploadHint')}</Typography>
              <input
                hidden
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={(event) => {
                  const files = Array.from(event.target.files ?? []);
                  const urls = files.slice(0, 15 - photos.length).map((file) => URL.createObjectURL(file));
                  if (urls.length) setPhotos((prev) => [...prev, ...urls].slice(0, 15));
                }}
              />
            </Box>

            <Stack direction="row" spacing={1.25} sx={{ mt: 2, overflowX: 'auto' }}>
              {photos.map((src, index) => (
                <Box
                  key={`${src}-${index}`}
                  sx={{
                    position: 'relative',
                    width: 88,
                    height: 72,
                    borderRadius: '12px',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  {src.startsWith('blob:') ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <Image src={src} alt="" fill sizes="88px" style={{ objectFit: 'cover' }} />
                  )}
                </Box>
              ))}
              <Box
                component="label"
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: '12px',
                  border: `1px dashed ${colors.line}`,
                  display: 'grid',
                  placeItems: 'center',
                  color: colors.muted,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <AddIcon />
                <input
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) setPhotos((prev) => [...prev, URL.createObjectURL(file)].slice(0, 15));
                  }}
                />
              </Box>
            </Stack>

            <Typography sx={{ mt: 1.5, fontSize: 12, color: colors.muted }}>{t('mediaNote')}</Typography>
          </SectionCard>
        </>
      )}

      {step === 3 && (
        <SectionCard title={t('stepAdvertiser')} hint={t('advertiserHint')}>
          <Stack spacing={1.5}>
            <Chip label={t('contactChat')} active={contact === 'chat'} onClick={() => setContact('chat')} />
            <Chip label={t('contactPhone')} active={contact === 'phone'} onClick={() => setContact('phone')} />
          </Stack>
        </SectionCard>
      )}

      {step === 4 && (
        <SectionCard title={t('stepPackage')} hint={t('packageHint')}>
          <Stack spacing={1.5}>
            <PackageCard
              title={t('packageFree')}
              hint={t('packageFreeHint')}
              active={pack === 'free'}
              onClick={() => setPack('free')}
            />
            <PackageCard
              title={t('packageSuper')}
              hint={t('packageSuperHint')}
              active={pack === 'super'}
              onClick={() => setPack('super')}
            />
          </Stack>
        </SectionCard>
      )}

      {step === 5 && (
        <SectionCard title={t('stepReview')} hint={t('reviewHint')}>
          <Stack spacing={1}>
            <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
            <Typography sx={{ color: colors.primary, fontWeight: 700 }}>{t('priceKd', { price })}</Typography>
            <Typography sx={{ color: colors.muted }}>{description || t('descriptionPlaceholder')}</Typography>
          </Stack>
        </SectionCard>
      )}

      {error && (
        <Typography sx={{ color: colors.danger, fontSize: 13 }}>{error}</Typography>
      )}

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }}
        spacing={1.5}
      >
        <Typography sx={{ color: colors.muted, fontSize: 14 }}>{t('stepOf', { current: step, total: 5 })}</Typography>
        <Stack direction="row" spacing={1.25} justifyContent="flex-end">
          {step > 1 && (
            <Button variant="outlined" onClick={() => setStep((value) => value - 1)} sx={{ borderRadius: '12px' }}>
              {t('backStep')}
            </Button>
          )}
          <Button
            variant="outlined"
            onClick={() => {
              persistAd('draft');
              router.push(paths.account.ads);
            }}
            sx={{ borderRadius: '12px' }}
          >
            {t('saveDraft')}
          </Button>
          <Button variant="contained" onClick={goNext} sx={{ borderRadius: '12px' }}>
            {nextLabel}
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
}

function SectionCard({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        bgcolor: colors.white,
        borderRadius: '16px',
        border: `1px solid ${colors.line}`,
        p: 2.5,
      }}
    >
      <Typography sx={{ fontWeight: 700, fontSize: 18, color: colors.ink, mb: hint ? 0.5 : 2 }}>{title}</Typography>
      {hint && (
        <Typography sx={{ color: colors.muted, fontSize: 13, mb: 2 }}>{hint}</Typography>
      )}
      {children}
    </Box>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Box>
      <Typography sx={{ fontSize: 13, fontWeight: 600, color: colors.ink, mb: 0.75 }}>{label}</Typography>
      {children}
    </Box>
  );
}

function Chip({
  label,
  active = false,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Box
      component={onClick ? 'button' : 'span'}
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      sx={{
        px: 1.5,
        py: 0.75,
        borderRadius: 99,
        border: `1px solid ${active ? colors.primary : '#BFDBFE'}`,
        bgcolor: active ? colors.tint : colors.white,
        color: colors.primary,
        fontSize: 13,
        fontWeight: 600,
        cursor: onClick ? 'pointer' : 'default',
        font: 'inherit',
      }}
    >
      {label}
    </Box>
  );
}

function PackageCard({
  title,
  hint,
  active,
  onClick,
}: {
  title: string;
  hint: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{
        textAlign: 'start',
        p: 2,
        borderRadius: '14px',
        border: `1.5px solid ${active ? colors.primary : colors.line}`,
        bgcolor: active ? colors.tint : colors.white,
        cursor: 'pointer',
        font: 'inherit',
      }}
    >
      <Typography sx={{ fontWeight: 700, color: colors.ink }}>{title}</Typography>
      <Typography sx={{ fontSize: 13, color: colors.muted }}>{hint}</Typography>
    </Box>
  );
}
