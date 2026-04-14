import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { calculateCart } from '../../utils/priceCalculator';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';
import { SIMILAR_PRODUCTS } from '../../services/dummyData';

import CartItemRow, { OutOfStockCard } from '../../components/cart/CartItemRow';
import CouponSection from '../../components/cart/CouponSection';
import PriceSummarySection from '../../components/cart/PriceSummarySection';
import DeliveryInstructions from '../../components/cart/DeliveryInstructions';
import CancellationPolicy from '../../components/cart/CancellationPolicy';
import ProductCard from '../../components/product/ProductCard';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

const SavingsBanner = ({ amount }: { amount: number }) => (
  <View style={styles.savingsBanner}>
    <Text style={styles.savingsText}>
      You are saving ₹{amount} with this order!
    </Text>
  </View>
);

const WarningBanner = () => (
  <View style={styles.warningBanner}>
    <Icon name="alert" size={16} color={Colors.warningIcon} />
    <Text style={styles.warningText}>
      Your order might be delayed due to high demand{'\n'}Your order might be
      delayed due to high demand
    </Text>
  </View>
);

const CashbackBanner = () => (
  <View style={styles.cashbackRow}>
    <View style={styles.cashbackIconCircle}>
      <Icon name="cash" size={22} color={Colors.primary} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.cashbackText}>Yay! You've received a cashback of ₹200</Text>
      <Text style={styles.cashbackSub}>The cashback will be added in your Aforro wallet</Text>
    </View>
  </View>
);

const NudgeBanner = () => (
  <View style={styles.cashbackRow}>
    <View style={styles.cashbackIconCircle}>
      <Icon name="cash" size={22} color={Colors.primary} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.cashbackText}>Add items worth ₹45 more to get 1% cashback</Text>
      <Text style={styles.cashbackSub}>No coupon needed</Text>
    </View>
  </View>
);

