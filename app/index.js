import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Animated
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { categories } from '../data/foodData';
import { getAllFoods, getFavoriteFoods, getTodaySugarSummary } from '../data/storageHelper';

export default function HomeScreen() {
  const router = useRouter();
  const [tapCount, setTapCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [allFoods, setAllFoods] = useState([]);
  const [favoriteFoods, setFavoriteFoods] = useState([]);
  const [sugarSummary, setSugarSummary] = useState({ count: 0, average: null });
  const tapTimeout = useRef(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const loadHomeData = async () => {
        const [foods, favs, summary] = await Promise.all([
          getAllFoods(),
          getFavoriteFoods(),
          getTodaySugarSummary(),
        ]);
        if (active) {
          setAllFoods(foods);
          setFavoriteFoods(favs);
          setSugarSummary(summary);
        }
      };
      loadHomeData();
      return () => {
        active = false;
      };
    }, [])
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? allFoods.filter(
        (f) =>
          f.isim.toLowerCase().includes(normalizedQuery) ||
          f.kategori.toLowerCase().includes(normalizedQuery) ||
          f.glisemik_seviye.toLowerCase().includes(normalizedQuery)
      )
    : [];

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

  // Gizli admin paneli için 5 kez tıklama
  const handleLogoPress = () => {
    const newCount = tapCount + 1;
    setTapCount(newCount);

    // Animasyon efekti
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    if (newCount >= 5) {
      // Admin paneline yönlendir
      router.push('/admin');
      setTapCount(0);
    }

    // 3 saniye içinde 5 kez tıklanmazsa sayacı sıfırla
    if (tapTimeout.current) {
      clearTimeout(tapTimeout.current);
    }
    tapTimeout.current = setTimeout(() => {
      setTapCount(0);
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (tapTimeout.current) {
        clearTimeout(tapTimeout.current);
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4CAF50" />

      {/* Kategoriler */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Gizli Admin Erişimi - Bilgi kartına 5 kez tıkla */}
        <TouchableOpacity 
          style={styles.adminHintCard}
          onPress={handleLogoPress}
          activeOpacity={0.9}
        >
          <Text style={styles.adminHintIcon}>🩺</Text>
          <Text style={styles.adminHintText}>Diyabet Dostu Gıda Rehberi</Text>
        </TouchableOpacity>

        {/* Gıda Arama Çubuğu */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Gıda ara (ör: elma, mercimek, kahve)..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {normalizedQuery.length > 0 ? (
          <View style={styles.searchResultsContainer}>
            <Text style={styles.sectionTitle}>
              Arama Sonuçları ({searchResults.length})
            </Text>
            {searchResults.length === 0 ? (
              <View style={styles.emptySearchCard}>
                <Text style={styles.emptySearchText}>
                  "{searchQuery}" için gıda bulunamadı.
                </Text>
              </View>
            ) : (
              searchResults.map((food) => (
                <TouchableOpacity
                  key={food.id}
                  style={styles.searchResultCard}
                  onPress={() =>
                    router.push({
                      pathname: '/detail',
                      params: { foodId: food.id },
                    })
                  }
                  activeOpacity={0.7}
                >
                  <View style={styles.searchResultInfo}>
                    <Text style={styles.searchResultName}>{food.isim}</Text>
                    <Text style={styles.searchResultMeta}>
                      Şeker: {food.seker_orani} • Gİ: {food.glisemik_indeks} ({food.glisemik_seviye})
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.searchStatusDot,
                      { backgroundColor: getStatusColor(food.durum) },
                    ]}
                  />
                </TouchableOpacity>
              ))
            )}
          </View>
        ) : (
          <>
            {/* Bugünkü Şeker Takibi Özeti */}
            <TouchableOpacity
              style={styles.summaryCard}
              onPress={() => router.push('/sugar-tracking')}
              activeOpacity={0.8}
            >
              <View style={styles.summaryLeft}>
                <Text style={styles.summaryTitle}>📈 Bugünkü Şeker Özeti</Text>
                <Text style={styles.summarySubtitle}>
                  {sugarSummary.count > 0
                    ? `${sugarSummary.count}/6 ölçüm • Ortalama: ${sugarSummary.average} mg/dL`
                    : 'Henüz bugün ölçüm girilmedi — dokunup ekle'}
                </Text>
              </View>
              <Text style={styles.summaryAction}>→</Text>
            </TouchableOpacity>

            {/* Favori Gıdalar */}
            {favoriteFoods.length > 0 && (
              <View style={styles.favoritesSection}>
                <Text style={styles.sectionTitle}>❤️ Favori Gıdalarım</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.favoritesList}
                >
                  {favoriteFoods.map((food) => (
                    <TouchableOpacity
                      key={food.id}
                      style={styles.favoriteChip}
                      onPress={() =>
                        router.push({
                          pathname: '/detail',
                          params: { foodId: food.id },
                        })
                      }
                      activeOpacity={0.75}
                    >
                      <View
                        style={[
                          styles.favoriteDot,
                          { backgroundColor: getStatusColor(food.durum) },
                        ]}
                      />
                      <Text style={styles.favoriteChipName}>{food.isim}</Text>
                      <Text style={styles.favoriteChipGi}>Gİ: {food.glisemik_indeks}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}

            <View style={styles.categoriesContainer}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[styles.categoryCard, { backgroundColor: category.color }]}
                  onPress={() => {
                    if (category.route) {
                      router.push(category.route);
                    } else {
                      router.push({
                        pathname: '/category',
                        params: { categoryId: category.id }
                      });
                    }
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={styles.categoryIcon}>{category.icon}</Text>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <View style={styles.arrow}>
                    <Text style={styles.arrowText}>→</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* Bilgilendirme */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <Text style={styles.infoTitle}>Glisemik İndeks Nedir?</Text>
          <Text style={styles.infoText}>
            Glisemik indeks (Gİ), gıdaların kan şekerini ne kadar hızlı yükselttiğini gösteren bir ölçümdür.
          </Text>
          <View style={styles.infoLevels}>
            <View style={styles.levelItem}>
              <View style={[styles.levelDot, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.levelText}>Düşük (0-55): İdeal</Text>
            </View>
            <View style={styles.levelItem}>
              <View style={[styles.levelDot, { backgroundColor: '#FFC107' }]} />
              <Text style={styles.levelText}>Orta (56-69): Dikkatli</Text>
            </View>
            <View style={styles.levelItem}>
              <View style={[styles.levelDot, { backgroundColor: '#F44336' }]} />
              <Text style={styles.levelText}>Yüksek (70+): Kaçının</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Bu uygulama bilimsel kaynaklara dayalı bilgiler içermektedir.
          </Text>
          <Text style={styles.footerSubtext}>
            Doktorunuzun önerilerini mutlaka takip ediniz.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  adminHintCard: {
    backgroundColor: '#E8F5E9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  adminHintIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  adminHintText: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: '#333',
  },
  clearButton: {
    padding: 6,
  },
  clearButtonText: {
    fontSize: 15,
    color: '#888',
    fontWeight: 'bold',
  },
  searchResultsContainer: {
    marginTop: 15,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  emptySearchCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptySearchText: {
    fontSize: 14,
    color: '#777',
  },
  searchResultCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  searchResultInfo: {
    flex: 1,
  },
  searchResultName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  searchResultMeta: {
    fontSize: 12,
    color: '#666',
  },
  searchStatusDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginLeft: 10,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#E91E63',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  summaryLeft: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginBottom: 3,
  },
  summarySubtitle: {
    fontSize: 12,
    color: '#666',
  },
  summaryAction: {
    fontSize: 18,
    color: '#E91E63',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  favoritesSection: {
    marginTop: 14,
  },
  favoritesList: {
    paddingRight: 10,
  },
  favoriteChip: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  favoriteDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  favoriteChipName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginRight: 6,
  },
  favoriteChipGi: {
    fontSize: 11,
    color: '#666',
  },
  categoriesContainer: {
    marginTop: 16,
    marginBottom: 15,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    fontSize: 36,
    marginRight: 12,
  },
  categoryName: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  arrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    fontSize: 18,
    color: '#333',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    borderLeftWidth: 3,
    borderLeftColor: '#2196F3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  infoIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 12,
  },
  infoLevels: {
    marginTop: 10,
  },
  levelItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  levelText: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    marginBottom: 30,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 5,
  },
  footerSubtext: {
    fontSize: 11,
    color: '#BBB',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
