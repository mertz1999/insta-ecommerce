import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useOrders } from '../context/OrderContext';
import { Order, OrderFormData, OrderStatus, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '../types';

interface EditOrderScreenProps {
  navigation: any;
  route: {
    params: {
      order: Order;
    };
  };
}

const EditOrderScreen: React.FC<EditOrderScreenProps> = ({ navigation, route }) => {
  const { updateOrder, deleteOrder } = useOrders();
  const { order } = route.params;
  const [formData, setFormData] = useState<OrderFormData>({
    customer_name: order.customer_name,
    description: order.description,
    phone_number: order.phone_number,
    email: order.email,
    final_price: order.final_price,
    status: order.status,
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof OrderFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleStatusChange = (status: OrderStatus) => {
    setFormData(prev => ({ ...prev, status }));
  };

  const validateForm = (): boolean => {
    if (!formData.customer_name.trim()) {
      Alert.alert('خطا', 'لطفاً نام مشتری را وارد کنید');
      return false;
    }
    if (!formData.description.trim()) {
      Alert.alert('خطا', 'لطفاً توضیحات سفارش را وارد کنید');
      return false;
    }
    if (!formData.phone_number.trim()) {
      Alert.alert('خطا', 'لطفاً شماره تلفن مشتری را وارد کنید');
      return false;
    }
    if (formData.final_price <= 0) {
      Alert.alert('خطا', 'لطفاً قیمت نهایی سفارش را وارد کنید');
      return false;
    }
    return true;
  };

  const handleUpdate = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await updateOrder(order.id, formData);
      Alert.alert('موفقیت', 'سفارش با موفقیت به‌روزرسانی شد', [
        { text: 'باشه', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('خطا', 'خطا در به‌روزرسانی سفارش');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'حذف سفارش',
      `آیا مطمئن هستید که می‌خواهید سفارش ${order.customer_name} را حذف کنید؟`,
      [
        { text: 'لغو', style: 'cancel' },
        { 
          text: 'حذف', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await deleteOrder(order.id);
              Alert.alert('موفقیت', 'سفارش با موفقیت حذف شد', [
                { text: 'باشه', onPress: () => navigation.navigate('OrdersList') }
              ]);
            } catch (error) {
              Alert.alert('خطا', 'خطا در حذف سفارش');
            }
          }
        },
      ]
    );
  };

  const statusOptions: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          {/* Order Info Header */}
          <View style={styles.orderInfoHeader}>
            <View style={styles.orderInfo}>
              <Text style={styles.orderId}>سفارش #{order.id.slice(-6)}</Text>
            <Text style={styles.orderDate}>
              ایجاد شده در {new Date(order.created_at).toLocaleDateString('fa-IR')}
            </Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: ORDER_STATUS_COLORS[order.status] }]}>
              <Text style={styles.statusBadgeText}>
                {ORDER_STATUS_LABELS[order.status]}
              </Text>
            </View>
          </View>

          {/* Customer Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>نام مشتری *</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder="نام و نام خانوادگی مشتری"
                value={formData.customer_name}
                onChangeText={(value) => handleInputChange('customer_name', value)}
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          {/* Phone Number */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>شماره تلفن *</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="call-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder="شماره تلفن مشتری"
                value={formData.phone_number}
                onChangeText={(value) => handleInputChange('phone_number', value)}
                keyboardType="phone-pad"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>ایمیل (اختیاری)</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder="آدرس ایمیل مشتری"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          {/* Final Price */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>قیمت نهایی (تومان) *</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="cash-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                placeholder="قیمت نهایی سفارش"
                value={formData.final_price.toString()}
                onChangeText={(value) => {
                  const numValue = parseFloat(value) || 0;
                  handleInputChange('final_price', numValue);
                }}
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          {/* Description */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>توضیحات سفارش *</Text>
            <View style={[styles.inputContainer, styles.textAreaContainer]}>
              <Ionicons name="document-text-outline" size={20} color="#6b7280" style={styles.inputIcon} />
              <TextInput
                style={[styles.textInput, styles.textArea]}
                placeholder="توضیحات کامل سفارش و محصولات"
                value={formData.description}
                onChangeText={(value) => handleInputChange('description', value)}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          {/* Status Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>وضعیت سفارش</Text>
            <View style={styles.statusContainer}>
              {statusOptions.map((status) => (
                <TouchableOpacity
                  key={status}
                  style={[
                    styles.statusOption,
                    formData.status === status && styles.statusOptionSelected,
                    { borderColor: ORDER_STATUS_COLORS[status] }
                  ]}
                  onPress={() => handleStatusChange(status)}
                >
                  <View style={[
                    styles.statusIndicator,
                    { backgroundColor: ORDER_STATUS_COLORS[status] }
                  ]} />
                  <Text style={[
                    styles.statusText,
                    formData.status === status && styles.statusTextSelected
                  ]}>
                    {ORDER_STATUS_LABELS[status]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
        >
          <Ionicons name="trash-outline" size={24} color="#ffffff" />
          <Text style={styles.deleteButtonText}>حذف سفارش</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.updateButton}
          onPress={handleUpdate}
          disabled={loading}
        >
          <LinearGradient
            colors={loading ? ['#9ca3af', '#6b7280'] : ['#6366f1', '#8b5cf6']}
            style={styles.updateButtonGradient}
          >
            <Ionicons 
              name={loading ? "hourglass-outline" : "checkmark-circle-outline"} 
              size={24} 
              color="#ffffff" 
            />
            <Text style={styles.updateButtonText}>
              {loading ? 'در حال ذخیره...' : 'به‌روزرسانی'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    padding: 20,
  },
  orderInfoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 14,
    color: '#6b7280',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  textAreaContainer: {
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
    paddingVertical: 12,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    backgroundColor: '#ffffff',
    marginBottom: 8,
  },
  statusOptionSelected: {
    backgroundColor: '#f3f4f6',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  statusTextSelected: {
    color: '#374151',
    fontWeight: '600',
  },
  actionContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    gap: 12,
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  updateButton: {
    flex: 2,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  updateButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  updateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default EditOrderScreen;
