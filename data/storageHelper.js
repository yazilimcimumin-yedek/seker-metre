import AsyncStorage from '@react-native-async-storage/async-storage';
import { foodDatabase } from './foodData';

const STORAGE_KEY = '@seker_metre_custom_foods';
const FAVORITES_KEY = '@seker_metre_favorite_foods';
const SUGAR_TRACKING_KEY = '@seker_metre_sugar_tracking';

// Tüm gıdaları getir (varsayılan + custom)
export const getAllFoods = async () => {
  try {
    const customData = await AsyncStorage.getItem(STORAGE_KEY);
    const customFoods = customData ? JSON.parse(customData) : [];
    return [...foodDatabase, ...customFoods];
  } catch (error) {
    console.error('Veri okuma hatası:', error);
    return foodDatabase;
  }
};

// Kategoriye göre getir
export const getFoodsByCategory = async (kategori) => {
  const allFoods = await getAllFoods();
  return allFoods.filter(item => item.kategori === kategori);
};

// ID'ye göre getir
export const getFoodById = async (id) => {
  const allFoods = await getAllFoods();
  return allFoods.find(item => item.id === id);
};

// Custom gıdaları getir
export const getCustomFoods = async () => {
  try {
    const customData = await AsyncStorage.getItem(STORAGE_KEY);
    return customData ? JSON.parse(customData) : [];
  } catch (error) {
    console.error('Custom veri okuma hatası:', error);
    return [];
  }
};

// Custom gıda ekle
export const addCustomFood = async (food) => {
  try {
    const customFoods = await getCustomFoods();
    customFoods.push(food);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(customFoods));
    return true;
  } catch (error) {
    console.error('Veri kaydetme hatası:', error);
    return false;
  }
};

// Custom gıda sil
export const deleteCustomFood = async (id) => {
  try {
    const customFoods = await getCustomFoods();
    const filtered = customFoods.filter(food => food.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Veri silme hatası:', error);
    return false;
  }
};

// Tüm custom verileri temizle
export const clearCustomFoods = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Veri temizleme hatası:', error);
    return false;
  }
};

// Favori gıda ID'lerini getir
export const getFavoriteIds = async () => {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Favori okuma hatası:', error);
    return [];
  }
};

// Favori durumunu değiştir (ekle/çıkar) ve güncel listeyi döndür
export const toggleFavoriteFood = async (foodId) => {
  try {
    const current = await getFavoriteIds();
    const exists = current.includes(foodId);
    const updated = exists
      ? current.filter((id) => id !== foodId)
      : [...current, foodId];
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return { isFavorite: !exists, favoriteIds: updated };
  } catch (error) {
    console.error('Favori güncelleme hatası:', error);
    return { isFavorite: false, favoriteIds: [] };
  }
};

// Favori gıda nesnelerini getir
export const getFavoriteFoods = async () => {
  const [allFoods, favIds] = await Promise.all([getAllFoods(), getFavoriteIds()]);
  return allFoods.filter((food) => favIds.includes(food.id));
};

// Bugünün kan şekeri özetini getir
export const getTodaySugarSummary = async () => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const raw = await AsyncStorage.getItem(SUGAR_TRACKING_KEY);
    if (!raw) return { count: 0, average: null };
    const parsed = JSON.parse(raw);
    const todayEntry = parsed.find((d) => d.date === today);
    if (!todayEntry || !todayEntry.measurements) {
      return { count: 0, average: null };
    }
    const values = Object.values(todayEntry.measurements);
    if (values.length === 0) return { count: 0, average: null };
    const average = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    return { count: values.length, average };
  } catch (error) {
    console.error('Özet okuma hatası:', error);
    return { count: 0, average: null };
  }
};
