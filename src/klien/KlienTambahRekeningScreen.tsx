import React, { useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/notifikasi/iconBackArrow.png'),
  infoCircle: require('../assets/klien/notifikasi/iconLock.png'),
};

export type WithdrawalAccount = {
  id: string;
  providerId?: string;
  providerName: string;
  providerType?: 'Bank' | 'E-Wallet';
  accountNumber: string;
  holderName: string;
  isPrimary: boolean;
};

type ProviderOption = {
  id: string;
  name: string;
  type: 'Bank' | 'E-Wallet';
};

const PROVIDER_OPTIONS: ProviderOption[] = [
  { id: 'bca', name: 'Bank BCA', type: 'Bank' },
  { id: 'mandiri', name: 'Bank Mandiri', type: 'Bank' },
  { id: 'bri', name: 'Bank BRI', type: 'Bank' },
  { id: 'bni', name: 'Bank BNI', type: 'Bank' },
  { id: 'bsi', name: 'Bank BSI', type: 'Bank' },
  { id: 'gopay', name: 'GoPay Bisnis', type: 'E-Wallet' },
  { id: 'dana', name: 'DANA Bisnis', type: 'E-Wallet' },
  { id: 'ovo', name: 'OVO Bisnis', type: 'E-Wallet' },
];

const COLORS = {
  navyDeep: '#092A40',
  navyText: '#0C2D42',
  blueAccent: '#1A679A',
  eyebrowText: '#58788E',
  infoBg: '#EBF2F7',
  inputBg: '#E9EFF4',
  inputBorder: '#DCE5EC',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#0E2433',
  textSecondary: '#5D6E7B',
  placeholder: '#8B9AA6',
  border: '#E2E9EF',
  dangerRed: '#C92A2A',
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      defaultHolderName?: string;
      onSaved?: (account: WithdrawalAccount) => void;
    };
  };
};

