import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Languages,
  Play,
  Pause,
  Square
} from 'lucide-react-native';

export default function VoiceScreen() {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAudioPermission, setHasAudioPermission] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [transcription, setTranscription] = useState('');
  const [translation, setTranslation] = useState('');
  const [animatedValue] = useState(new Animated.Value(0));

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    const { status } = await Audio.requestPermissionsAsync();
    setHasAudioPermission(status === 'granted');
  };

  const startRecording = async () => {
    try {
      if (!hasAudioPermission) {
        Alert.alert('Permission Required', 'Please grant microphone access to use voice translation');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(recording);
      setIsRecording(true);
      startAnimation();
    } catch (error) {
      Alert.alert('Error', 'Failed to start recording');
    }
  };

  const stopRecording = async () => {
    if (recording) {
      await recording.stopAndUnloadAsync();
      setRecording(null);
      setIsRecording(false);
      stopAnimation();
      
      // Mock transcription and translation
      const mockTranscription = 'Hello, how are you today?';
      const mockTranslation = 'Hallo, wie geht es dir heute?';
      
      setTranscription(mockTranscription);
      setTranslation(mockTranslation);
    }
  };

  const startAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopAnimation = () => {
    animatedValue.stopAnimation();
    animatedValue.setValue(0);
  };

  const speakTranslation = () => {
    if (translation) {
      Speech.speak(translation, {
        language: 'de-DE',
        onStart: () => setIsPlaying(true),
        onDone: () => setIsPlaying(false),
        onError: () => setIsPlaying(false),
      });
    }
  };

  const stopSpeaking = () => {
    Speech.stop();
    setIsPlaying(false);
  };

  const clearTranslation = () => {
    setTranscription('');
    setTranslation('');
  };

  const animatedStyle = {
    transform: [
      {
        scale: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.2],
        }),
      },
    ],
    opacity: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0.7, 1],
    }),
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460', '#533a7d']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Voice Translation</Text>
            <Text style={styles.subtitle}>Speak and translate instantly</Text>
          </View>

          <View style={styles.languageIndicator}>
            <View style={styles.languageItem}>
              <Text style={styles.languageFlag}>🇺🇸</Text>
              <Text style={styles.languageText}>English</Text>
            </View>
            <Languages size={24} color="#4dabf7" />
            <View style={styles.languageItem}>
              <Text style={styles.languageFlag}>🇩🇪</Text>
              <Text style={styles.languageText}>Deutsch</Text>
            </View>
          </View>

          <View style={styles.microphoneContainer}>
            <Animated.View style={[styles.microphoneWrapper, animatedStyle]}>
              <TouchableOpacity
                style={[
                  styles.microphoneButton,
                  isRecording && styles.microphoneButtonRecording,
                ]}
                onPress={isRecording ? stopRecording : startRecording}
              >
                {isRecording ? (
                  <Square size={40} color="white" />
                ) : (
                  <Mic size={40} color="white" />
                )}
              </TouchableOpacity>
            </Animated.View>
            
            <Text style={styles.microphoneText}>
              {isRecording ? 'Listening...' : 'Tap to speak'}
            </Text>
          </View>

          {transcription && (
            <View style={styles.resultContainer}>
              <View style={styles.transcriptionCard}>
                <Text style={styles.resultLabel}>You said:</Text>
                <Text style={styles.transcriptionText}>{transcription}</Text>
              </View>

              <View style={styles.translationCard}>
                <Text style={styles.resultLabel}>Translation:</Text>
                <Text style={styles.translationText}>{translation}</Text>
                
                <View style={styles.translationActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={isPlaying ? stopSpeaking : speakTranslation}
                  >
                    {isPlaying ? (
                      <Pause size={20} color="#4dabf7" />
                    ) : (
                      <Play size={20} color="#4dabf7" />
                    )}
                    <Text style={styles.actionButtonText}>
                      {isPlaying ? 'Stop' : 'Play'}
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={clearTranslation}
                  >
                    <Square size={20} color="#8c92ac" />
                    <Text style={styles.actionButtonText}>Clear</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}

          <View style={styles.tips}>
            <Text style={styles.tipsTitle}>Tips for better results:</Text>
            <Text style={styles.tipText}>• Speak clearly and at normal pace</Text>
            <Text style={styles.tipText}>• Use in a quiet environment</Text>
            <Text style={styles.tipText}>• Hold device close to your mouth</Text>
          </View>
        </View>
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
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#8c92ac',
  },
  languageIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 40,
  },
  languageItem: {
    alignItems: 'center',
  },
  languageFlag: {
    fontSize: 24,
    marginBottom: 5,
  },
  languageText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  microphoneContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  microphoneWrapper: {
    marginBottom: 20,
  },
  microphoneButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#4dabf7',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4dabf7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 16,
  },
  microphoneButtonRecording: {
    backgroundColor: '#ff6b6b',
  },
  microphoneText: {
    fontSize: 18,
    color: 'white',
    fontWeight: '600',
  },
  resultContainer: {
    marginBottom: 30,
  },
  transcriptionCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  translationCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
  },
  resultLabel: {
    fontSize: 14,
    color: '#8c92ac',
    marginBottom: 10,
  },
  transcriptionText: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
  },
  translationText: {
    fontSize: 18,
    color: 'white',
    fontWeight: '600',
    marginBottom: 20,
    lineHeight: 26,
  },
  translationActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  actionButtonText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: '600',
  },
  tips: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
    marginTop: 'auto',
  },
  tipsTitle: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 14,
    color: '#8c92ac',
    marginBottom: 5,
  },
});
