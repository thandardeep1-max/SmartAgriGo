import { MandiPriceItem, ProfitCostBreakdown } from '../types';
import { mockMandiPrices, calculateProfit, mockDefaultProfitInputs } from '../data/mockData';

export const marketApi = {
  async getMandiPrices(): Promise<MandiPriceItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockMandiPrices;
  },

  calculateProfit(inputs: typeof mockDefaultProfitInputs): ProfitCostBreakdown {
    return calculateProfit(inputs);
  },
};
