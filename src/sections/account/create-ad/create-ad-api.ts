// Replace these functions with real API calls when the backend is ready.

import { getMyAds, saveMyAds, type AccountAd } from '../ads/ads-api';

export const CREATE_AD_DEFAULT_PHOTOS = [
  '/imgs/194352ffeffc522cc57a294f8c2b6007fc9a15a4.png',
  '/imgs/0bfe271d7b01029e0cbacd4d9850d89e8310baef.png',
  '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  '/imgs/57cfb319069a234e25a2d937d2e0abb9c8ef3dcb.png',
];

export type CreateAdPayload = {
  title: string;
  price: string;
  image: string;
  status: 'active' | 'draft';
};

export function saveAccountAd(payload: CreateAdPayload) {
  const ads = getMyAds();
  const nextAd: AccountAd = {
    id: `new-${Date.now()}`,
    title: payload.title,
    categoryKey: 'categoryCars',
    postedKey: 'postedJustNow',
    status: payload.status,
    views: '0',
    price: payload.price,
    image: payload.image,
  };

  saveMyAds([nextAd, ...ads]);
  return nextAd;
}
