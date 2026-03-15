import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import api from '../services/api';

export default function ProductDetailScreen({ route }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setItem(res.data));
  }, [id]);

  if (!item) return <ActivityIndicator style={{flex:1}} />;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.images?.[0] || item.thumbnail }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>R$ {item.price} ({item.discountPercentage}% de desconto)</Text>
        <Text style={styles.desc}>{item.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 300, resizeMode: 'contain' },
  info: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  price: { fontSize: 18, color: 'green', marginVertical: 10 },
  desc: { fontSize: 16, lineHeight: 24 }
});