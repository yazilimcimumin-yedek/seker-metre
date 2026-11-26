import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useRouter, useLocalSearchParams, Stack, useFocusEffect } from 'expo-router';
import { categories } from '../data/foodData';
import { getFoodsByCategory, getFavoriteIds, toggleFavoriteFood } from '../data/storageHelper';

const GI_FILTERS = [
  { id: 'all', label: 'Tümü' },
  { id: 'low', label: 'Düşük Gİ (≤55)' },
  { id: 'medium', label: 'Orta Gİ (56-69)' },
  { id: 'high', label: 'Yüksek Gİ (70+)' },
];

export default function CategoryScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { categoryId } = params;

  const [foods, setFoods] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [giFilter, setGiFilter] = useState('all');
  const category = categories.find(cat => cat.id === categoryId);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const loadFoods = async () => {
        const [loadedFoods, favs] = await Promise.all([
          getFoodsByCategory(categoryId),
          getFavoriteIds(),
        ]);
        if (active) {
          setFoods(loadedFoods);
          setFavoriteIds(favs);
        }
      };
      loadFoods();
      return () => {
        active = false;
      };
    }, [categoryId])
  );

  const handleToggleFavorite = async (foodId) => {
    const result = await toggleFavoriteFood(foodId);
    setFavoriteIds(result.favoriteIds);
  };

  const filteredFoods = foods.filter((food) => {
    if (giFilter === 'low') return food.glisemik_indeks <= 55;
    if (giFilter === 'medium') return food.glisemik_indeks >= 56 && food.glisemik_indeks <= 69;
    if (giFilter === 'high') return food.glisemik_indeks >= 70;
    return true;
  });

  const getStatusColor = (durum) => {
    switch (durum) {
      case 'cok_uygun':
        return '#4CAF50';
      case 'uygun':
        return '#8BC34A';
      case 'sinirli':
        return '#FFC107';
      case 'uygun_degil':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const getStatusIcon = (durum) => {
    switch (durum) {
      case 'cok_uygun':
        return '✅';
      case 'uygun':
        return '✓';
      case 'sinirli':
        return '⚠️';
      case 'uygun_degil':
        return '⛔';
      default:
        return '';
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: category?.name || 'Kategori',
          headerStyle: {
            backgroundColor: '#4CAF50',
          },
          headerTintColor: '#fff',
        }}
      />
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />
        
        {/* Kategori Header */}
        <View style={[styles.categoryHeader, { backgroundColor: category?.color }]}>
          <Text style={styles.categoryIcon}>{category?.icon}</Text>
          <Text style={styles.categoryTitle}>{category?.name}</Text>
          <Text style={styles.itemCount}>{filteredFoods.length} / {foods.length} Ürün</Text>
        </View>

        {/* Gİ Filtre Çipleri */}
        <View style={styles.filterWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScroll}
          >
            {GI_FILTERS.map((filter) => {
              const active = giFilter === filter.id;
              return (
                <TouchableOpacity
                  key={filter.id}
                  style={[styles.filterChip, active && styles.filterChipActive]}
                  onPress={() => setGiFilter(filter.id)}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.filterText, active && styles.filterTextActive]}>
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Gıda Listesi */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {filteredFoods.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>Bu Gİ aralığında ürün bulunamadı.</Text>
            </View>
          ) : (
            filteredFoods.map((food) => {
              const isFav = favoriteIds.includes(food.id);
              return (
                <TouchableOpacity
                  key={food.id}
                  style={styles.foodCard}
                  onPress={() => router.push({
                    pathname: '/detail',
                    params: { foodId: food.id }
                  })}
                  activeOpacity={0.7}
                >
                  <View style={styles.foodHeader}>
                    <View style={styles.foodTitleContainer}>
                      <Text style={styles.foodName}>{food.isim}</Text>
                      <Text style={styles.foodPortion}>{food.porsiyon}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleToggleFavorite(food.id)}
                      style={styles.favButton}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Text style={styles.favIcon}>{isFav ? '❤️' : '🤍'}</Text>
                    </TouchableOpacity>
                    <Text style={styles.statusIcon}>{getStatusIcon(food.durum)}</Text>
                  </View>

                  <View style={styles.foodInfo}>
                    <View style={styles.infoItem}>
                      <Text style={styles.infoLabel}>Şeker</Text>
                      <Text style={styles.infoValue}>{food.seker_orani}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.infoItem}>
                      <Text style={styles.infoLabel}>Gİ</Text>
                      <Text style={styles.infoValue}>{food.glisemik_indeks}</Text>
                    </View>
                  </View>

                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(food.durum) }]}>
                    <Text style={styles.statusText}>{food.durum_text}</Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}

          <View style={styles.bottomPadding} />
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  categoryHeader: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  categoryIcon: {
    fontSize: 36,
    marginBottom: 6,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemCount: {
    fontSize: 13,
    color: '#666',
  },
  filterWrapper: {
    paddingTop: 12,
    paddingBottom: 4,
  },
  filterScroll: {
    paddingHorizontal: 15,
  },
  filterChip: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  filterChipActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  filterText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 15,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#777',
  },
  favButton: {
    marginLeft: 8,
    padding: 2,
  },
  favIcon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 12,
  },
  foodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  foodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  foodTitleContainer: {
    flex: 1,
  },
  foodName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  foodPortion: {
    fontSize: 13,
    color: '#999',
  },
  statusIcon: {
    fontSize: 24,
    marginLeft: 10,
  },
  foodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0F0F0',
    marginBottom: 12,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 30,
    backgroundColor: '#E0E0E0',
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomPadding: {
    height: 20,
  },
});
