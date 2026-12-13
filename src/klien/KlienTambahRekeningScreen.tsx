import React, { useEffect, useState } from 'react';
import { profileApi } from '../services/profile.api';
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
  backArrow: require('../assets/klien/rekening/iconBackArrow.png'),
  infoCircle: require('../assets/klien/rekening/iconInfoCircle.png'),
  bankBuilding: require('../assets/klien/rekening/iconBankBuilding.png'),
  chevronDown: require('../assets/klien/rekening/iconChevronDown.png'),
  checkSquare: require('../assets/klien/rekening/iconCheckSquare.png'),
};

const PROVIDERS = [
  { id: 'bca', label: 'Bank BCA', type: 'Bank' },
  { id: 'mandiri', label: 'Bank Mandiri', type: 'Bank' },
  { id: 'bri', label: 'Bank BRI', type: 'Bank' },
  { id: 'bni', label: 'Bank BNI', type: 'Bank' },
  { id: 'gopay', label: 'GoPay Bisnis', type: 'E-Wallet' },
  { id: 'ovo', label: 'OVO', type: 'E-Wallet' },
  { id: 'dana', label: 'DANA', type: 'E-Wallet' },
];

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#092A40',
  blueAccent: '#1B689B',
  softBlueBg: '#EEF5FB',
  softBlueBorder: '#D4E4F2',
  redAsterisk: '#E11D48',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  textMuted: '#8FA0AC',
  border: '#E5ECF1',
};

type Props = {
  navigation: any;
  route?: any;
};

