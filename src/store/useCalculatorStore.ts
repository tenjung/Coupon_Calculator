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
    
    // 메가커피 SKT 멤버십: 음료 총액의 10%를 먼저 고정 할인
    // (쿠폰과 무관하게 총액 기준으로 계산)
    const totalDrinkPrice = state.getTotalDrinkPrice();
    return Math.floor(totalDrinkPrice * 0.1);
  },

  getFinalPrice: () => {
    const state = get();
    const totalDrinkPrice = state.getTotalDrinkPrice();
    const membershipDiscount = state.getMembershipDiscount();
    const totalCouponDiscount = state.getTotalCouponDiscount();
    
    // 순서: 음료총액 → SKT 10% 먼저 차감 → 쿠폰 차감
    const afterMembership = totalDrinkPrice - membershipDiscount;
    const finalPrice = afterMembership - totalCouponDiscount;
    return Math.max(0, finalPrice); // 음수 방지
  }
}));
