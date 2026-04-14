import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RootStackParamList, PaymentMethod } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { calculateCart, formatPrice, generateOrderId } from '../../utils/priceCalculator';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Payment'>;

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; icon: string; sub?: string }[] = [
  { id: 'card', label: 'Credit / Debit Card', icon: '💳', sub: 'Visa, Mastercard, RuPay' },
  { id: 'upi', label: 'UPI', icon: '📱', sub: 'GPay, PhonePe, Paytm' },
  { id: 'wallet', label: 'Wallet', icon: '👛', sub: 'Paytm, Amazon Pay' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', sub: 'Pay when you receive' },
];

const PaymentScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const [selected, setSelected] = useState<PaymentMethod>('upi');

  const items = useCartStore(s => s.items);
  const coupon = useCartStore(s => s.coupon);
  const selectedAddress = useCartStore(s => s.selectedAddress);

  const pricing = useMemo(
    () => calculateCart(items, coupon, !!selectedAddress?.isServiceable),
    [items, coupon, selectedAddress],
  );

  const handlePay = () => {
    navigation.navigate('OrderConfirmation', {
      orderId: generateOrderId(),
    });
  };

  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="chevron-left" size={26} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          {[
            { label: 'Items total', value: formatPrice(pricing.itemTotal) },
            { label: 'Delivery fee', value: pricing.deliveryFee === 0 ? 'FREE' : formatPrice(pricing.deliveryFee ?? 0) },
            pricing.discount > 0 && { label: 'Discount', value: `−${formatPrice(pricing.discount)}` },
            { label: 'Platform fee', value: formatPrice(pricing.platformFee) },
          ].filter(Boolean).map((row: any, i) => (
            <View key={i} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{row.label}</Text>
              <Text style={styles.summaryValue}>{row.value}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(pricing.totalPayable ?? 0)}</Text>
          </View>
        </View>

        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Choose Payment Method</Text>
          {PAYMENT_OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.id}
              style={styles.paymentRow}
              onPress={() => setSelected(opt.id)}
              activeOpacity={0.8}>
              <View style={[styles.radio, selected === opt.id && styles.radioActive]}>
                {selected === opt.id && <View style={styles.radioDot} />}
              </View>
              <Text style={styles.paymentIcon}>{opt.icon}</Text>
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentLabel}>{opt.label}</Text>
                {opt.sub && <Text style={styles.paymentSub}>{opt.sub}</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, Spacing.xl) }]}>
        <View>
          <Text style={styles.footerLabel}>Total Payable</Text>
          <Text style={styles.footerAmount}>{formatPrice(pricing.totalPayable ?? 0)}</Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
          <Text style={styles.payBtnText}>Pay Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: Typography['2xl'],
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },
  content: { padding: Spacing.lg, gap: Spacing.md },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    ...Shadow.card,
  },
  cardTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  summaryLabel: { fontSize: Typography.lg, color: Colors.textSecondary },
  summaryValue: { fontSize: Typography.lg, color: Colors.textPrimary },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Spacing.md,
    marginTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  totalLabel: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  totalValue: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.primary,
  },

  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    gap: Spacing.md,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: Colors.primary },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  paymentIcon: { fontSize: 22 },
  paymentInfo: { flex: 1 },
  paymentLabel: {
    fontSize: Typography.lg,
    fontWeight: Typography.medium,
    color: Colors.textPrimary,
  },
  paymentSub: { fontSize: Typography.xs, color: Colors.textMuted, marginTop: 2 },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    ...Shadow.md,
  },
  footerLabel: { fontSize: Typography.xs, color: Colors.textMuted },
  footerAmount: {
    fontSize: Typography['4xl'],
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  payBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md,
    borderRadius: Radius.full,
  },
  payBtnText: {
    color: Colors.white,
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
  },
});

export default PaymentScreen;
