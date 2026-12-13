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
  iconBack: require('../assets/loginMahasiswa/iconArrowBack.png'),
  iconResetKey: require('../assets/loginMahasiswa/iconResetKey.png'),
  iconGraduation: require('../assets/loginMahasiswa/iconGraduation.png'),
  iconShieldCheck: require('../assets/loginMahasiswa/iconCheck.png'),
  iconMail: require('../assets/loginMahasiswa/iconMail.png'),
  iconPhone: require('../assets/loginMahasiswa/iconIdCard.png'),
  iconInfo: require('../assets/loginMahasiswa/iconInfoCircle.png'),
  iconArrowRight: require('../assets/loginMahasiswa/iconArrowRight.png'),
  iconLockSmall: require('../assets/loginMahasiswa/iconLock.png'),
};

const COLORS = {
  background: '#F4F7FA',
  white: '#FFFFFF',
  navy: '#082A42',
  navyDeep: '#062D47',
  slateDark: '#13425E',
  tealBadge: '#0C4746',
  textSecondary: '#586975',
  textMuted: '#8FA0AC',
  border: '#E6EEF4',
  inputBg: '#EEF5FB',
  inputBorder: '#DCEAF5',
  badgeBg: '#E3EFF8',
  badgeText: '#1D5F8A',
  haloOuter: 'rgba(227, 239, 248, 0.55)',
  haloInner: 'rgba(227, 239, 248, 0.9)',
};

type Props = {
  navigation: any;
};

type RecoveryMethod = 'email' | 'whatsapp';

