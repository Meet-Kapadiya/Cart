import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { PriceSummary } from '../../types';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';
import { formatPrice, amountNeededForFreeDelivery } from '../../utils/priceCalculator';

interface PriceSummaryProps {
  pricing: PriceSummary;
  itemCount: number;
}

interface RowProps {
  icon: string;
  iconColor: string;
  label: string;
  labelBadge?: string;
  value: string | null;
  valueColor?: string;
  labelBold?: boolean;
  valueBold?: boolean;
  subLabel?: string;
  strikeValue?: string;
}

const Row: React.FC<RowProps> = ({
  icon, iconColor, label, labelBadge, value, valueColor,
  labelBold, valueBold, subLabel, strikeValue,
}) => (
  <View style={styles.row}>
    <View style={styles.labelCol}>
      <View style={styles.labelRow}>
        <Icon name={icon} size={14} color={iconColor} style={styles.rowIcon} />
        <Text style={[styles.label, labelBold && styles.bold]}>{label}</Text>
        {labelBadge ? (
          <View style={styles.savedBadge}>
            <Text style={styles.savedBadgeText}>{labelBadge}</Text>
          </View>
        ) : null}
      </View>
      {subLabel ? <Text style={styles.subLabel}>{subLabel}</Text> : null}
    </View>
    <View style={styles.valueCol}>
      {strikeValue ? (
        <Text style={styles.strikeValue}>{strikeValue}</Text>
      ) : null}
      <Text
        style={[
          styles.value,
          valueBold && styles.bold,
          valueColor ? { color: valueColor } : undefined,
        ]}>
        {value ?? '--'}
      </Text>
    </View>
  </View>
);

const PriceSummarySection: React.FC<PriceSummaryProps> = ({ pricing, itemCount }) => {
  const {
    itemTotal, itemSaved, deliveryFee, discount,
    platformFee, totalPayable, totalSaved,
  } = pricing;

  const needForFreeDelivery = amountNeededForFreeDelivery(itemTotal - discount);

  return (
    <View style={styles.container}>
      <Row
        icon="circle-outline"
        iconColor={Colors.textMuted}
        label="Item total"
        labelBadge={itemSaved > 0 ? `Saved ${formatPrice(itemSaved)}` : undefined}
        value={formatPrice(itemTotal)}
      />
      <Row
        icon="circle-outline"
        iconColor={Colors.textMuted}
        label="Delivery fee"
        value={deliveryFee === null ? '--' : deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
        strikeValue={deliveryFee === 0 ? formatPrice(DELIVERY_FEE_AMOUNT) : undefined}
        valueColor={deliveryFee === 0 ? Colors.primary : undefined}
        subLabel={
          deliveryFee === null
            ? 'Add address to get the exact fee'
            : deliveryFee > 0 && needForFreeDelivery > 0
            ? `Add items worth ${formatPrice(needForFreeDelivery)} to get free delivery`
            : undefined
        }
      />
      {discount > 0 && (
        <Row
          icon="circle"
          iconColor={Colors.primary}
          label="Discount"
          value={`−${formatPrice(discount)}`}
          valueColor={Colors.primary}
        />
      )}
      <Row
        icon="tag-outline"
        iconColor={Colors.textMuted}
        label="Platform fee"
        value={formatPrice(platformFee)}
      />

      <View style={styles.divider} />

      <Row
        icon="circle-outline"
        iconColor={Colors.textMuted}
        label="Total payable amount"
        value={totalPayable !== null ? formatPrice(totalPayable) : '--'}
        labelBold
        valueBold
      />

      {totalSaved > 0 && (
        <View style={styles.savingBanner}>
          <Text style={styles.savingText}>
            You are saving {formatPrice(totalSaved)} with this order!
          </Text>
        </View>
      )}
    </View>
  );
};

const DELIVERY_FEE_AMOUNT = 25;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: Spacing.sm,
  },
  labelCol: { flex: 1 },
  labelRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  rowIcon: { marginRight: 6 },
  label: {
    fontSize: Typography.lg,
    color: Colors.textSecondary,
  },
  savedBadge: {
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.full,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  savedBadgeText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: Typography.semibold,
  },
  subLabel: {
    fontSize: Typography.xs,
    color: Colors.outOfStockText,
    marginTop: 2,
    marginLeft: 20,
  },
  valueCol: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  strikeValue: {
    fontSize: Typography.base,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  value: {
    fontSize: Typography.lg,
    color: Colors.textPrimary,
  },
  bold: {
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    fontSize: Typography.xl,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  savingBanner: {
    backgroundColor: Colors.savingsBg,
    marginHorizontal: -Spacing.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  savingText: {
    color: Colors.savingsText,
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
  },
});

export default PriceSummarySection;
