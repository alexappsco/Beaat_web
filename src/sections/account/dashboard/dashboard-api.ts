// Replace these functions with real API calls when the backend is ready.

export type DashboardStatKey = 'activeAds' | 'views' | 'newMessages' | 'followers';
export type DashboardRange = 'week' | 'month';
export type DashboardSummaryKey = 'views' | 'calls' | 'messagesShort' | 'favoritesShort';

export type DashboardStat = {
  key: DashboardStatKey;
  value: string;
  change: string;
};

export type DashboardBar = {
  key: string;
  value: number;
  highlight?: boolean;
};

export type DashboardPerformance = {
  bars: DashboardBar[];
  summary: { key: DashboardSummaryKey; value: string }[];
};

export type DashboardRecentAd = {
  id: string;
  titleKey: 'adLandCruiser' | 'adGClass';
  price: string;
  locationKey: 'locationHawalli' | 'locationJahra';
  image: string;
};

const STATS: DashboardStat[] = [
  { key: 'activeAds', value: '12', change: '+2' },
  { key: 'views', value: '12.4k', change: '+18%' },
  { key: 'newMessages', value: '38', change: '+5' },
  { key: 'followers', value: '214', change: '+9%' },
];

const PERFORMANCE: Record<DashboardRange, DashboardPerformance> = {
  week: {
    bars: [
      { key: 'sat', value: 42 },
      { key: 'sun', value: 58 },
      { key: 'mon', value: 36 },
      { key: 'tue', value: 64 },
      { key: 'wed', value: 48 },
      { key: 'thu', value: 92, highlight: true },
      { key: 'fri', value: 54 },
    ],
    summary: [
      { key: 'views', value: '12,408' },
      { key: 'calls', value: '148' },
      { key: 'messagesShort', value: '93' },
      { key: 'favoritesShort', value: '61' },
    ],
  },
  month: {
    bars: [
      { key: 'week1', value: 48 },
      { key: 'week2', value: 62 },
      { key: 'week3', value: 55 },
      { key: 'week4', value: 88, highlight: true },
    ],
    summary: [
      { key: 'views', value: '48,210' },
      { key: 'calls', value: '512' },
      { key: 'messagesShort', value: '340' },
      { key: 'favoritesShort', value: '188' },
    ],
  },
};

const RECENT_ADS: DashboardRecentAd[] = [
  {
    id: 'land-cruiser',
    titleKey: 'adLandCruiser',
    price: '18,750',
    locationKey: 'locationHawalli',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
  {
    id: 'g-class',
    titleKey: 'adGClass',
    price: '64,000',
    locationKey: 'locationJahra',
    image: '/imgs/cbca29e99e9ebdfc3c472e47c0e086402480ce2f.png',
  },
];

export function getDashboardStats() {
  return STATS;
}

export function getDashboardPerformance(range: DashboardRange) {
  return PERFORMANCE[range];
}

export function getDashboardRecentAds() {
  return RECENT_ADS;
}