export default function KlienTambahRekeningScreen({ navigation, route }: Props) {
  const defaultHolder =
    route?.params?.defaultHolderName || 'Hendrawan Prasetyo, S.T.';

  const [selectedProvider, setSelectedProvider] = useState<ProviderOption>(
    PROVIDER_OPTIONS[0],
  );
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [holderName, setHolderName] = useState<string>(defaultHolder);
  const [isPrimary, setIsPrimary] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleBackOrCancel = () => {
    if (submitting) return;
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienProfil');
    }
  };

  const handleSelectProvider = (item: ProviderOption) => {
    setSelectedProvider(item);
    setDropdownOpen(false);
  };

  const handleSaveAccount = () => {
    if (submitting) return;

    const cleanNumber = accountNumber.trim();
    const cleanHolder = holderName.trim();

    if (cleanNumber.length < 5) {
      Alert.alert(
        'Nomor Rekening / HP Tidak Valid',
        'Masukkan nomor rekening atau nomor HP e-wallet minimal 5 karakter.',
      );
      return;
    }

    if (!cleanHolder) {
      Alert.alert(
        'Nama Pemilik Akun Kosong',
        'Masukkan nama pemilik akun sesuai penanggung jawab UMKM terdaftar.',
      );
      return;
    }

    setSubmitting(true);

    const newAccount: WithdrawalAccount = {
      id: `${selectedProvider.id}-${Date.now()}`,
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      providerType: selectedProvider.type,
      accountNumber: cleanNumber,
      holderName: cleanHolder,
      isPrimary,
    };

    route?.params?.onSaved?.(newAccount);

    if (navigation?.navigate) {
      navigation.navigate('KlienProfil', { addedAccount: newAccount });
    } else if (navigation?.goBack) {
      navigation.goBack();
    }

    setSubmitting(false);
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBackOrCancel}
          style={s.backBtn}>
          <Image
            source={ASSETS.backArrow}
            style={s.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text numberOfLines={1} style={s.headerTitle}>
          Tambah Rekening & E-Wallet
        </Text>
      </View>

      <KeyboardAvoidingView
        style={s.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.scrollContent}>
          {/* Info Box */}
          <View style={s.infoCard}>
            <View style={s.infoIconRing}>
              <Text style={s.infoIconGlyph}>i</Text>
            </View>
            <Text style={s.infoCardText}>
              Rekening atau e-wallet yang ditambahkan akan digunakan untuk
              pengembalian dana (refund) atau penarikan saldo escrow POLAR.
            </Text>
          </View>

          {/* Form Card */}
          <View style={s.formCard}>
            {/* Bank / Provider */}
            <View style={s.fieldGroup}>
              <Text style={s.label}>
                Bank / Provider <Text style={s.requiredAsterisk}>*</Text>
              </Text>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setDropdownOpen(true)}
                style={s.dropdownField}>
                <View style={s.dropdownLeft}>
                  <View style={s.bankGlyphBox}>
                    <View style={s.bankRoof} />
                    <View style={s.bankPillarsRow}>
                      <View style={s.bankPillar} />
                      <View style={s.bankPillar} />
                      <View style={s.bankPillar} />
                    </View>
                    <View style={s.bankBase} />
                  </View>
                  <Text style={s.dropdownValueText}>
                    {selectedProvider.name}
                  </Text>
                </View>

                <Text style={s.chevronDownText}>⌄</Text>
              </TouchableOpacity>
            </View>

            {/* Nomor Rekening / Nomor HP */}
            <View style={s.fieldGroup}>
              <Text style={s.label}>
                Nomor Rekening / Nomor HP{' '}
                <Text style={s.requiredAsterisk}>*</Text>
              </Text>

              <TextInput
                value={accountNumber}
                onChangeText={setAccountNumber}
                placeholder="Masukkan nomor rekening atau nomor HP"
                placeholderTextColor={COLORS.placeholder}
                keyboardType="phone-pad"
                style={s.inputBox}
              />

              <Text style={s.helperText}>
                Pastikan nomor sesuai dengan buku tabungan atau akun e-wallet
                aktif.
              </Text>
            </View>

            {/* Nama Pemilik Akun */}
            <View style={s.fieldGroup}>
              <Text style={s.label}>
                Nama Pemilik Akun <Text style={s.requiredAsterisk}>*</Text>
              </Text>

              <TextInput
                value={holderName}
                onChangeText={setHolderName}
                placeholder="Masukkan nama pemilik akun"
                placeholderTextColor={COLORS.placeholder}
                style={s.inputBox}
              />

              <Text style={s.helperText}>
                Harus sesuai dengan nama penanggung jawab UMKM terdaftar.
              </Text>
            </View>

            {/* Jadikan sebagai rekening utama */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setIsPrimary(prev => !prev)}
              style={s.primaryCheckboxRow}>
              <Text style={s.primaryCheckboxLabel}>
                Jadikan sebagai rekening utama
              </Text>

              <View
                style={[s.checkboxBox, isPrimary && s.checkboxBoxChecked]}>
                {isPrimary && <Text style={s.checkmarkText}>✓</Text>}
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Action Bar */}
      <View style={s.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.85}
          disabled={submitting}
          onPress={handleBackOrCancel}
          style={s.cancelBtn}>
          <Text style={s.cancelBtnText}>Batal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.88}
          disabled={submitting}
          onPress={handleSaveAccount}
          style={s.saveBtn}>
          <Text style={s.saveBtnText}>Simpan Rekening</Text>
        </TouchableOpacity>
      </View>

      {/* Provider Selector Modal */}
      <Modal
        visible={dropdownOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDropdownOpen(false)}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setDropdownOpen(false)}
          style={s.pickerBackdrop}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {}}
            style={s.pickerCard}>
            <Text style={s.pickerTitle}>Pilih Bank / Provider</Text>

            <ScrollView style={s.pickerList}>
              {PROVIDER_OPTIONS.map(item => {
                const active = item.id === selectedProvider.id;
                return (
                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={0.8}
                    onPress={() => handleSelectProvider(item)}
                    style={[s.pickerItem, active && s.pickerItemActive]}>
                    <View>
                      <Text style={s.pickerItemName}>{item.name}</Text>
                      <Text style={s.pickerItemType}>{item.type}</Text>
                    </View>
                    {active && <Text style={s.pickerActiveCheck}>✓</Text>}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },

  header: {
    paddingTop: Platform.OS === 'android' ? 72 : 34,
    paddingBottom: 18,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.textPrimary,
  },
  headerTitle: {
    flex: 1,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '800',
    color: COLORS.navyText,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
    gap: 16,
  },

  infoCard: {
    backgroundColor: COLORS.infoBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE6EE',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoIconRing: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.blueAccent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  infoIconGlyph: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.blueAccent,
    lineHeight: 14,
  },
  infoCardText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    gap: 18,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navyText,
  },
  requiredAsterisk: {
    color: COLORS.dangerRed,
    fontWeight: '800',
  },

  dropdownField: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  bankGlyphBox: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.navyText,
  },
  bankPillarsRow: {
    flexDirection: 'row',
    gap: 2.5,
    marginTop: 1.5,
    marginBottom: 1.5,
  },
  bankPillar: {
    width: 2.2,
    height: 6,
    backgroundColor: COLORS.navyText,
  },
  bankBase: {
    width: 16,
    height: 2,
    backgroundColor: COLORS.navyText,
    borderRadius: 1,
  },
  dropdownValueText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  chevronDownText: {
    fontSize: 20,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginTop: -4,
  },

  inputBox: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    paddingHorizontal: 14,
    fontSize: 14.5,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  helperText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },

  primaryCheckboxRow: {
    paddingTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  primaryCheckboxLabel: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navyText,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#9FB0BD',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: COLORS.navyDeep,
    borderColor: COLORS.navyDeep,
  },
  checkmarkText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 15,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 18 : 14,
    flexDirection: 'row',
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navyText,
  },
  saveBtn: {
    flex: 1.35,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },

  pickerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(9, 42, 64, 0.45)',
    justifyContent: 'flex-end',
  },
  pickerCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 18,
    maxHeight: '65%',
  },
  pickerTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.navyText,
    marginBottom: 12,
  },
  pickerList: {
    flexGrow: 0,
  },
  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    backgroundColor: COLORS.bgPage,
  },
  pickerItemActive: {
    backgroundColor: COLORS.infoBg,
  },
  pickerItemName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navyText,
  },
  pickerItemType: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  pickerActiveCheck: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.blueAccent,
  },
});