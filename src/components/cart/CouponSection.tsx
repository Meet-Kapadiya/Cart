import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useCartStore } from '../../store/cartStore';
import { COUPONS } from '../../services/dummyData';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

const CouponSection: React.FC = () => {
  const coupon = useCartStore(s => s.coupon);
  const applyCoupon = useCartStore(s => s.applyCoupon);
  const removeCoupon = useCartStore(s => s.removeCoupon);

  const handleApply = (code: string) => {
    if (coupon?.code === code) {
      removeCoupon();
    } else {
      applyCoupon(code);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Icon name="tag-outline" size={16} color={Colors.primary} />
        <Text style={styles.headerText}>Top coupons for you</Text>
        <Icon name="tag-outline" size={16} color={Colors.primary} />
      </View>

      {/* Coupon Cards */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {COUPONS.map((c, idx) => {
          const isApplied = coupon?.code === c.code;
          return (
            <View key={idx} style={[styles.couponCard, isApplied && styles.couponCardApplied]}>
              <View style={[styles.amountBadge, isApplied && styles.amountBadgeApplied]}>
                <Text style={styles.amountText}>{c.label}</Text>
                <Text style={styles.amountOff}>OFF</Text>
              </View>
              <Text style={styles.couponDesc}>{c.description}</Text>
              <Text style={styles.couponCode}>{c.code}</Text>
              <TouchableOpacity
                onPress={() => handleApply(c.code)}
                style={[styles.applyBtn, isApplied && styles.appliedBtn]}
                activeOpacity={0.8}>
                {isApplied ? (
                  <Text style={styles.appliedText}>✓ APPLIED</Text>
                ) : (
                  <Text style={styles.applyText}>APPLY</Text>
                )}
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>

      {/* Saving message */}
      {coupon && (
        <Text style={styles.savingMsg}>
          🎉 You are <Text style={styles.savingBold}>saving ₹{coupon.value}</Text> with this coupon 🎉
        </Text>
      )}

      {/* View more */}
      <TouchableOpacity style={styles.viewMore}>
        <Text style={styles.viewMoreText}>View more coupons and offers</Text>
        <Icon name="chevron-right" size={18} color={Colors.textMuted} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  headerText: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },

  scrollContent: { paddingHorizontal: Spacing.lg },

  couponCard: {
    width: 130,
    marginRight: Spacing.md,
    padding: Spacing.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  couponCardApplied: {
    borderColor: Colors.orange,
  },
  amountBadge: {
    backgroundColor: Colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  amountBadgeApplied: {
    backgroundColor: Colors.orange,
  },
  amountText: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    lineHeight: 15,
  },
  amountOff: {
    color: Colors.white,
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    lineHeight: 13,
  },
  couponDesc: {
    fontSize: Typography.xs,
    color: Colors.outOfStockText,
    textAlign: 'center',
    lineHeight: 14,
    marginBottom: Spacing.xs,
  },
  couponCode: {
    fontSize: Typography.sm,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    letterSpacing: 0.5,
  },
  applyBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radius.xs,
  },
  appliedBtn: {
    backgroundColor: Colors.orange,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.lg,
  },
  applyText: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.bold,
  },
  appliedText: {
    fontSize: Typography.sm,
    color: Colors.white,
    fontWeight: Typography.bold,
  },
  savingMsg: {
    textAlign: 'center',
    fontSize: Typography.base,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  savingBold: {
    fontWeight: Typography.bold,
    color: Colors.primary,
  },
  viewMore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    marginTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  viewMoreText: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
  },
});

export default CouponSection;
