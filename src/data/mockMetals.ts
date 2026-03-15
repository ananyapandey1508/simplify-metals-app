import { MetalKey } from '../navigation/types';

export type MetalPrice = {
  key: MetalKey;
  name: string;
  purity: string;
  unit: string;
  color: string;
  price: number;
  previousClose: number;
  previousOpen: number;
  currency: string;
  timestamp: string;
};

const now = () => new Date().toISOString();

export const mockMetalData: Record<MetalKey, MetalPrice> = {
  gold: {
    key: 'gold',
    name: 'Gold',
    purity: '24 Carat',
    unit: 'per 10g',
    color: '#D4A017',
    price: 72850,
    previousClose: 72110,
    previousOpen: 72300,
    currency: 'INR',
    timestamp: now(),
  },
  silver: {
    key: 'silver',
    name: 'Silver',
    purity: '24 Carat Equivalent',
    unit: 'per kg',
    color: '#7A869A',
    price: 84250,
    previousClose: 83510,
    previousOpen: 83820,
    currency: 'INR',
    timestamp: now(),
  },
  platinum: {
    key: 'platinum',
    name: 'Platinum',
    purity: '999',
    unit: 'per 10g',
    color: '#5B6C8F',
    price: 31540,
    previousClose: 31180,
    previousOpen: 31320,
    currency: 'INR',
    timestamp: now(),
  },
  palladium: {
    key: 'palladium',
    name: 'Palladium',
    purity: '999',
    unit: 'per 10g',
    color: '#3A4A5E',
    price: 28460,
    previousClose: 28120,
    previousOpen: 28250,
    currency: 'INR',
    timestamp: now(),
  },
};
