import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { 
  Clock, 
  Search, 
  Star, 
  Trash2, 
  Copy,
  Share,
  Volume2 
} from 'lucide-react-native';
import { faker } from '@faker-js/faker';

interface HistoryItem {
  id: string;
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  timestamp: Date;
  isFavorite: boolean;
}

export default function HistoryScreen() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [activeTab, setActiveTab] = useState<'history' | 'favorites'>('history');

  useEffect(() => {
    const generateMockHistory = () => {
      const mockHistory: HistoryItem[] = [];
      const languages = [
        { code: 'en', name: 'English' },
        { code: 'de', name: 'Deutsch' },
        { code: 'es', name: 'Español' },
        { code: 'fr', name: 'Français' },
        { code: 'it', name: 'Italiano' },
        { code: 'uk', name: 'Ukrainian' },
        { code: 'ar', name: 'Arabic' },
      ];

      const commonPhrases: Record<string, Record<string, string>> = {
        greeting: { en: 'Hello, how are you?', de: 'Hallo, wie geht es dir?', es: 'Hola, ¿cómo estás?', fr: 'Bonjour, comment allez-vous?', it: 'Ciao, come stai?', uk: 'Привіт, як справи?', ar: 'مرحبا كيف حالك؟' },
        thanks: { en: 'Thank you very much', de: 'Vielen Dank', es: 'Muchas gracias', fr: 'Merci beaucoup', it: 'Grazie mille', uk: 'Дуже дякую', ar: 'شكرا جزيلا' },
        restaurant: { en: 'Where is the restaurant?', de: 'Wo ist das Restaurant?', es: '¿Dónde está el restaurante?', fr: 'Où est le restaurant?', it: 'Dove è il ristorante?', uk: 'Де знаходиться ресторан?', ar: 'أين المطعم؟' },
        help: { en: 'I need help', de: 'Ich brauche Hilfe', es: 'Necesito ayuda', fr: 'J\'ai besoin d\'aide', it: 'Ho bisogno di aiuto', uk: 'Мені потрібна допомога', ar: 'أحتاج مساعدة' },
      };
      
      const phraseKeys = Object.keys(commonPhrases);

      for (let i = 0; i < 20; i++) {
        const phraseKey = faker.helpers.arrayElement(phraseKeys);
        const phraseSet = commonPhrases[phraseKey];
        const sourceLang = faker.helpers.arrayElement(languages);
        const targetLang = faker.helpers.arrayElement(languages.filter(l => l.code !== sourceLang.code));
        
        const item: HistoryItem = {
          id: faker.string.uuid(),
          sourceText: phraseSet[sourceLang.code] || phraseSet['en'],
          translatedText: phraseSet[targetLang.code] || phraseSet['de'],
          sourceLanguage: sourceLang.name,
          targetLanguage: targetLang.name,
          timestamp: faker.date.recent({ days: 30 }),
          isFavorite: faker.datatype.boolean(),
        };

        mockHistory.push(item);
      }

      mockHistory.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
      setHistory(mockHistory);
    };

    generateMockHistory();
  }, []);

  const favorites = useMemo(() => history.filter(item => item.isFavorite), [history]);

  const toggleFavorite = (id: string) => {
    setHistory(prev => 
      prev.map(item => 
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    Alert.alert(
      'Delete Translation',
      'Are you sure you want to delete this translation?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            setHistory(prev => prev.filter(item => item.id !== id));
          }
        }
      ]
    );
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };

  const renderHistoryItem = (item: HistoryItem) => (
    <View key={item.id} style={styles.historyItem}>
      <View style={styles.historyHeader}>
        <View style={styles.languageInfo}>
          <Text style={styles.languageText}>
            {item.sourceLanguage} → {item.targetLanguage}
          </Text>
          <Text style={styles.timestamp}>{formatTimestamp(item.timestamp)}</Text>
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(item.id)}
          >
            <Star 
              size={20} 
              color={item.isFavorite ? '#ffd43b' : '#8c92ac'}
              fill={item.isFavorite ? '#ffd43b' : 'none'}
            />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteItem(item.id)}
          >
            <Trash2 size={20} color="#ff6b6b" />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.translationContent}>
        <Text style={styles.sourceText}>{item.sourceText}</Text>
        <Text style={styles.translatedText}>{item.translatedText}</Text>
      </View>
      
      <View style={styles.itemActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Copy size={16} color="#4dabf7" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Share size={16} color="#4dabf7" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Volume2 size={16} color="#4dabf7" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const displayData = activeTab === 'history' ? history : favorites;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460', '#533a7d']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Translation History</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Search size={24} color="#4dabf7" />
          </TouchableOpacity>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'history' && styles.activeTab]}
            onPress={() => setActiveTab('history')}
          >
            <Clock size={20} color={activeTab === 'history' ? '#4dabf7' : '#8c92ac'} />
            <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
              History
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.tab, activeTab === 'favorites' && styles.activeTab]}
            onPress={() => setActiveTab('favorites')}
          >
            <Star size={20} color={activeTab === 'favorites' ? '#4dabf7' : '#8c92ac'} />
            <Text style={[styles.tabText, activeTab === 'favorites' && styles.activeTabText]}>
              Favorites
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 100 }} style={styles.content} showsVerticalScrollIndicator={false}>
          {displayData.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                {activeTab === 'history' 
                  ? 'No translation history yet' 
                  : 'No favorite translations yet'
                }
              </Text>
            </View>
          ) : (
            displayData.map(renderHistoryItem)
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  searchButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 10,
    borderRadius: 25,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
    margin: 20,
    padding: 5,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: 'rgba(77, 171, 247, 0.3)',
  },
  tabText: {
    color: '#8c92ac',
    fontWeight: '600',
    marginLeft: 8,
  },
  activeTabText: {
    color: '#4dabf7',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  historyItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  languageInfo: {
    flex: 1,
  },
  languageText: {
    fontSize: 14,
    color: '#4dabf7',
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
    color: '#8c92ac',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10,
  },
  favoriteButton: {
    padding: 5,
  },
  deleteButton: {
    padding: 5,
  },
  translationContent: {
    marginBottom: 15,
  },
  sourceText: {
    fontSize: 16,
    color: 'white',
    marginBottom: 8,
  },
  translatedText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionButton: {
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#8c92ac',
    textAlign: 'center',
  },
});
