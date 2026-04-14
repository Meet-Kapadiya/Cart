# Aforro — Cart Flow

A production-quality React Native implementation of the **Aforro Cart Flow**, built to exactly match the provided Figma design.

---

## 📱 Screens

| Screen | Description |
|--------|-------------|
| **Product Detail** | Product images carousel, description, similar products, variant options bottom sheet |
| **Review Cart** | Full cart with all states (see below) |
| **Payment** | Payment method selection + order summary |
| **Order Confirmation** | Animated success screen |

### Cart Screen States (all implemented)
- ✅ **Normal** — items list, savings banner, warning banner, price breakdown
- ✅ **Out of stock item** — red banner, delete button, similar item suggestions
- ✅ **No address** — "Where would you like us to deliver?" with Add Address CTA
- ✅ **Not serviceable** — red "Location is not serviceable" with greyed Proceed button
- ✅ **Not logged in** — "Login to proceed" sheet + "Login to continue" CTA
- ✅ **No coupon** — collapsed coupon row with chevron
- ✅ **Coupon applied** — applied state, saving message, cashback banner
- ✅ **Delivery fee** — free/paid/unknown (--) states based on address

---

## 🚀 Setup

### Prerequisites
- Node.js ≥ 18
- React Native CLI environment set up ([guide](https://reactnative.dev/docs/environment-setup))
- For iOS: Xcode + CocoaPods
- For Android: Android Studio + SDK

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/aforro.git
cd aforro

# 2. Install JS dependencies
npm install

# 3. iOS only — install pods
cd ios && pod install && cd ..

# 4. Run
npm run android    # Android
npm run ios        # iOS
```

### Start Metro bundler separately (optional)
```bash
npm start
```

---

## 🏗️ Architecture

```
src/
├── types/
│   └── index.ts              # All TypeScript interfaces & types
│
├── utils/
│   ├── theme.ts              # Design tokens: colors, spacing, typography, shadows
│   └── priceCalculator.ts    # Pure functions: calculateCart, formatPrice, applyCoupon
│
├── services/
│   └── dummyData.ts          # Static product/address/coupon data
│
├── store/
│   └── cartStore.ts          # Zustand store: cart, coupon, address, auth, instructions
│
├── navigation/
│   └── index.tsx             # React Navigation stack
│
├── components/
│   ├── common/
│   │   ├── DiscountBadge.tsx   # Teal "52% OFF" badge
│   │   └── QuantityStepper.tsx # Outlined & filled variants
│   │
│   ├── product/
│   │   └── ProductCard.tsx     # Horizontal scroll card with Add/Options CTA
│   │
│   └── cart/
│       ├── CartItemRow.tsx       # In-stock row + OutOfStockCard
│       ├── CouponSection.tsx     # Horizontal coupon cards with Apply/Applied states
│       ├── PriceSummarySection.tsx # Dynamic price breakdown
│       ├── DeliveryInstructions.tsx # Chip selectors + free text input
│       └── CancellationPolicy.tsx
│
└── screens/
    ├── ProductDetail/
    │   └── ProductDetailScreen.tsx  # Carousel, similar products, options sheet
    ├── Cart/
    │   └── CartScreen.tsx           # Full Review Cart with all states
    ├── Payment/
    │   └── PaymentScreen.tsx        # Payment method + summary
    └── OrderConfirmation/
        └── OrderConfirmationScreen.tsx # Animated success
```

---

## 🧠 State Management

**Zustand** is used as the single state management solution. Chosen for:
- Zero boilerplate compared to Redux
- No context wrapping needed
- Selector-based re-renders (performance)
- TypeScript-native

The single `cartStore.ts` manages:

```
cartStore {
  items[]              ← CartItem[]
  coupon               ← Coupon | null
  couponError          ← string | null
  selectedAddress      ← Address | null
  isLoggedIn           ← boolean
  deliveryInstructions ← DeliveryInstruction[]
  customInstruction    ← string
}
```

---

## 💰 Business Logic

All pricing is **dynamically computed** — zero hardcoded totals.

```ts
calculateCart(items, coupon, hasAddress) → PriceSummary {
  itemTotal        // sum of (price × qty)
  itemSaved        // sum of (mrp - price) × qty
  couponDiscount   // applied via type: 'flat' | 'percent'
  deliveryFee      // 0 if total ≥ ₹199, ₹25 if not, null if no address
  platformFee      // flat ₹5
  totalPayable     // final amount (null if no address)
  totalSaved       // itemSaved + couponDiscount + deliveryWaived
}
```

---

## 🎨 Design System

Colors extracted directly from Figma PDF:

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#3D8C40` | Buttons, steppers, badges |
| `savingsBg` | `#E0F7F7` | Savings banner background |
| `savingsText` | `#007B7B` | Savings banner text |
| `discountBg` | `#1A6B6B` | "52% OFF" badge |
| `warningBg` | `#FFF8E7` | Delay warning banner |
| `outOfStockBg` | `#FFF0F0` | Out of stock card |

---

## 🧪 Coupons to Test

| Code | Type | Value | Min Order |
|------|------|-------|-----------|
| `ABCDEFGHI` | Flat | ₹250 off | ₹100 |
| `ABCDEFGHI2` | Percent | 10% (max ₹120) | ₹1200 |
| `ABCDEFGHI3` | Percent | 10% (max ₹120) | ₹1200 |

---

## 📦 Tech Stack

| Concern | Library | Version |
|---------|---------|---------|
| Framework | React Native CLI | 0.73.6 |
| Language | TypeScript | 5.0.4 |
| Navigation | React Navigation | 6.x |
| State | Zustand | 4.5.x |
| Styling | StyleSheet API | built-in |

---

## 🔄 Flow Diagram

```
ProductDetail
    ↓ (Add to cart)
Review Cart ←──────────────────────────┐
    ↓ (Proceed)                        │
  [Auth check] → Login (if needed) ────┘
    ↓
  [Address check] → Add Address
    ↓
  [Serviceability check]
    ↓
Payment
    ↓ (Pay Now)
Order Confirmation
```

---

## 📝 Notes

- Product images use Unsplash URLs for demo purposes — replace with your CDN in production
- The dummy address `addr_2` (Work) is marked `isServiceable: false` to demo that state
- Toggle `isLoggedIn` in the store to demo the login gate
- All amounts are in Indian Rupees (₹), formatted with `en-IN` locale
