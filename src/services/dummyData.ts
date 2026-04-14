import { Product, Address, Coupon, CartItem } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    brand: 'Cadbury',
    title: 'Dairy milk Silk Chocolate Bar',
    subtitle: 'Dairy milk Silk Chocolate Bar',
    weight: '64 g',
    mrp: 444,
    price: 199,
    discountPercent: 52,
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=200',
    images: [
      'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400',
      'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400',
      'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400',
    ],
    category: 'chocolate',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    inStock: true,
    options: [
      { id: 'opt1', label: '64 g', price: 199, mrp: 444 },
      { id: 'opt2', label: '3 X 1 kg', price: 444, mrp: 888, quantity: 3 },
    ],
  },
  {
    id: 2,
    brand: 'Tata Tea',
    title: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    weight: '1 kg',
    mrp: 444,
    price: 199,
    discountPercent: 52,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200',
    category: 'tea',
    inStock: true,
    options: [
      { id: 'opt1', label: '1 kg', price: 199, mrp: 444 },
      { id: 'opt2', label: '3 X 1 kg', price: 444, mrp: 888, quantity: 3 },
    ],
  },
  {
    id: 3,
    brand: 'Tata Tea',
    title: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    weight: '1 kg',
    mrp: 444,
    price: 199,
    discountPercent: 52,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200',
    category: 'tea',
    inStock: true,
    options: [
      { id: 'opt1', label: '1 kg', price: 199, mrp: 444 },
      { id: 'opt2', label: '3 X 1 kg', price: 444, mrp: 888, quantity: 3 },
    ],
  },
  {
    id: 4,
    brand: 'Tata Tea',
    title: 'Organic apples',
    weight: '1 kg',
    mrp: 444,
    price: 199,
    discountPercent: 52,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200',
    category: 'fruits',
    inStock: true,
  },
  {
    id: 5,
    brand: 'Tata Tea',
    title: 'Gold Premium Assam Tea Rich Taste Irresistible',
    weight: '1 kg',
    mrp: 444,
    price: 199,
    discountPercent: 52,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200',
    category: 'tea',
    inStock: false,
  },
];

export const SIMILAR_PRODUCTS = PRODUCTS.slice(1, 4);

export const ADDRESSES: Address[] = [
  {
    id: 'addr_1',
    label: 'Home',
    name: 'Raj Patel',
    phone: '+91 98765 43210',
    fullAddress: 'Plot no.10, Khasra no.873, Rawli Mehdood, Haridwar',
    city: 'Haridwar',
    state: 'Uttarakhand',
    pincode: '249401',
    isServiceable: true,
    deliveryTime: '30-60 mins',
  },
  {
    id: 'addr_2',
    label: 'Work',
    name: 'Raj Patel',
    phone: '+91 98765 43210',
    fullAddress: '5th Floor, Shapath Hexa, SG Highway',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380054',
    isServiceable: false,
  },
];

export const COUPONS: Coupon[] = [
  {
    code: 'ABCDEFGHI',
    type: 'flat',
    value: 250,
    minOrder: 100,
    label: '₹250 OFF',
    description: 'Add items worth ₹20 to avail this offer',
  },
  {
    code: 'ABCDEFGHI2',
    type: 'percent',
    value: 10,
    minOrder: 1200,
    maxDiscount: 120,
    label: '₹250 OFF',
    description: 'Upto ₹120 on orders above ₹1200',
  },
  {
    code: 'ABCDEFGHI3',
    type: 'percent',
    value: 10,
    minOrder: 1200,
    maxDiscount: 120,
    label: '₹250 OFF',
    description: 'Upto ₹120 on orders above ₹1200',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    product: PRODUCTS[1],
    selectedOption: PRODUCTS[1].options?.[1],
    quantity: 1,
  },
  {
    product: PRODUCTS[2],
    selectedOption: PRODUCTS[2].options?.[1],
    quantity: 1,
  },
  {
    product: PRODUCTS[3],
    selectedOption: undefined,
    quantity: 1,
  },
  {
    product: PRODUCTS[0],
    selectedOption: PRODUCTS[0].options?.[0],
    quantity: 1,
  },
];

export const DELIVERY_INSTRUCTIONS = [
  "Don't ring the bell",
  "Don't call",
  'Leave order with guard',
] as const;
