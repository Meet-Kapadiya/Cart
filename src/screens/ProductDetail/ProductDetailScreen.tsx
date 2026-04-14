import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DiscountBadge from '../../components/common/DiscountBadge';
import QuantityStepper from '../../components/common/QuantityStepper';
import ProductCard from '../../components/product/ProductCard';
import { PRODUCTS, SIMILAR_PRODUCTS } from '../../services/dummyData';
import { useCartStore } from '../../store/cartStore';
import { Product, RootStackParamList } from '../../types';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

const { width: SW } = Dimensions.get('window');
const PRODUCT = PRODUCTS[0];

type Nav = NativeStackNavigationProp<RootStackParamList, 'ProductDetail'>;

interface OptionsSheetProps {
  product: Product;
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const OptionsSheet: React.FC<OptionsSheetProps> = ({ product, visible, onClose, onConfirm }) => {
  const addItem = useCartStore(s => s.addItem);
  const updateQuantity = useCartStore(s => s.updateQuantity);
  const items = useCartStore(s => s.items);
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} onPress={onClose} activeOpacity={1} />
      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, Spacing.lg) }]}>
        <Text style={styles.sheetTitle}>{product.title}</Text>
        <Text style={styles.sheetSubtitle}>{product.subtitle ?? product.title}</Text>


        {product.options?.map(opt => {
          const cartItem = items.find(
            i => i.product.id === product.id && i.selectedOption?.id === opt.id,
          );
          const inCart = !!cartItem;

          return (
            <View key={opt.id} style={styles.optionRow}>
              <View>
                <Image source={{ uri: product.image }} style={styles.optionImage} resizeMode="contain" />
                {opt.quantity && (
                  <View style={styles.qtyBadge}>
                    <Text style={styles.qtyBadgeText}>{opt.quantity}</Text>
                  </View>
                )}
              </View>

              <View style={styles.optionDetails}>
                <Text style={styles.optionLabel}>{opt.label}</Text>
                <View style={styles.optionPriceRow}>
                  <Text style={styles.optionPrice}>₹{opt.price}</Text>
                  {opt.mrp > opt.price && (
                    <Text style={styles.optionMrp}>₹{opt.mrp}</Text>
                  )}
                </View>
              </View>


              {inCart ? (
                <QuantityStepper
                  quantity={cartItem!.quantity}
                  onDecrement={() => updateQuantity(product.id, cartItem!.quantity - 1)}
                  onIncrement={() => addItem(product, opt)}
                />
              ) : (
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() => { addItem(product, opt); }}>
                  <Text style={styles.addBtnText}>Add</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}

        <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
          <Text style={styles.confirmBtnText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const ProductDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const [activeImage, setActiveImage] = useState(0);
  const [showOptions, setShowOptions] = useState(false);

  const addItem = useCartStore(s => s.addItem);
  const updateQuantity = useCartStore(s => s.updateQuantity);
  const items = useCartStore(s => s.items);
  const cartItem = items.find(i => i.product.id === PRODUCT.id);

  const images = PRODUCT.images ?? [PRODUCT.image];
  const hasOptions = PRODUCT.options && PRODUCT.options.length > 1;
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.safe, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="chevron-left" size={26} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{PRODUCT.title}</Text>
        <TouchableOpacity style={styles.shareBtn}>
          <Icon name="share-variant-outline" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.carouselCard}>
          <View style={styles.discountBadgePos}>
            <DiscountBadge percent={PRODUCT.discountPercent} />
          </View>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={e =>
              setActiveImage(Math.round(e.nativeEvent.contentOffset.x / SW))
            }
            scrollEventThrottle={16}>
            {images.map((img, idx) => (
              <Image key={idx} source={{ uri: img }} style={styles.productImage} resizeMode="contain" />
            ))}
          </ScrollView>

          <View style={styles.dots}>
            {images.map((_, i) => (
              <View key={i} style={[styles.dot, i === activeImage && styles.dotActive]} />
            ))}
          </View>
        </View>


        <View style={styles.infoCard}>
          <Text style={styles.brand}>{PRODUCT.brand}</Text>
          <Text style={styles.title}>{PRODUCT.title}</Text>
          {PRODUCT.subtitle && <Text style={styles.subtitle}>{PRODUCT.subtitle}</Text>}
          <Text style={styles.weight}>{PRODUCT.weight}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{PRODUCT.price}</Text>
            <Text style={styles.mrp}>₹{PRODUCT.mrp}</Text>
            {hasOptions && (
              <TouchableOpacity
                style={styles.optionsChip}
                onPress={() => setShowOptions(true)}>
                <Text style={styles.optionsChipText}>
                  {PRODUCT.options!.length} options ∨
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {!hasOptions && (
            cartItem ? (
              <QuantityStepper
                quantity={cartItem.quantity}
                onDecrement={() => updateQuantity(PRODUCT.id, cartItem.quantity - 1)}
                onIncrement={() => addItem(PRODUCT)}
                filled
              />
            ) : (
              <TouchableOpacity
                style={styles.mainAddBtn}
                onPress={() => addItem(PRODUCT)}>
                <Text style={styles.mainAddBtnText}>Add to Cart</Text>
              </TouchableOpacity>
            )
          )}
        </View>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Similiar product</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {SIMILAR_PRODUCTS.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ScrollView>
        </View>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{PRODUCT.description}</Text>
        </View>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customers also bought</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {SIMILAR_PRODUCTS.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      <OptionsSheet
        product={PRODUCT}
        visible={showOptions}
        onClose={() => setShowOptions(false)}
        onConfirm={() => { setShowOptions(false); navigation.navigate('Cart'); }}
      />
    </View>
  );
};

export default ProductDetailScreen;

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
    fontSize: Typography.xl,
    fontWeight: Typography.medium,
    color: Colors.textPrimary,
    marginHorizontal: Spacing.sm,
  },
  shareBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },

  carouselCard: {
    backgroundColor: Colors.white,
    marginBottom: Spacing.sm,
  },
  discountBadgePos: {
    position: 'absolute',
    top: Spacing.lg,
    left: Spacing.lg,
    zIndex: 10,
  },
  productImage: {
    width: SW,
    height: 260,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: 5,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  dotActive: {
    backgroundColor: Colors.primary,
    width: 10,
  },

  infoCard: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  brand: { fontSize: Typography.base, color: Colors.textMuted, marginBottom: 3 },
  title: {
    fontSize: Typography['3xl'],
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    lineHeight: 24,
  },
  subtitle: {
    fontSize: Typography.xl,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  weight: { fontSize: Typography.lg, color: Colors.textMuted, marginTop: Spacing.sm },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  price: { fontSize: Typography['3xl'], fontWeight: Typography.bold, color: Colors.textPrimary },
  mrp: { fontSize: Typography.lg, color: Colors.textMuted, textDecorationLine: 'line-through' },
  optionsChip: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    marginLeft: 'auto',
  },
  optionsChipText: { color: Colors.primary, fontSize: Typography.base, fontWeight: Typography.semibold },
  mainAddBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  mainAddBtnText: { color: Colors.white, fontSize: Typography.lg, fontWeight: Typography.bold },

  section: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.lg,
  },
  sheetTitle: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  sheetSubtitle: {
    fontSize: Typography.lg,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  optionImage: { width: 60, height: 60, borderRadius: Radius.sm },
  qtyBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: Colors.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBadgeText: { color: Colors.white, fontSize: Typography.xs, fontWeight: Typography.bold },
  optionDetails: { flex: 1 },
  optionLabel: { fontSize: Typography.base, color: Colors.textMuted, marginBottom: 3 },
  optionPriceRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  optionPrice: { fontSize: Typography.xl, fontWeight: Typography.bold, color: Colors.textPrimary },
  optionMrp: { fontSize: Typography.base, color: Colors.textMuted, textDecorationLine: 'line-through' },
  addBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
  },
  addBtnText: { color: Colors.white, fontSize: Typography.base, fontWeight: Typography.bold },
  confirmBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  confirmBtnText: { color: Colors.white, fontSize: Typography.xl, fontWeight: Typography.bold },
});