const DidYouForget = () => (
  <View style={styles.didYouForget}>
    <Text style={styles.sectionTitle}>Did you forget?</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
      {SIMILAR_PRODUCTS.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </ScrollView>
  </View>
);

interface BottomBarProps {
  isLoggedIn: boolean;
  hasAddress: boolean;
  isServiceable: boolean;
  totalPayable: number | null;
  totalSaved: number;
  addressLabel?: string;
  addressLine?: string;
  bottomInset: number;
  onProceed: () => void;
  onAddAddress: () => void;
  onLogin: () => void;
  onChangeAddress: () => void;
}

const BottomBar: React.FC<BottomBarProps> = ({
  isLoggedIn,
  hasAddress,
  isServiceable,
  totalPayable,
  totalSaved,
  addressLabel,
  addressLine,
  bottomInset,
  onProceed,
  onAddAddress,
  onLogin,
  onChangeAddress,
}) => {
  const barStyle = [styles.bottomBar, { paddingBottom: Math.max(bottomInset, Spacing.lg) }];

  if (!hasAddress) {
    return (
      <View style={barStyle}>
        <View style={styles.noAddressRow}>
          <Icon name="map-marker" size={20} color={Colors.primary} />
          <Text style={styles.noAddressText}>Where would you like us to deliver?</Text>
        </View>
        <TouchableOpacity style={styles.greenBtn} onPress={onAddAddress}>
          <Text style={styles.greenBtnText}>Add address</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!isServiceable) {
    return (
      <View style={barStyle}>
        <View style={styles.addressRowNS}>
          <View style={styles.addressLeft}>
            <Icon name="map-marker" size={20} color={Colors.primary} />
            <View>
              <Text style={styles.notServiceableText}>Location is not serviceable</Text>
              <Text style={styles.addressLineTxt} numberOfLines={1}>{addressLine}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={onChangeAddress}>
            <Text style={styles.changeText}>Change</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.proceedRow}>
          <View>
            <Text style={styles.toPayLabel}>To Pay</Text>
            <Text style={styles.toPayAmount}>₹{totalPayable ?? '--'}</Text>
          </View>
          <TouchableOpacity style={[styles.proceedBtn, styles.proceedBtnDisabled]} disabled>
            <Text style={styles.proceedBtnText}>Proceed</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!isLoggedIn) {
    return (
      <View style={barStyle}>
        <View style={styles.addressRowFull}>
          <View style={styles.addressLeft}>
            <Icon name="map-marker" size={20} color={Colors.primary} />
            <View>
              <Text style={styles.deliverToText}>
                Deliver to <Text style={styles.deliverToBold}>{addressLabel}</Text>
              </Text>
              <Text style={styles.addressLineTxt} numberOfLines={1}>{addressLine}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={onChangeAddress}>
            <Text style={styles.changeText}>Change</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.proceedRow}>
          <View>
            <Text style={styles.toPayLabel}>To Pay</Text>
            <Text style={styles.toPayAmount}>₹{totalPayable ?? '--'}</Text>
          </View>
          <TouchableOpacity style={styles.proceedBtn} onPress={onLogin}>
            <Text style={styles.proceedBtnText}>Login to continue</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={barStyle}>
      <View style={styles.addressRowFull}>
        <View style={styles.addressLeft}>
          <Icon name="map-marker" size={20} color={Colors.primary} />
          <View>
            <Text style={styles.deliverToText}>
              Deliver in{' '}
              <Text style={styles.deliverToBold}>30-60 mins ⚡</Text>
            </Text>
            <Text style={styles.addressLineTxt} numberOfLines={1}>
              {addressLabel} | {addressLine}
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={onChangeAddress}>
          <Text style={styles.changeText}>Change</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.proceedRow}>
        <View>
          <Text style={styles.toPayLabel}>To Pay</Text>
          <Text style={styles.toPayAmount}>₹{totalPayable ?? '--'}</Text>
        </View>
        <TouchableOpacity style={styles.proceedBtn} onPress={onProceed}>
          <Text style={styles.proceedBtnText}>Proceed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const CartScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();

  const items = useCartStore(s => s.items);
  const coupon = useCartStore(s => s.coupon);
  const selectedAddress = useCartStore(s => s.selectedAddress);
  const isLoggedIn = useCartStore(s => s.isLoggedIn);
  const setLoggedIn = useCartStore(s => s.setLoggedIn);

  const hasAddress = !!selectedAddress;
  const isServiceable = selectedAddress?.isServiceable ?? false;

  const pricing = useMemo(
    () => calculateCart(items, coupon, hasAddress && isServiceable),
    [items, coupon, hasAddress, isServiceable],
  );

  const inStockItems = items.filter(i => i.product.inStock);
  const outOfStockItems = items.filter(i => !i.product.inStock);
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="chevron-left" size={26} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Cart</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        
        {pricing.totalSaved > 0 && <SavingsBanner amount={pricing.totalSaved} />}

        
        <WarningBanner />

        
        {inStockItems.length > 0 && (
          <View style={styles.itemsCard}>
            {inStockItems.map(item => (
              <CartItemRow key={item.product.id} item={item} />
            ))}
          </View>
        )}

        
        {outOfStockItems.map(item => (
          <OutOfStockCard key={item.product.id} item={item} />
        ))}

        
        <DidYouForget />

        {/* Coupon section */}
        <CouponSection />

        {/* Post-coupon banner: cashback receipt or nudge */}
        {coupon ? <CashbackBanner /> : <NudgeBanner />}

        
        <DeliveryInstructions />

        
        <PriceSummarySection pricing={pricing} itemCount={inStockItems.length} />

        
        <CancellationPolicy />

        
        <View style={{ height: 130 }} />
      </ScrollView>

      
      {!isLoggedIn && (
        <View style={styles.loginPrompt}>
          <Text style={styles.loginTitle}>Login to proceed</Text>
          <Text style={styles.loginSub}>Log in or sign up to proceed with your order</Text>
          <TouchableOpacity style={styles.greenBtn} onPress={() => setLoggedIn(true)}>
            <Text style={styles.greenBtnText}>Login</Text>
          </TouchableOpacity>
        </View>
      )}

      <BottomBar
        isLoggedIn={isLoggedIn}
        hasAddress={hasAddress}
        isServiceable={isServiceable}
        totalPayable={pricing.totalPayable}
        totalSaved={pricing.totalSaved}
        addressLabel={selectedAddress?.label}
        addressLine={selectedAddress?.fullAddress}
        bottomInset={insets.bottom}
        onProceed={() => navigation.navigate('Payment')}
        onAddAddress={() => {}}
        onLogin={() => setLoggedIn(true)}
        onChangeAddress={() => {}}
      />
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: Typography['2xl'],
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },

  scroll: { flex: 1 },
  scrollContent: { paddingTop: Spacing.sm },

  savingsBanner: {
    backgroundColor: Colors.savingsBg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  savingsText: {
    color: Colors.savingsText,
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
  },
  warningBanner: {
    flexDirection: 'row',
    backgroundColor: Colors.warningBg,
    borderWidth: 1,
    borderColor: Colors.warningBorder,
    borderRadius: Radius.md,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    gap: Spacing.sm,
    alignItems: 'center',
  },
  warningText: {
    flex: 1,
    fontSize: Typography.xs,
    color: Colors.warningText,
    lineHeight: 16,
  },

  itemsCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },

  didYouForget: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    paddingLeft: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  horizontalScroll: {},

  cashbackRow: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
    alignItems: 'center',
  },
  cashbackIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cashbackText: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    fontWeight: Typography.medium,
    lineHeight: 18,
  },
  cashbackSub: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.regular,
    marginTop: 2,
  },

  loginPrompt: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  loginTitle: {
    fontSize: Typography['2xl'],
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  loginSub: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.md,
  },

  bottomBar: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    ...Shadow.md,
  },
  noAddressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  noAddressText: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },
  addressRowFull: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  addressRowNS: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  addressLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flex: 1 },
  deliverToText: { fontSize: Typography.base, color: Colors.textSecondary },
  deliverToBold: { fontWeight: Typography.bold, color: Colors.textPrimary },
  addressLineTxt: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    maxWidth: 230,
  },
  changeText: {
    fontSize: Typography.base,
    color: Colors.primary,
    fontWeight: Typography.semibold,
  },
  notServiceableText: {
    fontSize: Typography.base,
    color: Colors.notServiceableText,
    fontWeight: Typography.medium,
  },
  proceedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toPayLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  toPayAmount: {
    fontSize: Typography['3xl'],
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  proceedBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
    minWidth: 120,
    alignItems: 'center',
  },
  proceedBtnDisabled: {
    backgroundColor: Colors.textDisabled,
  },
  proceedBtnText: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
  },
  greenBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  greenBtnText: {
    color: Colors.white,
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
  },
});
