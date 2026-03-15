import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, View, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import api from '../services/api';
import { ProductCard } from '../components/ProductCard';

export default function ProductListScreen({ route, navigation }) {
  const { gender } = route.params;
  const [products, setProducts] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const categories = gender === 'mens'
      ? ['mens-shirts', 'mens-shoes', 'mens-watches']
      : ['womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches'];

    const fetchData = async () => {
      try {
        const requests = categories.map(cat => api.get(`/products/category/${cat}`));
        const responses = await Promise.all(requests);
        const allProducts = responses.flatMap(res => res.data.products);
        setProducts(allProducts);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [gender]);

  if (loading) return <ActivityIndicator size="large" style={{flex:1}} />;

  const list = products || [];

  if (Platform.OS === 'web') {
    return (
      <ScrollView contentContainerStyle={styles.listWeb}>
        <View style={styles.gridWeb}>
          {list.map((item) => (
            <View key={item.id} style={styles.cardWrapWeb}>
              <ProductCard product={item} onPress={() => navigation.navigate('Details', { id: item.id })} />
            </View>
          ))}
        </View>
      </ScrollView>
    );
  }

  return (
    <FlatList
      data={list}
      numColumns={2}
      renderItem={({ item }) => (
        <ProductCard product={item} onPress={() => navigation.navigate('Details', { id: item.id })} />
      )}
      keyExtractor={item => item.id.toString()}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 5 },
  listWeb: { padding: 8, paddingBottom: 24 },
  gridWeb: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
  cardWrapWeb: { width: 160, padding: 6 },
});