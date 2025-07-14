import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import * as Clipboard from 'expo-clipboard';
import * as Sharing from 'expo-sharing';
import { 
  ArrowRight, 
  Volume2, 
  Share, 
  Copy, 
  ChevronDown,
  Star,
  Crown,
} from 'lucide-react-native';
import Logo from '../../components/Logo';

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

interface Translation {
  text: string;
  grammaticalContext: string;
  synonyms: string[];
  examples: string[];
}

export default function TranslateScreen() {
  const [sourceLanguage, setSourceLanguage] = useState<Language>(languages[0]);
  const [targetLanguage, setTargetLanguage] = useState<Language>(languages[1]);
  const [inputText, setInputText] = useState('');
  const [translation, setTranslation] = useState<Translation | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [translationCount, setTranslationCount] = useState(0);

  const mockTranslate = async (text: string, from: string, to: string): Promise<Translation> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock translation data
    const translations: Record<string, Translation> = {
      'Guten Morgen': {
        text: 'Доброе утро',
        grammaticalContext: 'interjection',
        synonyms: ['Hallo', 'Hallo zusammen', 'Guten Tag', 'Morgen'],
        examples: ['Guten Morgen! Wie geht es dir?', 'Ich wünsche dir einen guten Morgen.']
      },
      'Hello': {
        text: 'Hallo',
        grammaticalContext: 'interjection',
        synonyms: ['Hi', 'Hey', 'Grüße', 'Servus'],
        examples: ['Hello, how are you?', 'Hello there!']
      },
      'Thank you': {
        text: 'Danke',
        grammaticalContext: 'interjection',
        synonyms: ['Danke schön', 'Vielen Dank', 'Dankeschön'],
        examples: ['Thank you very much', 'Thank you for your help']
      }
    };

    return translations[text] || {
      text: `Translated: ${text}`,
      grammaticalContext: 'noun',
      synonyms: ['synonym1', 'synonym2', 'synonym3'],
      examples: [`Example with ${text}`, `Another example with ${text}`]
    };
  };

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) return;
    
    if (!isPremium && translationCount >= 5) {
      Alert.alert(
        'Translation Limit Reached',
        'You have reached your daily free translation limit. Upgrade to Premium for unlimited translations!',
        [
          { text: 'Maybe Later', style: 'cancel' },
          { text: 'Upgrade Now', onPress: () => handleUpgrade() }
        ]
      );
      return;
    }

    setIsTranslating(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    try {
      const result = await mockTranslate(inputText, sourceLanguage.code, targetLanguage.code);
      setTranslation(result);
      if (!isPremium) {
        setTranslationCount(prev => prev + 1);
      }
    } catch (error) {
      Alert.alert('Translation Error', 'Failed to translate. Please try again.');
    } finally {
      setIsTranslating(false);
    }
  }, [inputText, sourceLanguage, targetLanguage, isPremium, translationCount]);

  const handleUpgrade = () => {
    Alert.alert(
      'Upgrade to Premium',
      'Premium features:\n• Unlimited translations\n• Advanced grammar analysis\n• Offline mode\n• No ads\n\nOnly €2.99/month',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Subscribe', onPress: () => setIsPremium(true) }
      ]
    );
  };

  const handleSpeak = (text: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Speech.speak(text);
  };

  const handleCopy = (text: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Clipboard.setStringAsync(text);
  };

  const handleShare = async (text: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(text);
    }
  };

  useEffect(() => {
    // Simulate default translation on first load
    setInputText('Guten Morgen');
  }, []);

  useEffect(() => {
    if (inputText === 'Guten Morgen') {
        handleTranslate();
    }
  }, [inputText, handleTranslate]);


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#1e3a8a', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef']}
        style={styles.gradient}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Logo />
            <View style={styles.titleContainer}>
              <Text style={styles.title}>Polyglotte</Text>
              <Text style={styles.subtitle}>Translator</Text>
            </View>
            {isPremium && (
              <View style={styles.premiumBadge}>
                <Crown size={16} color="#ffd43b" />
              </View>
            )}
          </View>

          {/* Language Selector */}
          <View style={styles.languageSelector}>
            <View style={styles.languageButton}>
              <Text style={styles.flag}>{sourceLanguage.flag}</Text>
              <Text style={styles.languageName}>{sourceLanguage.name}</Text>
            </View>
            
            <View style={styles.arrowContainer}>
              <ArrowRight size={20} color="white" />
            </View>
            
            <View style={styles.languageButton}>
              <Text style={styles.languageName}>{targetLanguage.name}</Text>
              <ChevronDown size={20} color="white" />
            </View>
          </View>

          {/* Translation Card */}
          <View style={styles.translationCard}>
            <View style={styles.inputSection}>
              <Text style={styles.inputText}>{inputText}</Text>
            </View>

            {translation && (
              <>
                <View style={styles.outputSection}>
                  <Text style={styles.outputText}>{translation.text}</Text>
                  
                  <View style={styles.contextSection}>
                    <Text style={styles.contextLabel}>Grammatical Context</Text>
                    <Text style={styles.contextText}>{translation.grammaticalContext}</Text>
                  </View>
                  
                  <View style={styles.synonymsSection}>
                    <Text style={styles.synonymsLabel}>Synonyms</Text>
                    <View style={styles.synonymsContainer}>
                      {translation.synonyms.map((synonym, index) => (
                        <View key={index} style={styles.synonymPill}>
                          <Text style={styles.synonymText}>{synonym}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                  
                  <View style={styles.actionsContainer}>
                    <TouchableOpacity 
                      style={styles.actionButton}
                      onPress={() => handleSpeak(translation.text)}
                    >
                      <Volume2 size={24} color="white" />
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={styles.actionButton}
                      onPress={() => handleShare(translation.text)}
                    >
                      <Share size={24} color="white" />
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={styles.actionButton}
                      onPress={() => handleCopy(translation.text)}
                    >
                      <Copy size={24} color="white" />
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            )}
          </View>

          {/* Usage Indicator for Free Users */}
          {!isPremium && (
            <View style={styles.usageIndicator}>
              <View style={styles.usageBar}>
                <View 
                  style={[
                    styles.usageProgress, 
                    { width: `${(translationCount / 5) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.usageText}>
                {translationCount}/5 free translations today
              </Text>
              <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
                <Star size={16} color="#ffd43b" />
                <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
              </TouchableOpacity>
            </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  titleContainer: {
    flex: 1,
    marginLeft: 15,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: -5,
  },
  subtitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  premiumBadge: {
    backgroundColor: 'rgba(255, 212, 59, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ffd43b',
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  languageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flag: {
    fontSize: 24,
    marginRight: 8,
  },
  languageName: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginRight: 5,
  },
  arrowContainer: {
    paddingHorizontal: 20,
  },
  translationCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 25,
    padding: 25,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputText: {
    fontSize: 32,
    fontWeight: '700',
    color: 'white',
    lineHeight: 40,
    textAlign: 'center',
  },
  outputSection: {
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  outputText: {
    fontSize: 28,
    fontWeight: '600',
    color: 'white',
    marginBottom: 25,
    textAlign: 'center',
    lineHeight: 36,
  },
  contextSection: {
    marginBottom: 20,
  },
  contextLabel: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
    fontWeight: '500',
  },
  contextText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '400',
  },
  synonymsSection: {
    marginBottom: 25,
  },
  synonymsLabel: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 15,
    fontWeight: '500',
  },
  synonymsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  synonymPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  synonymText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  actionButton: {
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  usageIndicator: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 100,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  usageBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    marginBottom: 15,
  },
  usageProgress: {
    height: '100%',
    backgroundColor: '#60a5fa',
    borderRadius: 3,
  },
  usageText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: '500',
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 212, 59, 0.2)',
    borderWidth: 1,
    borderColor: '#ffd43b',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  upgradeButtonText: {
    color: '#ffd43b',
    fontWeight: '600',
    marginLeft: 8,
  },
});
