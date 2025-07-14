import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { 
  User, 
  Crown, 
  Settings, 
  Star, 
  Download, 
  Globe,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight
} from 'lucide-react-native';

export default function ProfileScreen() {
  const [isPremium, setIsPremium] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoTranslate, setAutoTranslate] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);

  const handleUpgrade = () => {
    Alert.alert(
      'Upgrade to Premium',
      'Premium Benefits:\n\n• Unlimited translations\n• Advanced grammar analysis\n• Offline translation mode\n• Priority support\n• No advertisements\n• Export translation history\n\nSpecial Launch Price: Only €2.99/month\n(Usually €9.99/month)',
      [
        { text: 'Maybe Later', style: 'cancel' },
        { 
          text: 'Subscribe Now', 
          onPress: () => {
            setIsPremium(true);
            Alert.alert('Success!', 'You are now a Premium member. Enjoy unlimited translations!');
          }
        }
      ]
    );
  };

  const handleManageSubscription = () => {
    Alert.alert(
      'Manage Subscription',
      'Current Plan: Premium Monthly\nNext billing: January 15, 2025\nAmount: €2.99',
      [
        { text: 'Cancel Subscription', style: 'destructive' },
        { text: 'Change Plan' },
        { text: 'Close', style: 'cancel' }
      ]
    );
  };

  const handleLanguageSettings = () => {
    Alert.alert('Language Settings', 'Choose your preferred app language and default translation languages');
  };

  const handleOfflineLanguages = () => {
    if (!isPremium) {
      handleUpgrade();
      return;
    }
    Alert.alert('Offline Languages', 'Download language packs for offline translation');
  };

  const handleSupport = () => {
    Alert.alert('Support', 'Contact our support team for help with the app');
  };

  const handlePrivacy = () => {
    Alert.alert('Privacy Policy', 'View our privacy policy and data handling practices');
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => {} }
      ]
    );
  };

  const renderMenuItem = (icon: React.ReactNode, title: string, subtitle?: string, onPress?: () => void, hasSwitch?: boolean, switchValue?: boolean, onSwitchChange?: (value: boolean) => void, switchDisabled?: boolean) => (
    <TouchableOpacity 
      style={styles.menuItem} 
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1.0}
    >
      <View style={styles.menuItemLeft}>
        <View style={styles.iconContainer}>
          {icon}
        </View>
        <View style={styles.menuItemContent}>
          <Text style={styles.menuItemTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuItemSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {hasSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: '#767577', true: '#4dabf7' }}
          thumbColor={switchValue ? '#ffffff' : '#f4f3f4'}
          disabled={switchDisabled}
        />
      ) : (
        onPress && <ChevronRight size={20} color="#8c92ac" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460', '#533a7d']}
        style={styles.gradient}
      >
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }} style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['#4dabf7', '#339af0', '#228be6']}
                style={styles.avatar}
              >
                <User size={40} color="white" />
              </LinearGradient>
            </View>
            
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>John Doe</Text>
              <Text style={styles.userEmail}>john.doe@example.com</Text>
            </View>
            
            {isPremium && (
              <View style={styles.premiumBadge}>
                <Crown size={16} color="#ffd43b" />
                <Text style={styles.premiumText}>Premium</Text>
              </View>
            )}
          </View>

          {/* Subscription Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Subscription</Text>
            
            {!isPremium ? (
              <TouchableOpacity style={styles.upgradeCard} onPress={handleUpgrade}>
                <LinearGradient
                  colors={['#4dabf7', '#339af0', '#228be6']}
                  style={styles.upgradeGradient}
                >
                  <View style={styles.upgradeContent}>
                    <Crown size={24} color="white" />
                    <View style={styles.upgradeText}>
                      <Text style={styles.upgradeTitle}>Upgrade to Premium</Text>
                      <Text style={styles.upgradeSubtitle}>Unlock unlimited translations</Text>
                    </View>
                  </View>
                  <Text style={styles.upgradePrice}>€2.99/month</Text>
                </LinearGradient>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.premiumCard} onPress={handleManageSubscription}>
                <View style={styles.premiumCardContent}>
                  <Crown size={24} color="#ffd43b" />
                  <View style={styles.premiumCardText}>
                    <Text style={styles.premiumCardTitle}>Premium Active</Text>
                    <Text style={styles.premiumCardSubtitle}>Unlimited translations • No ads</Text>
                  </View>
                </View>
                <Text style={styles.manageText}>Manage</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Usage Statistics */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Usage Statistics</Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>1,247</Text>
                <Text style={styles.statLabel}>Translations</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>23</Text>
                <Text style={styles.statLabel}>Languages</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>89</Text>
                <Text style={styles.statLabel}>Favorites</Text>
              </View>
            </View>
          </View>

          {/* Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Settings</Text>
            
            {renderMenuItem(
              <Bell size={20} color="#4dabf7" />,
              'Notifications',
              'Get notified about new features',
              undefined,
              true,
              notifications,
              setNotifications
            )}
            
            {renderMenuItem(
              <Globe size={20} color="#4dabf7" />,
              'Auto-translate',
              'Automatically translate copied text',
              undefined,
              true,
              autoTranslate,
              setAutoTranslate
            )}
            
            {renderMenuItem(
              <Download size={20} color="#4dabf7" />,
              'Offline Mode',
              isPremium ? 'Translate without internet' : 'Premium feature',
              !isPremium ? handleUpgrade : undefined,
              true,
              offlineMode && isPremium,
              isPremium ? setOfflineMode : (val) => { if(val) handleUpgrade() },
              !isPremium
            )}
            
            {renderMenuItem(
              <Globe size={20} color="#4dabf7" />,
              'Language Settings',
              'App language and default translations',
              handleLanguageSettings
            )}
            
            {renderMenuItem(
              <Download size={20} color="#4dabf7" />,
              'Offline Languages',
              'Download language packs',
              handleOfflineLanguages
            )}
          </View>

          {/* Support */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>
            
            {renderMenuItem(
              <Star size={20} color="#4dabf7" />,
              'Rate App',
              'Leave a review on the App Store',
              () => Alert.alert('Rate App', 'Thank you for your feedback!')
            )}
            
            {renderMenuItem(
              <HelpCircle size={20} color="#4dabf7" />,
              'Help & Support',
              'Get help with using the app',
              handleSupport
            )}
            
            {renderMenuItem(
              <Shield size={20} color="#4dabf7" />,
              'Privacy Policy',
              'View our privacy policy',
              handlePrivacy
            )}
          </View>

          {/* Sign Out */}
          <View style={styles.section}>
            {renderMenuItem(
              <LogOut size={20} color="#ff6b6b" />,
              'Sign Out',
              undefined,
              handleSignOut
            )}
          </View>
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Polyglotte Translator v1.0.0</Text>
            <Text style={styles.footerText}>Made with ❤️ for language learners</Text>
          </View>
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
    padding: 20,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    marginRight: 15,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#8c92ac',
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 212, 59, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ffd43b',
  },
  premiumText: {
    color: '#ffd43b',
    fontWeight: '600',
    marginLeft: 5,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  upgradeCard: {
    marginBottom: 10,
  },
  upgradeGradient: {
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  upgradeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  upgradeText: {
    marginLeft: 15,
    flex: 1,
  },
  upgradeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  upgradeSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  upgradePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  premiumCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ffd43b',
  },
  premiumCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  premiumCardText: {
    marginLeft: 15,
  },
  premiumCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  premiumCardSubtitle: {
    fontSize: 14,
    color: '#8c92ac',
  },
  manageText: {
    fontSize: 16,
    color: '#4dabf7',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#8c92ac',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 10,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    marginRight: 15,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#8c92ac',
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 100,
  },
  footerText: {
    fontSize: 14,
    color: '#8c92ac',
    textAlign: 'center',
    marginBottom: 5,
  },
});