export default function KlienTambahRekeningScreen({
  navigation,
  route,
}: Props) {
  const [selectedProviderId, setSelectedProviderId] = useState<string>('bca');
  const [pickerVisible, setPickerVisible] = useState<boolean>(false);
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [accountHolder, setAccountHolder] = useState<string>(
    route?.params?.defaultHolderName || '',
  );
  const [isPrimary, setIsPrimary] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
    if (route?.params?.defaultHolderName) return;
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (mounted && res?.data?.name) setAccountHolder(String(res.data.name));
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [route?.params?.defaultHolderName]);

  const selectedProvider =
    PROVIDERS.find(p => p.id === selectedProviderId) || PROVIDERS[0];

  const handleBackOrCancel = () => {
    if (navigation?.canGoBack && navigation.canGoBack()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienProfil');
    }
  };

  const handleSave = async () => {
    if (saving) return;
    const cleanNumber = accountNumber.trim();
    const cleanHolder = accountHolder.trim();

    if (!cleanNumber) {
      Alert.alert(
        'Data Belum Lengkap',
        'Silakan masukkan nomor rekening atau nomor HP aktif.',
      );
      return;
    }

    if (!cleanHolder) {
      Alert.alert(
        'Data Belum Lengkap',
        'Silakan isi nama pemilik akun sesuai penanggung jawab UMKM.',
      );
      return;
    }

    try {
      setSaving(true);
      await profileApi.updateProfile({
        bank_name: selectedProvider.label,
        bank_account_number: cleanNumber,
        bank_account_holder: cleanHolder,
        is_primary_payment: isPrimary,
      });
    } catch (err: any) {
      Alert.alert('Gagal Menyimpan', err?.message || 'Tidak dapat menyimpan rekening.');
      setSaving(false);
      return;
    } finally {
      setSaving(false);
    }

    const newAccountPayload = {
      id: `${selectedProvider.id}-${Date.now()}`,
      providerId: selectedProvider.id,
      providerName: selectedProvider.label,
      providerType: selectedProvider.type,
      accountNumber: cleanNumber,
      holderName: cleanHolder,
      isPrimary,
    };

    if (route?.params?.onSaved) {
      route.params.onSaved(newAccountPayload);
    }

    Alert.alert(
      'Rekening Tersimpan',
      `${selectedProvider.label} (${cleanNumber}) berhasil ditambahkan${
        isPrimary ? ' sebagai rekening utama' : ''
      }.`,
      [
        {
          text: 'OK',
          onPress: () => {
            if (navigation?.navigate) {
              navigation.navigate('KlienProfil', {
                addedAccount: newAccountPayload,
              });
            } else if (navigation?.canGoBack && navigation.canGoBack()) {
              navigation.goBack();
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top Header */}
      <View style={s.topHeader}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBackOrCancel}
          style={s.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Image
            source={ASSETS.backArrow}
            style={s.backArrowImg}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={s.headerTextCol}>
          <Text style={s.headerTitle}>Tambah Rekening & E-Wallet</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={s.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.scrollContent}>
          {/* Info Banner */}
          <View style={s.infoBanner}>
            <Image
              source={ASSETS.infoCircle}
              style={s.infoCircleImg}
              resizeMode="contain"
            />
            <Text style={s.infoBannerText}>
              Rekening atau e-wallet yang ditambahkan akan digunakan untuk
              pengembalian dana (refund) atau penarikan saldo escrow POLAR.
            </Text>
          </View>

          {/* Main Form Card */}
          <View style={s.formCard}>
            {/* Bank / Provider */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                Bank / Provider <Text style={s.requiredStar}>*</Text>
              </Text>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setPickerVisible(true)}
                style={s.selectField}>
                <View style={s.selectLeftRow}>
                  <Image
                    source={ASSETS.bankBuilding}
                    style={s.bankBuildingImg}
                    resizeMode="contain"
                  />
                  <Text style={s.selectValueText}>
                    {selectedProvider.label}
                  </Text>
                </View>

                <Image
                  source={ASSETS.chevronDown}
                  style={s.chevronDownImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Nomor Rekening / Nomor HP */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                Nomor Rekening / Nomor HP{' '}
                <Text style={s.requiredStar}>*</Text>
              </Text>

              <TextInput
                value={accountNumber}
                onChangeText={setAccountNumber}
                placeholder="Masukkan nomor rekening atau nomor HP"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="number-pad"
                style={s.inputField}
              />

              <Text style={s.helperText}>
                Pastikan nomor sesuai dengan buku tabungan atau akun e-wallet
                aktif.
              </Text>
            </View>

            {/* Nama Pemilik Akun */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                Nama Pemilik Akun <Text style={s.requiredStar}>*</Text>
              </Text>

              <TextInput
                value={accountHolder}
                onChangeText={setAccountHolder}
                placeholder="Nama pemilik akun"
                placeholderTextColor={COLORS.textMuted}
                style={s.inputField}
              />

              <Text style={s.helperText}>
                Harus sesuai dengan nama penanggung jawab UMKM terdaftar.
              </Text>
            </View>

            {/* Primary Checkbox */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setIsPrimary(prev => !prev)}
              style={s.checkboxRow}>
              <Text style={s.checkboxLabel}>
                Jadikan sebagai rekening utama
              </Text>

              <View
                style={[
                  s.checkboxBox,
                  isPrimary ? s.checkboxBoxChecked : s.checkboxBoxUnchecked,
                ]}>
                {isPrimary && (
                  <Image
                    source={ASSETS.checkSquare}
                    style={s.checkSquareImg}
                    resizeMode="contain"
                  />
                )}
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Action Bar */}
      <View style={s.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.82}
          onPress={handleBackOrCancel}
          style={s.cancelBtn}>
          <Text style={s.cancelBtnText}>Batal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          style={s.saveBtn}>
          <Text style={s.saveBtnText}>Simpan Rekening</Text>
        </TouchableOpacity>
      </View>

      {/* Provider Picker Modal */}
      <Modal
        visible={pickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerVisible(false)}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setPickerVisible(false)}
          style={s.modalBackdrop}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {}}
            style={s.modalCard}>
            <Text style={s.modalTitle}>Pilih Bank / Provider</Text>

            <ScrollView style={s.modalList}>
              {PROVIDERS.map(item => {
                const isSelected = item.id === selectedProviderId;
                return (
                  <TouchableOpacity
                    key={item.id}
                    activeOpacity={0.78}
                    onPress={() => {
                      setSelectedProviderId(item.id);
                      setPickerVisible(false);
                    }}
                    style={[
                      s.modalItemRow,
                      isSelected && s.modalItemRowActive,
                    ]}>
                    <View style={s.modalIconBadge}>
                      <Image
                        source={ASSETS.bankBuilding}
                        style={s.modalIconImg}
                        resizeMode="contain"
                      />
                    </View>

                    <View style={s.flex1}>
                      <Text style={s.modalItemTitle}>{item.label}</Text>
                      <Text style={s.modalItemSub}>{item.type}</Text>
                    </View>

                    {isSelected && (
                      <Image
                        source={ASSETS.checkSquare}
                        style={s.modalSelectedCheck}
                        resizeMode="contain"
                      />
                    )}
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
  flex1: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },

  topHeader: {
    paddingTop: Platform.OS === 'android' ? 42 : 12,
    paddingBottom: 14,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  backBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrowImg: {
    width: 20,
    height: 20,
    tintColor: COLORS.textPrimary,
  },
  headerTextCol: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 14,
  },

  infoBanner: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoCircleImg: {
    width: 20,
    height: 20,
    marginTop: 1,
    tintColor: COLORS.blueAccent,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 18,
  },
  fieldBlock: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },
  requiredStar: {
    color: COLORS.redAsterisk,
    fontWeight: '800',
  },

  selectField: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bankBuildingImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.navy,
  },
  selectValueText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navy,
  },
  chevronDownImg: {
    width: 16,
    height: 16,
    tintColor: COLORS.textSecondary,
  },

  inputField: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
    paddingHorizontal: 14,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.navy,
  },
  helperText: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textSecondary,
  },

  checkboxRow: {
    paddingTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: COLORS.navyDeep,
  },
  checkboxBoxUnchecked: {
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1.5,
    borderColor: COLORS.softBlueBorder,
  },
  checkSquareImg: {
    width: 13,
    height: 13,
    tintColor: COLORS.white,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 14 : 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  saveBtn: {
    flex: 1.35,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(11, 43, 63, 0.45)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: '65%',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 12,
  },
  modalList: {
    flexGrow: 0,
  },
  modalItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 11,
    borderRadius: 12,
    marginBottom: 6,
    backgroundColor: COLORS.bgPage,
  },
  modalItemRowActive: {
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
  },
  modalIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalIconImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.navy,
  },
  modalItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navy,
  },
  modalItemSub: {
    fontSize: 11.5,
    color: COLORS.textSecondary,
  },
  modalSelectedCheck: {
    width: 15,
    height: 15,
    tintColor: COLORS.blueAccent,
  },
});