import { CartItem, Coupon, PriceSummary } from '../types';

const FREE_DELIVERY_THRESHOLD = 199;
const DELIVERY_FEE = 25;
const PLATFORM_FEE = 5;

export const calculateItemSaved = (items: CartItem[]): number => {
  return items.reduce((sum, item) => {
    const mrp = item.selectedOption?.mrp ?? item.product.mrp;
    const price = item.selectedOption?.price ?? item.product.price;
    return sum + (mrp - price) * item.quantity;
  }, 0);
};

export const applyCoupon = (subtotal: number, coupon: Coupon): number => {
  if (subtotal < coupon.minOrder) return 0;
  let discount =
    coupon.type === 'percent'
      ? (subtotal * coupon.value) / 100
      : coupon.value;
  if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  return Math.min(discount, subtotal);
};

export const calculateCart = (
  items: CartItem[],
  coupon: Coupon | null,
  hasAddress: boolean,
): PriceSummary => {
  const itemTotal = items.reduce((sum, item) => {
    const price = item.selectedOption?.price ?? item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const itemSaved = calculateItemSaved(items);
  const discount = coupon ? applyCoupon(itemTotal, coupon) : 0;
  const priceAfterDiscount = itemTotal - discount;

  const deliveryFee = hasAddress
    ? priceAfterDiscount >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE
    : null;

  const totalPayable =
    deliveryFee !== null
      ? priceAfterDiscount + deliveryFee + PLATFORM_FEE
      : null;

  const totalSaved = itemSaved + discount + (deliveryFee === 0 ? DELIVERY_FEE : 0);

  return {
    itemTotal,
    itemSaved,
    deliveryFee,
    discount,
    platformFee: PLATFORM_FEE,
    totalPayable,
    totalSaved,
  };
};

export const formatPrice = (n: number): string =>
  `₹${Math.round(n).toLocaleString('en-IN')}`;

export const amountNeededForFreeDelivery = (itemTotal: number): number =>
  Math.max(0, FREE_DELIVERY_THRESHOLD - itemTotal);

export const generateOrderId = (): string =>
  `AFR${Date.now().toString().slice(-8)}`;
