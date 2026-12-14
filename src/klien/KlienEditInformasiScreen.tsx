import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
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
import { profileApi } from '../services/profile.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/akun/iconArrowBack.png'),
  infoCircle: require('../assets/klien/akun/iconInfoCircle.png'),
  mailIcon: require('../assets/klien/akun/iconMail.png'),
  phoneIcon: require('../assets/klien/akun/iconPhone.png'),
  locationPinIcon: require('../assets/klien/akun/iconLocationPin.png'),
};

export type EditInformasiFormPayload = {
  fullName: string;
  businessName: string;
  roleTitle: string;
  email: string;
  whatsapp: string;
  address: string;
};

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
  route?: {
    params?: {
      initialData?: Partial<EditInformasiFormPayload>;
      onSubmit?: (payload: EditInformasiFormPayload) => Promise<void> | void;
    };
  };
};

export default function KlienEditInformasiScreen({
  navigation,
  route,
}: Props) {
  const initial = route?.params?.initialData;

  const [fullName, setFullName] = useState<string>(
    initial?.fullName ?? '',
  );
  const [businessName, setBusinessName] = useState<string>(
    initial?.businessName ?? '',
  );
  const [roleTitle, setRoleTitle] = useState<string>(
    initial?.roleTitle ?? '',
  );
  const [email, setEmail] = useState<string>(
    initial?.email ?? '',
  );
  const [whatsapp, setWhatsapp] = useState<string>(
    initial?.whatsapp ?? '',
  );
  const [address, setAddress] = useState<string>(
    initial?.address ?? '',
  );
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getAccount()
      .catch(() => null)
      .then((accRes: any) => {
        if (!mounted) return;
        const acc = accRes?.data || {};
        const p = acc?.profile || {};
        const resolvedName = p.client_name || p.name || acc.full_name || acc.name;
        const resolvedBusiness = p.business_name || p.company_name;
        const resolvedPhone = p.phone || acc.phone;
        if (!initial?.fullName && resolvedName) {
          setFullName(String(resolvedName));
        }
        if (!initial?.businessName && resolvedBusiness) {
          setBusinessName(String(resolvedBusiness));
        }
        if (!initial?.email && acc.email) {
          setEmail(String(acc.email));
        }
        if (!initial?.whatsapp && resolvedPhone) {
          setWhatsapp(String(resolvedPhone));
        }
        if (!initial?.address && p.address) {
          setAddress(String(p.address));
        }
      });
    return () => {
      mounted = false;
    };
  }, [initial]);

  const handleBackOrCancel = () => {
    if (submitting) return;
    if (navigation?.canGoBack && navigation.canGoBack()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienProfil');
    }
  };

  const handleSave = async () => {
    if (submitting) return;

    const payload: EditInformasiFormPayload = {
      fullName: fullName.trim(),
      businessName: businessName.trim(),
      roleTitle: roleTitle.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      address: address.trim(),
    };

    if (
      !payload.fullName ||
      !payload.businessName ||
      !payload.email ||
      !payload.whatsapp ||
      !payload.address
    ) {
      Alert.alert(
        'Data Belum Lengkap',
        'Mohon lengkapi seluruh kolom bertanda bintang (*).',
      );
      return;
    }

    try {
      setSubmitting(true);
      await profileApi.updateAccount({
        full_name: payload.fullName,
        phone: payload.whatsapp,
        client_name: payload.fullName,
        business_name: payload.businessName,
        address: payload.address,
      } as any);
      if (route?.params?.onSubmit) {
        await route.params.onSubmit(payload);
      }

      Alert.alert(
        'Informasi Tersimpan',
        'Perubahan informasi pribadi & kontak UMKM siap diproses.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (navigation?.canGoBack && navigation.canGoBack()) {
                navigation.goBack();
              } else if (navigation?.navigate) {
                navigation.navigate('KlienProfil');
              }
            },
          },
        ],
      );
    } catch (error: any) {
      Alert.alert(
        'Gagal Menyimpan',
        error?.message || 'Terjadi kesalahan saat menyimpan perubahan.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar barStyle="dark-content" />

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
          <Text style={s.headerTitle}>Edit Informasi Pribadi</Text>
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
              Perubahan data kontak UMKM akan langsung diperbarui pada profil
              klien dan dokumen kontrak SPK POLAR.
            </Text>
          </View>

          {/* Form Card */}
          <View style={s.formCard}>
            {/* Nama Lengkap */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                Nama Lengkap <Text style={s.requiredStar}>*</Text>
              </Text>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Masukkan nama lengkap"
                placeholderTextColor={COLORS.textMuted}
                editable={!submitting}
                style={s.inputPlain}
              />
            </View>

            {/* Nama Usaha / UMKM */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                Nama Usaha / UMKM <Text style={s.requiredStar}>*</Text>
              </Text>
              <TextInput
                value={businessName}
                onChangeText={setBusinessName}
                placeholder="Masukkan nama usaha atau UMKM"
                placeholderTextColor={COLORS.textMuted}
                editable={!submitting}
                style={s.inputPlain}
              />
            </View>

            {/* Jabatan / Peran */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>Jabatan / Peran</Text>
              <TextInput
                value={roleTitle}
                onChangeText={setRoleTitle}
                placeholder="Contoh: Owner"
                placeholderTextColor={COLORS.textMuted}
                editable={!submitting}
                style={s.inputPlain}
              />
            </View>

            {/* Email Bisnis */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                Email Bisnis <Text style={s.requiredStar}>*</Text>
              </Text>
              <View style={s.inputIconRow}>
                <Image
                  source={ASSETS.mailIcon}
                  style={s.fieldLeadingIcon}
                  resizeMode="contain"
                />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="nama@perusahaan.id"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!submitting}
                  style={s.inputFlexText}
                />
              </View>
            </View>

            {/* WhatsApp Aktif */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                WhatsApp Aktif <Text style={s.requiredStar}>*</Text>
              </Text>
              <View style={s.inputIconRow}>
                <Image
                  source={ASSETS.phoneIcon}
                  style={s.fieldLeadingIcon}
                  resizeMode="contain"
                />
                <TextInput
                  value={whatsapp}
                  onChangeText={setWhatsapp}
                  placeholder="+62 8xx-xxxx-xxxx"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="phone-pad"
                  editable={!submitting}
                  style={s.inputFlexText}
                />
              </View>
              <Text style={s.helperText}>
                Digunakan untuk notifikasi proyek & verifikasi 2FA.
              </Text>
            </View>

            {/* Alamat Operasional & Pengiriman Dokumen */}
            <View style={s.fieldBlock}>
              <Text style={s.fieldLabel}>
                Alamat Operasional & Pengiriman Dokumen{' '}
                <Text style={s.requiredStar}>*</Text>
              </Text>
              <View style={s.addressBoxRow}>
                <Image
                  source={ASSETS.locationPinIcon}
                  style={s.addressLeadingIcon}
                  resizeMode="contain"
                />
                <TextInput
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Masukkan alamat lengkap operasional"
                  placeholderTextColor={COLORS.textMuted}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  editable={!submitting}
                  style={s.addressInputText}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Bar */}
      <View style={s.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.82}
          onPress={handleBackOrCancel}
          disabled={submitting}
          style={s.cancelBtn}>
          <Text style={s.cancelBtnText}>Batal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          disabled={submitting}
          style={[s.saveBtn, submitting && s.saveBtnDisabled]}>
          <Text style={s.saveBtnText}>
            {submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Text>
        </TouchableOpacity>
      </View>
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
    gap: 16,
  },
  fieldBlock: {
    gap: 7,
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

  inputPlain: {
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

  inputIconRow: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fieldLeadingIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.textSecondary,
  },
  inputFlexText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.navy,
    paddingVertical: 0,
  },

  helperText: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textSecondary,
  },

  addressBoxRow: {
    minHeight: 78,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBg,
    borderWidth: 1,
    borderColor: COLORS.softBlueBorder,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  addressLeadingIcon: {
    width: 17,
    height: 17,
    marginTop: 2,
    tintColor: COLORS.textSecondary,
  },
  addressInputText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.navy,
    lineHeight: 20,
    paddingTop: 0,
    paddingBottom: 0,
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
  saveBtnDisabled: {
    opacity: 0.6,
  },
  saveBtnText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },
});