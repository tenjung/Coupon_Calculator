import { create } from 'zustand';

export interface Drink {
  id: string;
  name: string;
  price: number;
}

export interface Coupon {
  id: string;
  amount: number;
  name?: string;
}

interface CalculatorState {
  drinks: Drink[];
  isSkMembership: boolean;
  coupons: Coupon[];
  
  // Actions
  addDrink: (drink: Drink) => void;
  removeDrink: (index: number) => void;
  toggleSkMembership: () => void;
  addCoupon: (amount: number, name?: string) => void;
  removeCoupon: (id: string) => void;
  resetCalculator: () => void;
  
  // Derived state getters
  getTotalDrinkPrice: () => number;
  getTotalCouponDiscount: () => number;
  getMembershipDiscount: () => number;
  getFinalPrice: () => number;
}

export const useCalculatorStore = create<CalculatorState>((set, get) => ({
  drinks: [],
  isSkMembership: false,
  coupons: [],

  addDrink: (drink) => set((state) => ({ drinks: [...state.drinks, drink] })),
  
  removeDrink: (index) => 
    set((state) => ({
      drinks: state.drinks.filter((_, i) => i !== index)
    })),

  toggleSkMembership: () => 
    set((state) => ({ isSkMembership: !state.isSkMembership })),

  addCoupon: (amount, name = '금액권') => 
    set((state) => {
      const newCoupon = { id: crypto.randomUUID(), amount, name };
      return { coupons: [...state.coupons, newCoupon] };
    }),

  removeCoupon: (id) => 
    set((state) => ({
      coupons: state.coupons.filter(c => c.id !== id)
    })),

  resetCalculator: () => 
    set({ drinks: [], isSkMembership: false, coupons: [] }),

  getTotalDrinkPrice: () => {
    return get().drinks.reduce((sum, drink) => sum + drink.price, 0);
  },

  getTotalCouponDiscount: () => {
    return get().coupons.reduce((sum, coupon) => sum + coupon.amount, 0);
  },

  getMembershipDiscount: () => {
    const state = get();
    if (!state.isSkMembership) return 0;
    
    const totalDrinkPrice = state.getTotalDrinkPrice();
    const totalCouponDiscount = state.getTotalCouponDiscount();
    
    // 메가커피 방식: 음료 총액에서 쿠폰을 먼저 차감 후 남은 금액에 대해 10% 할인
    const remainingAmount = Math.max(0, totalDrinkPrice - totalCouponDiscount);
    return Math.floor(remainingAmount * 0.1);
  },

  getFinalPrice: () => {
    const state = get();
    const totalDrinkPrice = state.getTotalDrinkPrice();
    const totalCouponDiscount = state.getTotalCouponDiscount();
    const membershipDiscount = state.getMembershipDiscount();
    
    const finalPrice = totalDrinkPrice - totalCouponDiscount - membershipDiscount;
    return Math.max(0, finalPrice); // 음수가 되지 않도록 방지
  }
}));
