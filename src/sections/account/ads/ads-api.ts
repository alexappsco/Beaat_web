// Replace these functions with real API calls when the backend is ready.

export type AdStatus = 'active' | 'expired' | 'draft' | 'rejected';

export type AccountAd = {
  id: string;
  titleKey?:
    | 'adLandCruiser'
    | 'adGClass'
    | 'adRangeRover'
    | 'adApartment'
    | 'adIphone';
  title?: string;
  categoryKey: 'categoryCars' | 'categoryRealEstate' | 'categoryElectronics';
  postedKey:
    | 'posted2Days'
    | 'posted5Days'
    | 'postedWeek'
    | 'posted2Weeks'
    | 'posted3Weeks'
    | 'postedJustNow';
  status: AdStatus;
  views: string;
  price: string;
  image: string;
};

export const ACCOUNT_ADS_KEY = 'beaat.account.ads';

const DEFAULT_ADS: AccountAd[] = [
  {
    id: '1',
    titleKey: 'adLandCruiser',
    categoryKey: 'categoryCars',
    postedKey: 'posted2Days',
    status: 'active',
    views: '1,284',
    price: '18,750',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: '2',
    titleKey: 'adGClass',
    categoryKey: 'categoryCars',
    postedKey: 'posted5Days',
    status: 'active',
    views: '962',
    price: '64,000',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: '3',
    titleKey: 'adRangeRover',
    categoryKey: 'categoryCars',
    postedKey: 'postedWeek',
    status: 'active',
    views: '731',
    price: '34,000',
    image: '/imgs/194352ffeffc522cc57a294f8c2b6007fc9a15a4.png',
  },
  {
    id: '4',
    titleKey: 'adApartment',
    categoryKey: 'categoryRealEstate',
    postedKey: 'posted2Weeks',
    status: 'active',
    views: '508',
    price: '135,000',
    image: '/imgs/8a237d27615be44272077e8637f48283dc1931bb.png',
  },
  {
    id: '5',
    titleKey: 'adIphone',
    categoryKey: 'categoryElectronics',
    postedKey: 'posted3Weeks',
    status: 'active',
    views: '344',
    price: '310',
    image: '/imgs/b262e2441fcd12d5fd46dd175e49d7b2caebe32b.png',
  },
  {
    id: '6',
    titleKey: 'adLandCruiser',
    categoryKey: 'categoryCars',
    postedKey: 'postedWeek',
    status: 'expired',
    views: '210',
    price: '17,900',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: '7',
    titleKey: 'adGClass',
    categoryKey: 'categoryCars',
    postedKey: 'posted2Weeks',
    status: 'draft',
    views: '0',
    price: '64,000',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: '8',
    titleKey: 'adIphone',
    categoryKey: 'categoryElectronics',
    postedKey: 'posted3Weeks',
    status: 'rejected',
    views: '12',
    price: '290',
    image: '/imgs/b262e2441fcd12d5fd46dd175e49d7b2caebe32b.png',
  },
  {
    id: '9',
    titleKey: 'adRangeRover',
    categoryKey: 'categoryCars',
    postedKey: 'posted5Days',
    status: 'active',
    views: '188',
    price: '33,500',
    image: '/imgs/194352ffeffc522cc57a294f8c2b6007fc9a15a4.png',
  },
  {
    id: '10',
    titleKey: 'adApartment',
    categoryKey: 'categoryRealEstate',
    postedKey: 'posted2Days',
    status: 'active',
    views: '96',
    price: '128,000',
    image: '/imgs/8a237d27615be44272077e8637f48283dc1931bb.png',
  },
  {
    id: '11',
    titleKey: 'adLandCruiser',
    categoryKey: 'categoryCars',
    postedKey: 'posted3Weeks',
    status: 'expired',
    views: '640',
    price: '18,200',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: '12',
    titleKey: 'adGClass',
    categoryKey: 'categoryCars',
    postedKey: 'postedWeek',
    status: 'active',
    views: '421',
    price: '62,500',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: '13',
    titleKey: 'adIphone',
    categoryKey: 'categoryElectronics',
    postedKey: 'posted2Days',
    status: 'active',
    views: '77',
    price: '305',
    image: '/imgs/b262e2441fcd12d5fd46dd175e49d7b2caebe32b.png',
  },
  {
    id: '14',
    titleKey: 'adRangeRover',
    categoryKey: 'categoryCars',
    postedKey: 'posted2Weeks',
    status: 'active',
    views: '265',
    price: '32,000',
    image: '/imgs/194352ffeffc522cc57a294f8c2b6007fc9a15a4.png',
  },
  {
    id: '15',
    titleKey: 'adApartment',
    categoryKey: 'categoryRealEstate',
    postedKey: 'postedWeek',
    status: 'active',
    views: '154',
    price: '119,000',
    image: '/imgs/8a237d27615be44272077e8637f48283dc1931bb.png',
  },
];

export function getMyAds(): AccountAd[] {
  if (typeof window === 'undefined') return DEFAULT_ADS;

  try {
    const raw = window.localStorage.getItem(ACCOUNT_ADS_KEY);
    if (!raw) return DEFAULT_ADS;
    const parsed = JSON.parse(raw) as AccountAd[];
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_ADS;
  } catch {
    return DEFAULT_ADS;
  }
}

export function saveMyAds(ads: AccountAd[]) {
  window.localStorage.setItem(ACCOUNT_ADS_KEY, JSON.stringify(ads));
}

export function deleteMyAd(id: string) {
  const next = getMyAds().filter((ad) => ad.id !== id);
  saveMyAds(next);
  return next;
}