export default function LupaPasswordMahasiswa({ navigation }: Props) {
  const [method, setMethod] = useState<RecoveryMethod>('email');
  const [emailOrNim, setEmailOrNim] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (method === 'email') {
      const trimmed = emailOrNim.trim();
      if (!trimmed) {
        Alert.alert(
          'Data Kosong',
          'Silakan masukkan Email Kampus Polinela atau NIM Anda.',
        );
        return;
      }

      const lower = trimmed.toLowerCase();
      if (
        trimmed.includes('@') &&
        !lower.endsWith('@polinela.ac.id') &&
        !lower.endsWith('@student.polinela.ac.id')
      ) {
        Alert.alert(
          'Email Tidak Valid',
          'Gunakan email kampus (@polinela.ac.id / @student.polinela.ac.id) atau masukkan NIM Anda.',
        );
        return;
      }

      const resolvedEmail = trimmed.includes('@')
        ? trimmed
        : `${trimmed}@student.polinela.ac.id`;

      if (loading) {
        return;
      }

      try {
        setLoading(true);
        await authApi.forgotPassword(resolvedEmail);
        navigation.navigate('VerifikasiOTPLupaPasswordMahasiswa', {
          email: resolvedEmail,
          emailOrNim: trimmed,
          method: 'email',
        });
      } catch (err: any) {
        Alert.alert(
          'Gagal Mengirim OTP',
          err?.message || 'Tidak dapat mengirim kode OTP pemulihan.',
        );
      } finally {
        setLoading(false);
      }
    } else {
      const cleanedPhone = whatsapp.replace(/[^0-9]/g, '');
      if (!cleanedPhone || cleanedPhone.length < 9) {
        Alert.alert(
          'Nomor Tidak Valid',
          'Silakan masukkan nomor WhatsApp aktif yang terdaftar.',
        );
        return;
      }

      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigation.navigate('VerifikasiOTPLupaPasswordMahasiswa', {
          whatsapp: cleanedPhone,
          method: 'whatsapp',
        });
      }, 250);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.75}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Image
              source={ASSETS.iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Lupa Kata Sandi</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.container}>
          {/* Hero Reset Icon */}
          <View style={styles.heroWrapper}>
            <View style={styles.haloOuter}>
              <View style={styles.haloInner}>
                <View style={styles.heroCircle}>
                  <Image
                    source={ASSETS.iconResetKey}
                    style={styles.heroIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>
            </View>
            <View style={styles.heroMiniBadge}>
              <Image
                source={ASSETS.iconGraduation}
                style={styles.heroMiniBadgeIcon}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Badge */}
          <View style={styles.badge}>
            <Image
              source={ASSETS.iconShieldCheck}
              style={styles.badgeIcon}
              resizeMode="contain"
            />
            <Text style={styles.badgeText}>Pemulihan Akun Mahasiswa</Text>
          </View>

          {/* Title & Subtitle */}
          <Text style={styles.title}>Lupa Kata Sandi?</Text>
          <Text style={styles.subtitle}>
            Masukkan Email Kampus Polinela atau NIM Anda. Kami akan mengirimkan
            instruksi dan tautan verifikasi untuk membuat kata sandi baru.
          </Text>

          {/* Form Card */}
          <View style={styles.card}>
            {/* Segmented Tab */}
            <View style={styles.tabContainer}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setMethod('email')}
                style={[styles.tab, method === 'email' && styles.activeTab]}>
                <Text
                  style={[
                    styles.tabText,
                    method === 'email' && styles.activeTabText,
                  ]}>
                  Email Kampus
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setMethod('whatsapp')}
                style={[
                  styles.tab,
                  method === 'whatsapp' && styles.activeTab,
                ]}>
                <Text
                  style={[
                    styles.tabText,
                    method === 'whatsapp' && styles.activeTabText,
                  ]}>
                  WhatsApp / SMS
                </Text>
              </TouchableOpacity>
            </View>

            {method === 'email' ? (
              <View>
                <Text style={styles.label}>Email Kampus atau NIM</Text>
                <View style={styles.inputWrapper}>
                  <Image
                    source={ASSETS.iconMail}
                    style={styles.inputIcon}
                    resizeMode="contain"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="contoh: 21753001@polinela.ac.id"
                    placeholderTextColor={COLORS.textMuted}
                    value={emailOrNim}
                    onChangeText={setEmailOrNim}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    editable={!loading}
                  />
                </View>

                <View style={styles.helperRow}>
                  <Image
                    source={ASSETS.iconInfo}
                    style={styles.helperIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.helperText}>
                    Tautan verifikasi pemulihan kata sandi akan dikirimkan ke
                    email kampus resmi Anda.
                  </Text>
                </View>
              </View>
            ) : (
              <View>
                <Text style={styles.label}>Nomor WhatsApp Terdaftar</Text>
                <View style={styles.inputWrapper}>
                  <Image
                    source={ASSETS.iconPhone}
                    style={styles.inputIcon}
                    resizeMode="contain"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="contoh: 081234567890"
                    placeholderTextColor={COLORS.textMuted}
                    value={whatsapp}
                    onChangeText={text =>
                      setWhatsapp(text.replace(/[^0-9]/g, ''))
                    }
                    keyboardType="phone-pad"
                    editable={!loading}
                  />
                </View>

                <View style={styles.helperRow}>
                  <Image
                    source={ASSETS.iconInfo}
                    style={styles.helperIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.helperText}>
                    Kode OTP 6-digit verifikasi pemulihan akan dikirimkan ke
                    nomor ini via WhatsApp.
                  </Text>
                </View>
              </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              activeOpacity={0.85}
              disabled={loading}
              onPress={handleContinue}>
              <Text style={styles.buttonText}>
                {loading ? 'Mengirim...' : 'Kirim Instruksi Pemulihan'}
              </Text>
              {!loading && (
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.arrowIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
          </View>

          {/* Back Login */}
          <View style={styles.backLoginRow}>
            <Text style={styles.backLoginText}>Sudah ingat kata sandi akun? </Text>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => navigation.goBack()}>
              <Text style={styles.loginLink}>Masuk Kembali</Text>
            </TouchableOpacity>
          </View>

          {/* Security Pill */}
          <View style={styles.securityPill}>
            <Image
              source={ASSETS.iconLockSmall}
              style={styles.securityIcon}
              resizeMode="contain"
            />
            <Text style={styles.securityText}>
              Sistem Terintegrasi SSO Polinela • Enkripsi SSL
            </Text>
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
  container: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 32,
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
    width: 32,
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
    fontSize: 18,
    fontWeight: '800',
  },

  heroWrapper: {
    alignSelf: 'center',
    position: 'relative',
    marginBottom: 14,
  },
  haloOuter: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: COLORS.haloOuter,
    justifyContent: 'center',
    alignItems: 'center',
  },
  haloInner: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: COLORS.haloInner,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.slateDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroIcon: {
    width: 30,
    height: 30,
    tintColor: COLORS.white,
  },
  heroMiniBadge: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.tealBadge,
    borderWidth: 2.5,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroMiniBadgeIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.white,
  },

  badge: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.badgeBg,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
    marginBottom: 10,
  },
  badgeIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.badgeText,
  },
  badgeText: {
    color: COLORS.badgeText,
    fontSize: 12,
    fontWeight: '700',
  },

  title: {
    color: COLORS.navy,
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 6,
    marginBottom: 20,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  tabContainer: {
    height: 44,
    backgroundColor: COLORS.inputBg,
    borderRadius: 11,
    flexDirection: 'row',
    padding: 4,
    marginBottom: 18,
  },
  tab: {
    flex: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: COLORS.navyDeep,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
    fontWeight: '700',
  },
  activeTabText: {
    color: COLORS.white,
    fontWeight: '800',
  },

  label: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '800',
    marginBottom: 8,
  },
  inputWrapper: {
    height: 50,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 10,
  },
  inputIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.textSecondary,
  },
  input: {
    flex: 1,
    height: 48,
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '500',
    paddingVertical: 0,
  },

  helperRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    marginBottom: 18,
    gap: 6,
  },
  helperIcon: {
    width: 14,
    height: 14,
    marginTop: 1,
    tintColor: COLORS.badgeText,
  },
  helperText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },

  button: {
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
  arrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  backLoginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 20,
  },
  backLoginText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  loginLink: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
    textDecorationLine: 'underline',
  },

  securityPill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.badgeBg,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
    marginTop: 14,
  },
  securityIcon: {
    width: 11,
    height: 11,
    tintColor: COLORS.badgeText,
  },
  securityText: {
    color: COLORS.badgeText,
    fontSize: 10.5,
    fontWeight: '600',
  },
});