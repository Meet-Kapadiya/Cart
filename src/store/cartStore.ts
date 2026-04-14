import { create } from 'zustand';
import { CartItem, Coupon, Product, ProductOption, Address, DeliveryInstruction } from '../types';
import { INITIAL_CART, ADDRESSES, COUPONS } from '../services/dummyData';

interface CartStore {
  items: CartItem[];
  coupon: Coupon | null;
  couponError: string | null;
  appliedCouponCode: string | null;

  selectedAddress: Address | null;
  isLoggedIn: boolean;
  deliveryInstructions: DeliveryInstruction[];
  customInstruction: string;

  addItem: (product: Product, option?: ProductOption) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;

  applyCoupon: (code: string) => void;
  removeCoupon: () => void;

  setAddress: (address: Address) => void;

  setLoggedIn: (v: boolean) => void;

  toggleInstruction: (instruction: DeliveryInstruction) => void;
  setCustomInstruction: (text: string) => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: INITIAL_CART,
  coupon: null,
  couponError: null,
  appliedCouponCode: null,
  selectedAddress: ADDRESSES[0],
  isLoggedIn: true,
  deliveryInstructions: [],
  customInstruction: '',

  addItem: (product, option) => {
    const { items } = get();
    const existing = items.find(
      i => i.product.id === product.id && i.selectedOption?.id === option?.id,
    );
    if (existing) {
      set({
        items: items.map(i =>
          i.product.id === product.id && i.selectedOption?.id === option?.id
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        ),
      });
    } else {
      set({ items: [...items, { product, selectedOption: option, quantity: 1 }] });
    }
  },

  removeItem: productId => {
    set({ items: get().items.filter(i => i.product.id !== productId) });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set({
      items: get().items.map(i =>
        i.product.id === productId ? { ...i, quantity } : i,
      ),
    });
  },

  clearCart: () =>
    set({ items: [], coupon: null, couponError: null, appliedCouponCode: null }),

  applyCoupon: (code: string) => {
    const found = COUPONS.find(
      c => c.code.toUpperCase() === code.trim().toUpperCase(),
    );
    if (!found) {
      set({ coupon: null, couponError: 'Invalid coupon code. Please try again.' });
      return;
    }
    const itemTotal = get().items.reduce((sum, item) => {
      const price = item.selectedOption?.price ?? item.product.price;
      return sum + price * item.quantity;
    }, 0);
    if (itemTotal < found.minOrder) {
      set({
        coupon: null,
        couponError: `Minimum order ₹${found.minOrder} required for this coupon.`,
      });
      return;
    }
    set({ coupon: found, couponError: null, appliedCouponCode: found.code });
  },

  removeCoupon: () =>
    set({ coupon: null, couponError: null, appliedCouponCode: null }),

  setAddress: address => set({ selectedAddress: address }),

  setLoggedIn: v => set({ isLoggedIn: v }),

  toggleInstruction: instruction => {
    const current = get().deliveryInstructions;
    set({
      deliveryInstructions: current.includes(instruction)
        ? current.filter(i => i !== instruction)
        : [...current, instruction],
    });
  },

  setCustomInstruction: text => set({ customInstruction: text }),
}));
