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
  iconShieldLock: require('../assets/loginPerusahaan/iconShieldCheck.png'),
  iconKey: require('../assets/loginPerusahaan/iconKey.png'),
  iconLock: require('../assets/loginPerusahaan/iconLock.png'),
  iconEyeOpen: require('../assets/loginPerusahaan/iconEyeOpen.png'),
  iconEyeOff: require('../assets/loginPerusahaan/iconEyeOff.png'),
  iconCheck: require('../assets/loginPerusahaan/iconCheck.png'),
  iconInfo: require('../assets/loginPerusahaan/iconInfoCircle.png'),
  iconArrowRight: require('../assets/loginPerusahaan/iconArrowRight.png'),
  iconShieldCheck: require('../assets/loginPerusahaan/iconShieldCheck.png'),
  iconGear: require('../assets/loginPerusahaan/iconGear.png'),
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
  heroBg: '#EBF4FA',
  heroBorder: '#DCEAF5',
  success: '#168A6B',
  successSoft: '#E2F5EE',
};

type Props = {
  navigation: any;
  route?: any;
};

export default function ResetPasswordPerusahaan({ navigation, route }: Props) {
  const email = route?.params?.email || '';
  const otp = route?.params?.otp || '';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  const hasMixedCaseAndNumber = hasUppercase && hasLowercase && hasNumber;

  const passwordStrong =
    hasMinLength && hasMixedCaseAndNumber && hasSymbol;

  const passwordMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const strengthLevel = passwordStrong
    ? 3
    : password.length >= 4
    ? 2
    : password.length >= 1
    ? 1
    : 0;

  const handleSave = async () => {
    if (!password || !confirmPassword) {
      Alert.alert(
        'Data Belum Lengkap',
        'Silakan isi kata sandi baru dan konfirmasi kata sandi.',
      );
      return;
    }

    if (!passwordStrong) {
      Alert.alert(
        'Kata Sandi Belum Kuat',
        'Pastikan kata sandi memenuhi semua kriteria keamanan.',
      );
      return;
    }

    if (!passwordMatch) {
      Alert.alert(
        'Kata Sandi Tidak Sama',
        'Konfirmasi kata sandi harus sama persis dengan kata sandi baru.',
      );
      return;
    }

    if (!email || !otp) {
      Alert.alert(
        'Sesi Tidak Valid',
        'Silakan ulangi proses lupa kata sandi terlebih dahulu.',
      );
      return;
    }

    if (loading) {
      return;
    }

    try {
      setLoading(true);
      await authApi.resetPassword(email, otp, password);
      setShowSuccess(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Reset Kata Sandi',
        err?.message || 'Tidak dapat memperbarui kata sandi.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.rootContainer}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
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
            <Text style={styles.headerTitle}>Buat Kata Sandi Baru</Text>
          </View>
        </View>

        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
              {/* Top Badge */}
              <View style={styles.badge}>
                <Image
                  source={ASSETS.iconBuilding}
                  style={styles.badgeIcon}
                  resizeMode="contain"
                />
                <Text style={styles.badgeText}>
                  PEMULIHAN KREDENSIAL PERUSAHAAN
                </Text>
              </View>

              {/* Hero Shield & Key Illustration */}
              <View style={styles.heroWrapper}>
                <View style={styles.heroBox}>
                  <Image
                    source={ASSETS.iconShieldLock}
                    style={styles.heroIcon}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.heroKeyBadge}>
                  <Image
                    source={ASSETS.iconKey}
                    style={styles.heroKeyIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* Title & Subtitle */}
              <Text style={styles.title}>Buat Kata Sandi Baru</Text>
              <Text style={styles.subtitle}>
                Buat kata sandi baru yang kuat untuk melindungi akun dan akses
                data kemitraan industri perusahaan Anda.
              </Text>

              {/* Form Card */}
              <View style={styles.card}>
                {/* Kata Sandi Baru */}
                <View style={styles.labelRow}>
                  <Image
                    source={ASSETS.iconLock}
                    style={styles.labelIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.label}>Kata Sandi Baru</Text>
                </View>

                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Masukkan kata sandi baru"
                    placeholderTextColor={COLORS.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    activeOpacity={0.75}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    onPress={() => setShowPassword(prev => !prev)}>
                    <Image
                      source={
                        showPassword ? ASSETS.iconEyeOff : ASSETS.iconEyeOpen
                      }
                      style={styles.eyeIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>

                {/* Strength Header */}
                <View style={styles.strengthHeader}>
                  <Text style={styles.strengthLabel}>Tingkat Kekuatan</Text>
                  <View style={styles.strengthStatusRow}>
                    <View
                      style={[
                        styles.strengthDot,
                        {
                          backgroundColor: passwordStrong
                            ? COLORS.success
                            : COLORS.textMuted,
                        },
                      ]}
                    />
                    <Text
                      style={[
                        styles.strengthValue,
                        passwordStrong ? styles.strong : styles.weak,
                      ]}>
                      {passwordStrong ? 'Sangat Kuat' : 'Belum Kuat'}
                    </Text>
                  </View>
                </View>

                {/* Strength Bars */}
                <View style={styles.strengthBars}>
                  <View
                    style={[
                      styles.strengthBar,
                      strengthLevel >= 1 && {
                        backgroundColor: passwordStrong
                          ? COLORS.success
                          : COLORS.badgeText,
                      },
                    ]}
                  />
                  <View
                    style={[
                      styles.strengthBar,
                      strengthLevel >= 2 && {
                        backgroundColor: passwordStrong
                          ? COLORS.success
                          : COLORS.badgeText,
                      },
                    ]}
                  />
                  <View
                    style={[
                      styles.strengthBar,
                      strengthLevel >= 3 && {
                        backgroundColor: COLORS.success,
                      },
                    ]}
                  />
                </View>

                {/* Password Requirements */}
                <View style={styles.requirements}>
                  <View style={styles.requirementRow}>
                    <View
                      style={[
                        styles.reqBadge,
                        hasMinLength && styles.reqBadgePassed,
                      ]}>
                      <Image
                        source={ASSETS.iconCheck}
                        style={[
                          styles.reqCheckIcon,
                          {
                            tintColor: hasMinLength
                              ? COLORS.white
                              : COLORS.textMuted,
                          },
                        ]}
                        resizeMode="contain"
                      />
                    </View>
                    <Text
                      style={[
                        styles.requirement,
                        hasMinLength && styles.requirementPassed,
                      ]}>
                      Minimal 8 karakter
                    </Text>
                  </View>

                  <View style={styles.requirementRow}>
                    <View
                      style={[
                        styles.reqBadge,
                        hasMixedCaseAndNumber && styles.reqBadgePassed,
                      ]}>
                      <Image
                        source={ASSETS.iconCheck}
                        style={[
                          styles.reqCheckIcon,
                          {
                            tintColor: hasMixedCaseAndNumber
                              ? COLORS.white
                              : COLORS.textMuted,
                          },
                        ]}
                        resizeMode="contain"
                      />
                    </View>
                    <Text
                      style={[
                        styles.requirement,
                        hasMixedCaseAndNumber && styles.requirementPassed,
                      ]}>
                      Kombinasi huruf kapital, huruf kecil & angka
                    </Text>
                  </View>

                  <View style={styles.requirementRow}>
                    <View
                      style={[
                        styles.reqBadge,
                        hasSymbol && styles.reqBadgePassed,
                      ]}>
                      <Image
                        source={ASSETS.iconCheck}
                        style={[
                          styles.reqCheckIcon,
                          {
                            tintColor: hasSymbol
                              ? COLORS.white
                              : COLORS.textMuted,
                          },
                        ]}
                        resizeMode="contain"
                      />
                    </View>
                    <Text
                      style={[
                        styles.requirement,
                        hasSymbol && styles.requirementPassed,
                      ]}>
                      Mengandung minimal 1 simbol khusus (!@#$%^&*)
                    </Text>
                  </View>
                </View>

                {/* Konfirmasi Kata Sandi Baru */}
                <View style={styles.labelRow}>
                  <Image
                    source={ASSETS.iconShieldCheck}
                    style={styles.labelIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.label}>Konfirmasi Kata Sandi Baru</Text>
                </View>

                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Masukkan kembali kata sandi"
                    placeholderTextColor={COLORS.textMuted}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    activeOpacity={0.75}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    onPress={() => setShowConfirmPassword(prev => !prev)}>
                    <Image
                      source={
                        showConfirmPassword
                          ? ASSETS.iconEyeOff
                          : ASSETS.iconEyeOpen
                      }
                      style={styles.eyeIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.confirmRow}>
                  <Image
                    source={ASSETS.iconInfo}
                    style={[
                      styles.confirmInfoIcon,
                      {
                        tintColor: passwordMatch
                          ? COLORS.success
                          : COLORS.textMuted,
                      },
                    ]}
                    resizeMode="contain"
                  />
                  <Text
                    style={[
                      styles.confirmInfo,
                      passwordMatch && styles.confirmSuccess,
                    ]}>
                    Pastikan kedua kata sandi terisi dengan benar dan sama
                    persis.
                  </Text>
                </View>
              </View>

              {/* Save Button */}
              <TouchableOpacity
                style={[
                  styles.saveButton,
                  (!password ||
                    !confirmPassword ||
                    !passwordStrong ||
                    !passwordMatch) &&
                    styles.saveDisabled,
                ]}
                activeOpacity={0.82}
                onPress={handleSave}>
                <Text style={styles.saveText}>Simpan Kata Sandi Baru</Text>
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.saveArrowIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              {/* Cancel */}
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={() => navigation.navigate('LoginPerusahaan')}
                style={styles.cancelButton}>
                <Image
                  source={ASSETS.iconBack}
                  style={styles.cancelIcon}
                  resizeMode="contain"
                />
                <Text style={styles.cancelText}>
                  Batal & Kembali ke Login
                </Text>
              </TouchableOpacity>

              {/* Footer */}
              <View style={styles.footerBadge}>
                <Image
                  source={ASSETS.iconShieldCheck}
                  style={styles.footerIcon}
                  resizeMode="contain"
                />
                <Text style={styles.footerText}>
                  Enkripsi SSL 256-Bit • Portal Industri Resmi POLINELA
                </Text>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {/* Fullscreen Success Overlay */}
      {showSuccess && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.successIconOuter}>
              <View style={styles.successIconInner}>
                <Image
                  source={ASSETS.iconCheck}
                  style={styles.checkIconImg}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.successSmallBadge}>
                <Image
                  source={ASSETS.iconGear}
                  style={styles.smallBadgeIconImg}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Text style={styles.modalTitle}>
              Kata Sandi Berhasil{'\n'}Disimpan!
            </Text>

            <Text style={styles.modalDescription}>
              Kata sandi akun perusahaan Anda telah berhasil diperbarui. Silakan
              gunakan kata sandi baru untuk masuk ke portal industri POLAR.
            </Text>

            <TouchableOpacity
              style={styles.modalButton}
              activeOpacity={0.85}
              onPress={() => {
                setShowSuccess(false);
                navigation.navigate('LoginPerusahaan');
              }}>
              <Text style={styles.modalButtonText}>
                Masuk ke Akun Perusahaan
              </Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.modalArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <View style={styles.modalSecurityRow}>
              <Image
                source={ASSETS.iconShieldCheck}
                style={styles.modalSecurityIconImg}
                resizeMode="contain"
              />
              <Text style={styles.modalFooter}>
                Sesi Masuk Terenkripsi SSL 256-Bit • POLINELA
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboard: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingBottom: 36,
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'flex-start',
    justifyContent: 'center',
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

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.badgeBg,
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 6,
    gap: 6,
    marginBottom: 18,
  },
  badgeIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.badgeText,
  },
  badgeText: {
    color: COLORS.badgeText,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  heroWrapper: {
    width: 82,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    position: 'relative',
  },
  heroBox: {
    width: 74,
    height: 74,
    borderRadius: 20,
    backgroundColor: COLORS.heroBg,
    borderWidth: 1,
    borderColor: COLORS.heroBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIcon: {
    width: 34,
    height: 34,
    tintColor: COLORS.navyDeep,
  },
  heroKeyBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 2.5,
    borderColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroKeyIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.white,
  },

  title: {
    color: COLORS.navy,
    fontSize: 28,
    lineHeight: 35,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 18,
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
    alignItems: 'center',
    gap: 7,
    marginBottom: 8,
  },
  labelIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navy,
  },
  label: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },

  inputWrapper: {
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: 0,
  },

  eyeButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyeIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.textSecondary,
  },

  strengthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  strengthLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  strengthStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  strengthDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  strengthValue: {
    fontSize: 12,
    fontWeight: '800',
  },
  strong: {
    color: COLORS.success,
  },
  weak: {
    color: COLORS.textMuted,
  },

  strengthBars: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },
  strengthBar: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.inputBg,
  },

  requirements: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    marginBottom: 16,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reqBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reqBadgePassed: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  reqCheckIcon: {
    width: 10,
    height: 10,
  },
  requirement: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
  requirementPassed: {
    color: COLORS.navy,
    fontWeight: '600',
  },

  confirmRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 2,
  },
  confirmInfoIcon: {
    width: 14,
    height: 14,
    marginTop: 2,
  },
  confirmInfo: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 17,
  },
  confirmSuccess: {
    color: COLORS.success,
    fontWeight: '600',
  },

  saveButton: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveDisabled: {
    opacity: 0.55,
  },
  saveText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  saveArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
    marginBottom: 16,
  },
  cancelIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.badgeText,
  },
  cancelText: {
    color: COLORS.badgeText,
    fontSize: 13.5,
    fontWeight: '700',
  },

  footerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.heroBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 7,
  },
  footerIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.textSecondary,
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },

  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
    elevation: 999,
    backgroundColor: 'rgba(8, 42, 66, 0.56)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 20,
  },
  successIconOuter: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.heroBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    position: 'relative',
  },
  successIconInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIconImg: {
    width: 28,
    height: 28,
    tintColor: COLORS.white,
  },
  successSmallBadge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.badgeText,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: COLORS.white,
  },
  smallBadgeIconImg: {
    width: 14,
    height: 14,
    tintColor: COLORS.white,
  },
  modalTitle: {
    color: COLORS.navy,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 10,
  },
  modalDescription: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20.5,
    textAlign: 'center',
    marginBottom: 22,
    paddingHorizontal: 4,
  },
  modalButton: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
  },
  modalButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
  modalArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
  modalSecurityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  modalSecurityIconImg: {
    width: 14,
    height: 14,
    tintColor: COLORS.textMuted,
  },
  modalFooter: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});