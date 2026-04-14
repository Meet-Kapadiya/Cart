import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../../utils/theme';

interface DiscountBadgeProps {
  percent: number;
}

const DiscountBadge: React.FC<DiscountBadgeProps> = ({ percent }) => (
  <View style={styles.badge}>
    <Text style={styles.percent}>{percent}%</Text>
    <Text style={styles.off}>OFF</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    backgroundColor: Colors.discountBg,
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 4,
    alignItems: 'center',
    minWidth: 36,
  },
  percent: {
    color: Colors.discountText,
    fontSize: Typography.xs,
    fontWeight: Typography.bold,
    lineHeight: 13,
  },
  off: {
    color: Colors.discountText,
    fontSize: Typography.xs,
    fontWeight: Typography.bold,
    lineHeight: 12,
  },
});

export default DiscountBadge;
