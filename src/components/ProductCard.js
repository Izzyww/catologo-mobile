import React from 'react';
import { TouchableOpacity, Image, Text, StyleSheet, Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const ProductCard = ({ product, onPress }) => (
  <TouchableOpacity style={[styles.card, isWeb && styles.cardWeb]} onPress={onPress}>
    <Image source={{ uri: product.images?.[0] || product.thumbnail }} style={[styles.image, isWeb && styles.imageWeb]} />
    <Text style={[styles.title, isWeb && styles.titleWeb]} numberOfLines={1}>{product.title}</Text>
    <Text style={styles.price}>R$ {product.price}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { padding: 10, margin: 5, backgroundColor: '#fff', borderRadius: 8, width: '47%', elevation: 3 },
  cardWeb: { width: '100%', margin: 0 },
  image: { width: '100%', height: 120, borderRadius: 5, resizeMode: 'cover' },
  imageWeb: { height: 100 },
  title: { fontSize: 14, fontWeight: 'bold', marginTop: 5 },
  titleWeb: { fontSize: 12 },
  price: { color: 'green', fontWeight: '600' },
});