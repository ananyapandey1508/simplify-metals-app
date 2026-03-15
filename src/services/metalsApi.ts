import { mockMetalData, MetalPrice } from '../data/mockMetals';
import { MetalKey } from '../navigation/types';

const randomDelay = () => 500 + Math.floor(Math.random() * 1200);

const fluctuate = (base: number) => {
  const variance = Math.floor(Math.random() * 300) - 150;
  return Math.max(base + variance, 1);
};

export const fetchMetalPrice = async (metalKey: MetalKey): Promise<MetalPrice> => {
  await new Promise((resolve) => setTimeout(resolve, randomDelay()));

  // Simulated occasional network failure for error handling demo
  const shouldFail = Math.random() < 0.08;
  if (shouldFail) {
    throw new Error(`Unable to fetch ${metalKey} price right now.`);
  }

  const base = mockMetalData[metalKey];

  return {
    ...base,
    price: fluctuate(base.price),
    previousClose: fluctuate(base.previousClose),
    previousOpen: fluctuate(base.previousOpen),
    timestamp: new Date().toISOString(),
  };
};
