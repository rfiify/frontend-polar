import React, { useState } from 'react';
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
import { authApi } from '../services/auth.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  iconBack: require('../assets/loginPerusahaan/iconArrowBack.png'),
  iconBuilding: require('../assets/loginPerusahaan/iconBuilding.png'),
  iconResetLock: require('../assets/loginPerusahaan/iconResetLock.png'),
  iconShieldCheck: require('../assets/loginPerusahaan/iconShieldCheck.png'),
  iconMail: require('../assets/loginPerusahaan/iconMail.png'),
  iconInfo: require('../assets/loginPerusahaan/iconInfoCircle.png'),
  iconArrowRight: require('../assets/loginPerusahaan/iconArrowRight.png'),
};

const COLORS = {
  background: '#F4F7FA',
  white: '#FFFFFF',
  navy: '#082A42',
  navyDeep: '#062D47',
  textSecondary: '#586975',
  textMuted: '#8FA0AC',
  border: '#E6EEF4',
  inputBg: '#EEF5FB',
  inputBorder: '#DCEAF5',
  badgeBg: '#E3EFF8',
  badgeText: '#1D5F8A',
  heroOuter: '#EBF4FA',
  heroInner: '#DCEBF6',
};

type Props = {
  navigation: any;
};

export default function LupaPasswordPerusahaan({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      Alert.alert(
        'Email Kosong',
        'Silakan masukkan email resmi perusahaan terlebih dahulu.',
      );
      return;
    }

    if (loading) {
      return;
    }

    try {
      setLoading(true);
      await authApi.forgotPassword(cleanEmail);
      navigation.navigate('VerifikasiOTPPerusahaan', {
        email: cleanEmail,
      });
    } catch (err: any) {
      Alert.alert(
        'Gagal Mengirim OTP',
        err?.message || 'Tidak dapat mengirim kode OTP pemulihan.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          onPress={() => navigation.goBack()}>
          <Image
            source={ASSETS.iconBack}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Lupa Kata Sandi</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            {/* Top Badge */}
            <View style={styles.topBadge}>
              <Image
                source={ASSETS.iconBuilding}
                style={styles.topBadgeIcon}
                resizeMode="contain"
              />
              <Text style={styles.topBadgeText}>PEMULIHAN AKUN PERUSAHAAN</Text>
            </View>

            {/* Center Lock Illustration */}
            <View style={styles.illustrationContainer}>
              <View style={styles.circleOuter}>
                <View style={styles.circleInner}>
                  <Image
                    source={ASSETS.iconResetLock}
                    style={styles.resetLockImage}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.shieldBadge}>
                  <Image
                    source={ASSETS.iconShieldCheck}
                    style={styles.shieldBadgeIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>Lupa Kata Sandi?</Text>
            <Text style={styles.subtitle}>
              Masukkan email resmi perusahaan yang terdaftar. Kami akan
              mengirimkan instruksi dan kode verifikasi pemulihan sandi.
            </Text>

            {/* Form Card */}
            <View style={styles.card}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Email Resmi Perusahaan</Text>
                <TouchableOpacity
                  activeOpacity={0.75}
                  onPress={() =>
                    Alert.alert(
                      'Domain Resmi',
                      'Gunakan alamat email domain perusahaan atau instansi yang terdaftar pada akun mitra.',
                    )
                  }>
                  <Text style={styles.domainText}>Domain Resmi</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.inputWrapper}>
                <Image
                  source={ASSETS.iconMail}
                  style={styles.inputIconImg}
                  resizeMode="contain"
                />
                <TextInput
                  style={styles.input}
                  placeholder="hrd@perusahaan.co.id"
                  placeholderTextColor={COLORS.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.helperRow}>
                <Image
                  source={ASSETS.iconInfo}
                  style={styles.helperIconImg}
                  resizeMode="contain"
                />
                <Text style={styles.helperText}>
                  Kode OTP atau tautan pemulihan akan dikirimkan ke email resmi
                  terdaftar.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.submitBtn}
                activeOpacity={0.82}
                onPress={handleContinue}>
                <Text style={styles.submitBtnText}>Kirim Kode Verifikasi</Text>
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.submitArrowImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Back to Login */}
            <View style={styles.footerActions}>
              <Text style={styles.rememberText}>
                Sudah ingat kata sandi akun?
              </Text>
              <TouchableOpacity
                activeOpacity={0.75}
                style={styles.backLoginRow}
                onPress={() => navigation.goBack()}>
                <Image
                  source={ASSETS.iconBack}
                  style={styles.backLoginIcon}
                  resizeMode="contain"
                />
                <Text style={styles.backLoginText}>Masuk Kembali</Text>
              </TouchableOpacity>
            </View>

            {/* Security Pill */}
            <View style={styles.securityBadge}>
              <Image
                source={ASSETS.iconBuilding}
                style={styles.securityIconImg}
                resizeMode="contain"
              />
              <Text style={styles.securityBadgeText}>
                Mitra Industri Polinela • Enkripsi SSL 256-Bit
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboard: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 34,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingTop: Platform.OS === 'android' ? 56 : 24,
    paddingBottom: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 8,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.navy,
  },
  headerTitle: {
    color: COLORS.navy,
    fontSize: 19,
    fontWeight: '800',
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    alignItems: 'center',
  },

  topBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.badgeBg,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
    marginBottom: 20,
  },
  topBadgeIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.badgeText,
  },
  topBadgeText: {
    color: COLORS.badgeText,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  illustrationContainer: {
    marginBottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleOuter: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: COLORS.heroOuter,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circleInner: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.heroInner,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetLockImage: {
    width: 44,
    height: 44,
    tintColor: COLORS.navyDeep,
  },
  shieldBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 3,
    borderColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shieldBadgeIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.white,
  },

  title: {
    color: COLORS.navy,
    fontSize: 30,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: 22,
    paddingHorizontal: 8,
  },

  card: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },
  domainText: {
    color: COLORS.badgeText,
    fontSize: 12.5,
    fontWeight: '700',
  },

  inputWrapper: {
    height: 50,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  inputIconImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.textSecondary,
  },
  input: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: 0,
  },

  helperRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 10,
    marginBottom: 18,
    gap: 7,
  },
  helperIconImg: {
    width: 14,
    height: 14,
    marginTop: 2,
    tintColor: COLORS.textMuted,
  },
  helperText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },

  submitBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  submitArrowImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  footerActions: {
    alignItems: 'center',
    marginTop: 24,
  },
  rememberText: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    marginBottom: 8,
  },
  backLoginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  backLoginIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.badgeText,
  },
  backLoginText: {
    color: COLORS.badgeText,
    fontSize: 15,
    fontWeight: '800',
  },

  securityBadge: {
    backgroundColor: COLORS.heroOuter,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  securityIconImg: {
    width: 14,
    height: 14,
    tintColor: COLORS.textSecondary,
  },
  securityBadgeText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
});