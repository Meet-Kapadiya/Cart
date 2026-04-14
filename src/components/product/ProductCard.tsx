import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Product, RootStackParamList } from '../../types';
import { Colors, Typography, Spacing, Radius, Shadow } from '../../utils/theme';
import DiscountBadge from '../common/DiscountBadge';
import { useCartStore } from '../../store/cartStore';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const navigation = useNavigation<Nav>();
  const addItem = useCartStore(s => s.addItem);
  const items = useCartStore(s => s.items);
  const cartItem = items.find(i => i.product.id === product.id);
  const inCart = !!cartItem;
  const hasOptions = product.options && product.options.length > 1;

  const handleCardPress = () => {
    if (onPress) {
      onPress();
    } else {
      navigation.navigate('ProductDetail', { productId: product.id });
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleCardPress} activeOpacity={0.9}>
      
      <View style={styles.imageContainer}>
        <DiscountBadge percent={product.discountPercent} />
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      </View>

      
      <View style={styles.info}>
        <Text style={styles.brand} numberOfLines={1}>{product.brand}</Text>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.weight}>{product.weight}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Text style={styles.mrp}>₹{product.mrp}</Text>
        </View>
      </View>

      
      {hasOptions ? (
        <TouchableOpacity style={styles.optionsBtn} activeOpacity={0.8}>
          <Text style={styles.optionsBtnText}>{product.options!.length} options ⌵</Text>
        </TouchableOpacity>
      ) : inCart ? (
        <View style={styles.addedIndicator}>
          <Text style={styles.addedText}>✓ Added</Text>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => addItem(product)}
          activeOpacity={0.8}>
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 140,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    marginRight: Spacing.md,
    overflow: 'hidden',
    ...Shadow.card,
  },
  imageContainer: {
    height: 110,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  image: {
    width: 90,
    height: 90,
  },
  info: {
    padding: Spacing.md,
  },
  brand: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  title: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
    lineHeight: 16,
    marginBottom: 3,
    minHeight: 32,
  },
  weight: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: Spacing.sm,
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
  addBtn: {
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: Radius.sm,
    paddingVertical: 7,
    alignItems: 'center',
  },
  addBtnText: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: Typography.bold,
  },
  optionsBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    paddingVertical: 7,
    alignItems: 'center',
  },
  optionsBtnText: {
    color: Colors.white,
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
  },
  addedIndicator: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    paddingVertical: 7,
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.sm,
  },
  addedText: {
    color: Colors.primary,
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
  },
});

export default ProductCard;
