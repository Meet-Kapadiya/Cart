import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { DeliveryInstruction } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';
import { DELIVERY_INSTRUCTIONS } from '../../services/dummyData';

const INSTRUCTION_ICONS: Record<string, string> = {
  "Don't ring the bell": 'bell-off-outline',
  "Don't call": 'phone-off-outline',
  'Leave order with guard': 'account-outline',
};

const DeliveryInstructions: React.FC = () => {
  const deliveryInstructions = useCartStore(s => s.deliveryInstructions);
  const customInstruction = useCartStore(s => s.customInstruction);
  const toggleInstruction = useCartStore(s => s.toggleInstruction);
  const setCustomInstruction = useCartStore(s => s.setCustomInstruction);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery instructions</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {DELIVERY_INSTRUCTIONS.map(instruction => {
          const active = deliveryInstructions.includes(instruction as DeliveryInstruction);
          const iconName = INSTRUCTION_ICONS[instruction] ?? 'information-outline';
          return (
            <TouchableOpacity
              key={instruction}
              onPress={() => toggleInstruction(instruction as DeliveryInstruction)}
              style={[styles.chip, active && styles.chipActive]}
              activeOpacity={0.8}>
              <Icon
                name={iconName}
                size={13}
                color={active ? Colors.primary : Colors.textSecondary}
              />
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {instruction}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <TextInput
        style={styles.input}
        placeholder="Type in any other instructions..."
        placeholderTextColor={Colors.textMuted}
        value={customInstruction}
        onChangeText={setCustomInstruction}
        multiline
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  title: {
    fontSize: Typography.lg,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  chipScroll: {
    marginBottom: Spacing.md,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    marginRight: Spacing.sm,
    backgroundColor: Colors.white,
  },
  chipActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  chipText: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  input: {
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    paddingTop: Spacing.md,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    minHeight: 36,
  },
});

export default DeliveryInstructions;
