import { create } from "zustand";

export interface Portfolio {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  talent: string;
  reason: string;
  faculty: string;
  university: string;
  images?: string[];
}

interface PortfolioStore {
  portfolios: Portfolio[];
  addPortfolio: (portfolio: Portfolio) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  portfolios: [],
  addPortfolio: (portfolio) =>
    set((state) => ({
      portfolios: [...state.portfolios, portfolio],
    })),
}));
