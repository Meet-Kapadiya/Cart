export interface Product {
  id: number;
  brand: string;
  title: string;
  subtitle?: string;
  weight: string;
  mrp: number;
  price: number;
  discountPercent: number;
  image: string;
  images?: string[];
  category: string;
  description?: string;
  inStock: boolean;
  options?: ProductOption[];
}

export interface ProductOption {
  id: string;
  label: string;
  price: number;
  mrp: number;
  quantity?: number;
}

export interface CartItem {
  product: Product;
  selectedOption?: ProductOption;
  quantity: number;
}

export type AddressLabel = 'Home' | 'Work' | 'Other';

export interface Address {
  id: string;
  label: AddressLabel;
  name: string;
  phone: string;
  fullAddress: string;
  city: string;
  state: string;
  pincode: string;
  isServiceable: boolean;
  deliveryTime?: string;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  minOrder: number;
  maxDiscount?: number;
  label: string;
  description: string;
}

export interface PriceSummary {
  itemTotal: number;
  itemSaved: number;
  deliveryFee: number | null;
  discount: number;
  platformFee: number;
  totalPayable: number | null;
  totalSaved: number;
}

export type DeliveryInstruction = "Don't ring the bell" | "Don't call" | 'Leave order with guard';

export type PaymentMethod = 'card' | 'upi' | 'cod' | 'wallet';

export interface Order {
  id: string;
  items: CartItem[];
  address: Address;
  paymentMethod: PaymentMethod;
  coupon?: Coupon;
  pricing: PriceSummary;
  placedAt: Date;
  estimatedDelivery: string;
}

export type AuthState = 'loggedIn' | 'loggedOut';
export type LocationState = 'enabled' | 'disabled';
export type ServiceabilityState = 'serviceable' | 'notServiceable' | 'unknown';


export type RootStackParamList = {
  ProductDetail: { productId: number };
  Cart: undefined;
  Payment: undefined;
  OrderConfirmation: { orderId: string };
};
