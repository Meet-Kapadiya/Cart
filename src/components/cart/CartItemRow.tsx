import React, { useCallback } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { CartItem } from '../../types';
import { Colors, Typography, Spacing, Radius } from '../../utils/theme';
import QuantityStepper from '../common/QuantityStepper';
import { useCartStore } from '../../store/cartStore';
import ProductCard from '../product/ProductCard';
import { SIMILAR_PRODUCTS } from '../../services/dummyData';

interface CartItemRowProps {
  item: CartItem;
}

const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const updateQuantity = useCartStore(s => s.updateQuantity);

  const price = item.selectedOption?.price ?? item.product.price;
  const mrp = item.selectedOption?.mrp ?? item.product.mrp;
  const label = item.selectedOption?.label ?? item.product.weight;

  const handleDecrement = useCallback(
    () => updateQuantity(item.product.id, item.quantity - 1),
    [item, updateQuantity],
  );
  const handleIncrement = useCallback(
    () => updateQuantity(item.product.id, item.quantity + 1),
    [item, updateQuantity],
  );

  return (
    <View style={styles.row}>
      <Image
        source={{ uri: item.product.image }}
        style={styles.image}
        resizeMode="contain"
      />
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={2}>
          {item.product.title}
        </Text>
        <Text style={styles.weight}>{label}</Text>
      </View>
      <View style={styles.right}>
        <QuantityStepper
          quantity={item.quantity}
          onDecrement={handleDecrement}
          onIncrement={handleIncrement}
        />
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{price}</Text>
          {mrp > price && (
            <Text style={styles.mrp}>₹{mrp}</Text>
          )}
        </View>
      </View>
    </View>
  );
};

interface OutOfStockCardProps {
  item: CartItem;
}

export const OutOfStockCard: React.FC<OutOfStockCardProps> = ({ item }) => {
  const removeItem = useCartStore(s => s.removeItem);

  return (
    <View style={styles.outOfStockCard}>
      
      <View style={styles.oosHeader}>
        <Text style={styles.oosHeaderText}>This item is out of stock</Text>
      </View>
      
      <View style={styles.oosRow}>
        <Image
          source={{ uri: item.product.image }}
          style={styles.oosImage}
          resizeMode="contain"
        />
        <View style={styles.oosDetails}>
          <Text style={styles.oosTitle} numberOfLines={2}>
            {item.product.title}
          </Text>
          <Text style={styles.oosWeight}>{item.product.weight}</Text>
        </View>
        <TouchableOpacity
          onPress={() => removeItem(item.product.id)}
          style={styles.deleteBtn}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.similarTitle}>Similar items</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.similarScroll}>
        {SIMILAR_PRODUCTS.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </ScrollView>
    </View>
  );
};

export default CartItemRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: Radius.xs,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  details: {
    flex: 1,
    marginHorizontal: Spacing.base,
  },
  title: {
    fontSize: Typography.base,
    fontWeight: Typography.medium,
    color: Colors.textPrimary,
    lineHeight: 17,
    marginBottom: 4,
  },
  weight: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  right: {
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  price: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  mrp: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },

  outOfStockCard: {
    backgroundColor: Colors.white,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  oosHeader: {
    backgroundColor: Colors.outOfStockBg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  oosHeaderText: {
    color: Colors.outOfStockText,
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
  },
  oosRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  oosImage: {
    width: 56,
    height: 56,
    borderRadius: Radius.xs,
    backgroundColor: Colors.background,
    opacity: 0.5,
  },
  oosDetails: { flex: 1, marginHorizontal: Spacing.base, opacity: 0.5 },
  oosTitle: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    lineHeight: 17,
    marginBottom: 3,
  },
  oosWeight: { fontSize: Typography.xs, color: Colors.textMuted },
  deleteBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  deleteText: {
    color: Colors.primary,
    fontSize: Typography.base,
    fontWeight: Typography.medium,
  },
  similarTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  similarScroll: {
    paddingLeft: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
});
