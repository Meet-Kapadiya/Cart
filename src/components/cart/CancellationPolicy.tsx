import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';

const CancellationPolicy: React.FC = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Cancellation policy</Text>
    <Text style={styles.body}>
      You can cancel your order for free within the first 90 seconds. After
      that, a cancellation fee will apply.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  title: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  body: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});

export default CancellationPolicy;
