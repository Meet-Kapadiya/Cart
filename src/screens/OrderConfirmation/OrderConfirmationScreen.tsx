import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'OrderConfirmation'>;

const OrderConfirmationScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const clearCart = useCartStore(s => s.clearCart);
  const selectedAddress = useCartStore(s => s.selectedAddress);

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    clearCart();
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 80,
        friction: 6,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [clearCart, fadeAnim, scaleAnim]);

  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />

      <View style={styles.container}>
        
        <Animated.View style={[styles.iconCircle, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.checkmark}>✓</Text>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
          <Text style={styles.title}>Order Placed!</Text>
          <Text style={styles.orderId}>Order #{route.params.orderId}</Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Delivering to</Text>
            <Text style={styles.infoValue}>
              {selectedAddress?.label ?? 'Home'}
            </Text>
            <Text style={styles.infoAddress}>
              {selectedAddress?.fullAddress ?? ''}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.infoLabel}>Estimated delivery</Text>
            <Text style={styles.deliveryTime}>
              ⚡ {selectedAddress?.deliveryTime ?? '30-60 mins'}
            </Text>
          </View>

          <Text style={styles.savingMsg}>
            🎉 You saved on this order!
          </Text>
        </Animated.View>
      </View>

      
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, Spacing['2xl']) }]}>
        <TouchableOpacity
          style={styles.trackBtn}
          onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.trackBtnText}>Track Order</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => navigation.navigate('ProductDetail', { productId: 1 })}>
          <Text style={styles.continueBtnText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.primary },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing['2xl'],
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing['2xl'],
  },
  checkmark: { fontSize: 52, color: Colors.primary },
  title: {
    fontSize: 32,
    fontWeight: Typography.bold,
    color: Colors.white,
    marginBottom: Spacing.xs,
  },
  orderId: {
    fontSize: Typography.xl,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Spacing['2xl'],
  },
  infoCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing['2xl'],
    width: '100%',
    marginBottom: Spacing.xl,
  },
  infoLabel: {
    fontSize: Typography.base,
    color: Colors.textMuted,
    marginBottom: 3,
  },
  infoValue: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  infoAddress: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
    lineHeight: 18,
  },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: Spacing.md },
  deliveryTime: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.primary,
  },
  savingMsg: {
    fontSize: Typography.lg,
    color: Colors.white,
    opacity: 0.9,
  },

  footer: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  trackBtn: {
    backgroundColor: Colors.white,
    borderRadius: Radius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  trackBtnText: {
    color: Colors.primary,
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
  },
  continueBtn: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: Radius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  continueBtnText: {
    color: Colors.white,
    fontSize: Typography.xl,
    fontWeight: Typography.semibold,
  },
});

export default OrderConfirmationScreen;
