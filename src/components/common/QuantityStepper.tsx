import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Typography, Radius } from '../../utils/theme';

interface QuantityStepperProps {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  filled?: boolean;
}

const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  onDecrement,
  onIncrement,
  filled = false,
}) => {
  if (filled) {
    return (
      <View style={styles.filledContainer}>
        <TouchableOpacity onPress={onDecrement} style={styles.filledBtn} activeOpacity={0.7}>
          <Text style={styles.filledBtnText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.filledQty}>{quantity}</Text>
        <TouchableOpacity onPress={onIncrement} style={styles.filledBtn} activeOpacity={0.7}>
          <Text style={styles.filledBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.outlineContainer}>
      <TouchableOpacity onPress={onDecrement} style={styles.outlineBtn} activeOpacity={0.7}>
        <Text style={styles.outlineBtnText}>−</Text>
      </TouchableOpacity>
      <Text style={styles.outlineQty}>{quantity}</Text>
      <TouchableOpacity onPress={onIncrement} style={styles.outlineBtn} activeOpacity={0.7}>
        <Text style={styles.outlineBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  outlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  outlineBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    fontSize: Typography['2xl'],
    color: Colors.primary,
    fontWeight: Typography.medium,
    lineHeight: 22,
  },
  outlineQty: {
    width: 28,
    textAlign: 'center',
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },

  filledContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    overflow: 'hidden',
    height: 30,
  },
  filledBtn: {
    width: 28,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filledBtnText: {
    fontSize: Typography.xl,
    color: Colors.white,
    fontWeight: Typography.semibold,
    lineHeight: 22,
  },
  filledQty: {
    width: 24,
    textAlign: 'center',
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.white,
  },
});

export default QuantityStepper;
