import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';

const SettingsScreen: React.FC = () => {
  const { state } = useOrders();
  const { signOut, state: authState } = useAuth();

  const handleExportData = () => {
    Alert.alert(
      'صادرات داده‌ها',
      'آیا می‌خواهید تمام سفارشات را به صورت فایل JSON صادر کنید؟',
      [
        { text: 'لغو', style: 'cancel' },
        { text: 'صادرات', onPress: () => {
          // In a real app, you would implement actual export functionality
          Alert.alert('موفقیت', 'داده‌ها آماده صادرات هستند');
        }}
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'پاک کردن تمام داده‌ها',
      'آیا مطمئن هستید که می‌خواهید تمام سفارشات را حذف کنید؟ این عمل قابل بازگشت نیست.',
      [
        { text: 'لغو', style: 'cancel' },
        { text: 'پاک کردن', style: 'destructive', onPress: () => {
          // In a real app, you would implement actual clear functionality
          Alert.alert('موفقیت', 'تمام داده‌ها پاک شدند');
        }}
      ]
    );
  };

  const handleContactSupport = () => {
    Alert.alert(
      'پشتیبانی',
      'برای دریافت پشتیبانی با ما تماس بگیرید',
      [
        { text: 'لغو', style: 'cancel' },
        { text: 'تماس', onPress: () => {
          Linking.openURL('tel:+989123456789');
        }}
      ]
    );
  };

  const handleRateApp = () => {
    Alert.alert(
      'امتیازدهی',
      'لطفاً به برنامه ما امتیاز دهید',
      [
        { text: 'بعداً', style: 'cancel' },
        { text: 'امتیاز', onPress: () => {
          // In a real app, you would open the app store
          Alert.alert('متشکریم', 'از امتیاز شما متشکریم');
        }}
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'خروج از حساب',
      'آیا مطمئن هستید که می‌خواهید از حساب کاربری خود خارج شوید؟',
      [
        { text: 'لغو', style: 'cancel' },
        { text: 'خروج', style: 'destructive', onPress: signOut }
      ]
    );
  };

  const settingsItems = [
    {
      id: 'stats',
      title: 'آمار کلی',
      icon: 'bar-chart-outline',
      color: '#6366f1',
      onPress: () => {},
    },
    {
      id: 'export',
      title: 'صادرات داده‌ها',
      icon: 'download-outline',
      color: '#10b981',
      onPress: handleExportData,
    },
    {
      id: 'backup',
      title: 'پشتیبان‌گیری',
      icon: 'cloud-upload-outline',
      color: '#f59e0b',
      onPress: () => Alert.alert('اطلاع', 'این قابلیت به زودی اضافه خواهد شد'),
    },
    {
      id: 'notifications',
      title: 'اعلان‌ها',
      icon: 'notifications-outline',
      color: '#8b5cf6',
      onPress: () => Alert.alert('اطلاع', 'این قابلیت به زودی اضافه خواهد شد'),
    },
    {
      id: 'theme',
      title: 'تم برنامه',
      icon: 'color-palette-outline',
      color: '#ec4899',
      onPress: () => Alert.alert('اطلاع', 'این قابلیت به زودی اضافه خواهد شد'),
    },
    {
      id: 'language',
      title: 'زبان برنامه',
      icon: 'language-outline',
      color: '#06b6d4',
      onPress: () => Alert.alert('اطلاع', 'این قابلیت به زودی اضافه خواهد شد'),
    },
    {
      id: 'support',
      title: 'پشتیبانی',
      icon: 'help-circle-outline',
      color: '#ef4444',
      onPress: handleContactSupport,
    },
    {
      id: 'rate',
      title: 'امتیازدهی',
      icon: 'star-outline',
      color: '#f59e0b',
      onPress: handleRateApp,
    },
    {
      id: 'clear',
      title: 'پاک کردن تمام داده‌ها',
      icon: 'trash-outline',
      color: '#ef4444',
      onPress: handleClearData,
    },
    {
      id: 'logout',
      title: 'خروج از حساب',
      icon: 'log-out-outline',
      color: '#ef4444',
      onPress: handleLogout,
    },
  ];

  const renderStatsCard = () => {
    const totalRevenue = state.orders.reduce((sum, order) => sum + order.final_price, 0);
    const pendingOrders = state.orders.filter(order => order.status === 'pending').length;
    const deliveredOrders = state.orders.filter(order => order.status === 'delivered').length;
    const totalOrders = state.orders.length;

    return (
      <View style={styles.statsCard}>
        <LinearGradient
          colors={['#6366f1', '#8b5cf6']}
          style={styles.statsGradient}
        >
          <Text style={styles.statsTitle}>آمار کلی</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{totalOrders}</Text>
              <Text style={styles.statLabel}>کل سفارشات</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{pendingOrders}</Text>
              <Text style={styles.statLabel}>در انتظار</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{deliveredOrders}</Text>
              <Text style={styles.statLabel}>تحویل شده</Text>
            </View>
          </View>
          <View style={styles.revenueContainer}>
            <Text style={styles.revenueLabel}>کل درآمد:</Text>
            <Text style={styles.revenueValue}>
              {totalRevenue.toLocaleString('fa-IR')} تومان
            </Text>
          </View>
        </LinearGradient>
      </View>
    );
  };

  const renderSettingsItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={styles.settingsItem}
      onPress={item.onPress}
    >
      <View style={styles.settingsItemLeft}>
        <View style={[styles.settingsIcon, { backgroundColor: item.color + '20' }]}>
          <Ionicons name={item.icon as any} size={24} color={item.color} />
        </View>
        <Text style={styles.settingsTitle}>{item.title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {renderStatsCard()}
      
      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>عمومی</Text>
        {settingsItems.slice(0, 6).map(renderSettingsItem)}
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>پشتیبانی</Text>
        {settingsItems.slice(6, 8).map(renderSettingsItem)}
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>خطرناک</Text>
        {settingsItems.slice(8).map(renderSettingsItem)}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>نسخه 1.0.0</Text>
        <Text style={styles.footerText}>مدیریت سفارشات اینستاگرام</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  statsCard: {
    margin: 20,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statsGradient: {
    padding: 24,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#e0e7ff',
    textAlign: 'center',
  },
  revenueContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
  },
  revenueLabel: {
    fontSize: 16,
    color: '#e0e7ff',
    marginBottom: 4,
  },
  revenueValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  settingsSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 12,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingsIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingsTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 4,
  },
});

export default SettingsScreen;
