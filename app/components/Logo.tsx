import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const Logo = () => {
  return (
    <View style={styles.logoContainer}>
      <LinearGradient
        colors={['#3b82f6', '#a855f7']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.logoGlow}
      >
        <View style={styles.book}>
          <View style={styles.leftPage}>
            <Text style={styles.logoText}>A</Text>
          </View>
          <View style={styles.rightPage}>
            <Text style={styles.logoText}>あ</Text>
          </View>
          <View style={styles.bookSpine} />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 10,
  },
  logoGlow: {
    borderRadius: 22,
    padding: 3,
  },
  book: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: 'rgba(28, 37, 64, 0.75)',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  leftPage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255, 255, 255, 0.15)',
  },
  rightPage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookSpine: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    transform: [{ translateX: -2 }],
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(255, 255, 255, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});

export default Logo;
