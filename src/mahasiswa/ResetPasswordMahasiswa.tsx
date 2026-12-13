import React, { useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Keyboard,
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
import { authService } from '../services/authService';

const ASSETS: Record<string, ImageSourcePropType> = {
  iconBack: require('../assets/loginMahasiswa/iconArrowBack.png'),
  iconResetKey: require('../assets/loginMahasiswa/iconLock.png'),
  iconCheck: require('../assets/loginMahasiswa/iconCheck.png'),
  iconLock: require('../assets/loginMahasiswa/iconLock.png'),
  iconEyeOpen: require('../assets/loginMahasiswa/iconEyeOpen.png'),
  iconEyeOff: require('../assets/loginMahasiswa/iconEyeOff.png'),
  iconArrowRight: require('../assets/loginMahasiswa/iconArrowRight.png'),
  iconShield: require('../assets/loginMahasiswa/iconInfoCircle.png'),
};

const COLORS = {
  background: '#F4F7FA',
  white: '#FFFFFF',
  navy: '#082A42',
  navyDeep: '#062D47',
  tealBadge: '#0C524E',
  textSecondary: '#586975',
  textMuted: '#8FA0AC',
  border: '#E6EEF4',
  inputBg: '#EEF5FB',
  inputBorder: '#DCEAF5',
  badgeBg: '#E3EFF8',
  badgeText: '#1D5F8A',
  overlay: 'rgba(8, 42, 66, 0.45)',
};

type Props = {
  navigation: any;
  route?: any;
};

export default function ResetPasswordMahasiswa({ navigation, route }: Props) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasUpperLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  const strength =
    Number(hasMinLength) +
    Number(hasUpperLower) +
    Number(hasNumber) +
    Number(hasSymbol);

  const strengthLabel =
    strength >= 4
      ? 'Sangat Kuat'
      : strength === 3
        ? 'Kuat'
        : strength === 2
          ? 'Sedang'
          : strength === 1
            ? 'Lemah'
            : 'Belum Diisi';

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  const passwordValid = hasMinLength && hasUpperLower && hasNumber;

<<<<<<< HEAD
  const handleSave = () => {
    Keyboard.dismiss();
    console.log('[ResetPasswordMahasiswa] handleSave ditekan', {
      passwordValid,
      passwordsMatch,
      saving,
    });

=======
  const handleSave = async () => {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    if (!password) {
      Alert.alert('Kata Sandi Kosong', 'Silakan masukkan kata sandi baru.');
      return;
    }

    if (!passwordValid) {
      Alert.alert(
        'Kata Sandi Belum Memenuhi Syarat',
        'Gunakan minimal 8 karakter, kombinasi huruf besar & kecil, serta angka.',
      );
      return;
    }

    if (!passwordsMatch) {
      Alert.alert(
        'Konfirmasi Tidak Cocok',
        'Konfirmasi kata sandi baru harus sama dengan kata sandi baru.',
      );
      return;
    }

    const email = route?.params?.email;
    const otp = route?.params?.otp;
    if (!email || !otp) {
      Alert.alert('Sesi Reset Tidak Valid', 'Ulangi proses lupa password untuk mendapatkan OTP baru.');
      return;
    }

    try {
      setSaving(true);
      await authService.resetPassword(email, otp, password);
      setShowSuccess(true);
<<<<<<< HEAD
      console.log('[ResetPasswordMahasiswa] showSuccess di-set ke true');
    }, 250);
=======
    } catch (error: any) {
      Alert.alert('Gagal Mengubah Password', error?.message || 'Password baru tidak dapat disimpan.');
    } finally {
      setSaving(false);
    }
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  };

  const handleLogin = () => {
    setShowSuccess(false);
    navigation.navigate('LoginMahasiswa');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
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
          <Text style={styles.headerTitle}>Buat Kata Sandi Baru</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.container}>
          <View style={styles.heroWrapper}>
            <View style={styles.heroCircle}>
              <Image
                source={ASSETS.iconResetKey}
                style={styles.heroIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.heroCheckBadge}>
              <Image
                source={ASSETS.iconCheck}
                style={styles.heroCheckIcon}
                resizeMode="contain"
              />
            </View>
          </View>

          <Text style={styles.title}>Buat Kata Sandi Baru</Text>
          <Text style={styles.subtitle}>
            Silakan buat kata sandi baru yang kuat dan aman untuk akun POLAR
            Mahasiswa Anda.
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>Kata Sandi Baru</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={ASSETS.iconLock}
                style={styles.inputIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                placeholder="Gunakan kata sandi yang kuat..."
                placeholderTextColor={COLORS.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!saving}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                activeOpacity={0.75}
                onPress={() => setShowPassword(prev => !prev)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Image
                  source={
                    showPassword ? ASSETS.iconEyeOff : ASSETS.iconEyeOpen
                  }
                  style={styles.eyeIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.strengthHeader}>
              <Text style={styles.strengthLabel}>Tingkat Kekuatan</Text>
              <Text style={styles.strengthValue}>
                {strengthLabel} ({strength}/4)
              </Text>
            </View>

            <View style={styles.strengthBars}>
              {[0, 1, 2, 3].map(index => (
                <View
                  key={index}
                  style={[
                    styles.strengthBar,
                    index < strength && styles.strengthBarActive,
                  ]}
                />
              ))}
            </View>

            <View style={styles.criteriaBox}>
              <Text style={styles.criteriaTitle}>KRITERIA KEAMANAN</Text>

              <View style={styles.criteriaRow}>
                <View
                  style={[
                    styles.criteriaCircle,
                    !hasMinLength && styles.criteriaCircleInactive,
                  ]}>
                  <Image
                    source={ASSETS.iconCheck}
                    style={styles.criteriaCheckIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={[
                    styles.criteriaText,
                    !hasMinLength && styles.criteriaTextInactive,
                  ]}>
                  Min. 8 karakter
                </Text>
              </View>

              <View style={styles.criteriaRow}>
                <View
                  style={[
                    styles.criteriaCircle,
                    !hasUpperLower && styles.criteriaCircleInactive,
                  ]}>
                  <Image
                    source={ASSETS.iconCheck}
                    style={styles.criteriaCheckIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={[
                    styles.criteriaText,
                    !hasUpperLower && styles.criteriaTextInactive,
                  ]}>
                  Huruf besar &amp; kecil
                </Text>
              </View>

              <View style={styles.criteriaRow}>
                <View
                  style={[
                    styles.criteriaCircle,
                    !hasNumber && styles.criteriaCircleInactive,
                  ]}>
                  <Image
                    source={ASSETS.iconCheck}
                    style={styles.criteriaCheckIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={[
                    styles.criteriaText,
                    !hasNumber && styles.criteriaTextInactive,
                  ]}>
                  Mengandung angka (0-9)
                </Text>
              </View>

              <View style={styles.criteriaRow}>
                <View
                  style={[
                    styles.criteriaCircle,
                    !hasSymbol && styles.criteriaCircleInactive,
                  ]}>
                  <Image
                    source={ASSETS.iconCheck}
                    style={styles.criteriaCheckIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={[
                    styles.criteriaText,
                    !hasSymbol && styles.criteriaTextInactive,
                  ]}>
                  Simbol khusus (@#$%^&amp;*)
                </Text>
              </View>
            </View>

            <Text style={[styles.label, styles.confirmLabel]}>
              Konfirmasi Kata Sandi Baru
            </Text>
            <View style={styles.inputWrapper}>
              <Image
                source={ASSETS.iconLock}
                style={styles.inputIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                placeholder="Konfirmasi kata sandi anda"
                placeholderTextColor={COLORS.textMuted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!saving}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                activeOpacity={0.75}
                onPress={() => setShowConfirmPassword(prev => !prev)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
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

            {confirmPassword.length > 0 && (
              <View style={styles.matchRow}>
                <View
                  style={[
                    styles.matchCircle,
                    !passwordsMatch && styles.matchCircleMismatch,
                  ]}>
                  <Image
                    source={ASSETS.iconCheck}
                    style={styles.matchCheckIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text
                  style={[
                    styles.matchText,
                    !passwordsMatch && styles.matchTextMismatch,
                  ]}>
                  {passwordsMatch
                    ? 'Kata sandi cocok'
                    : 'Kata sandi belum cocok'}
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.saveButton,
                (!passwordValid || !passwordsMatch || saving) &&
                styles.saveButtonDisabled,
              ]}
              activeOpacity={0.85}
              disabled={saving}
              onPress={handleSave}>
              <Text style={styles.saveButtonText}>
                {saving ? 'Menyimpan...' : 'Simpan Kata Sandi & Masuk'}
              </Text>
              {!saving && (
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.saveArrowIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.backLoginRow}>
            <Text style={styles.backLoginText}>
              Ingat kata sandi lama Anda?{' '}
            </Text>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => navigation.navigate('LoginMahasiswa')}>
              <Text style={styles.backLoginLink}>Masuk Kembali</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.securityFooter}>
            <Image
              source={ASSETS.iconShield}
              style={styles.securityIcon}
              resizeMode="contain"
            />
            <Text style={styles.securityText}>
              Terenkripsi aman dengan standar keamanan UPA TIK Polinela
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSuccess(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.successModal}>
            <View style={styles.successIconCircle}>
              <Image
                source={ASSETS.iconCheck}
                style={styles.successCheckIcon}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.successTitle}>
              Kata sandi anda berhasil di ubah
            </Text>
            <Text style={styles.successDescription}>
              Kata sandi baru Anda telah aktif. Silakan masuk kembali
              menggunakan kredensial baru Anda.
            </Text>

            <TouchableOpacity
              style={styles.loginButton}
              activeOpacity={0.85}
              onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Silakan Masuk</Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.loginArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  heroCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.inputBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroIcon: {
    width: 30,
    height: 30,
    tintColor: COLORS.navyDeep,
  },
  heroCheckBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.tealBadge,
    borderWidth: 2.5,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCheckIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },

  title: {
    color: COLORS.navy,
    fontSize: 26,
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
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  confirmLabel: {
    marginTop: 18,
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
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: 0,
  },
  eyeButton: {
    padding: 4,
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
    marginTop: 10,
    marginBottom: 6,
  },
  strengthLabel: {
    color: COLORS.textSecondary,
    fontSize: 11.5,
    fontWeight: '700',
  },
  strengthValue: {
    color: COLORS.badgeText,
    fontSize: 11.5,
    fontWeight: '800',
  },
  strengthBars: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 14,
  },
  strengthBar: {
    flex: 1,
    height: 6,
    borderRadius: 6,
    backgroundColor: COLORS.inputBg,
  },
  strengthBarActive: {
    backgroundColor: COLORS.navyDeep,
  },

  criteriaBox: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  criteriaTitle: {
    color: COLORS.badgeText,
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  criteriaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
    gap: 8,
  },
  criteriaCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.tealBadge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  criteriaCircleInactive: {
    backgroundColor: COLORS.inputBorder,
  },
  criteriaCheckIcon: {
    width: 10,
    height: 10,
    tintColor: COLORS.white,
  },
  criteriaText: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '600',
  },
  criteriaTextInactive: {
    color: COLORS.textMuted,
    fontWeight: '500',
  },

  matchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 7,
  },
  matchCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.tealBadge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchCircleMismatch: {
    backgroundColor: COLORS.textMuted,
  },
  matchCheckIcon: {
    width: 10,
    height: 10,
    tintColor: COLORS.white,
  },
  matchText: {
    color: COLORS.tealBadge,
    fontSize: 12,
    fontWeight: '700',
  },
  matchTextMismatch: {
    color: COLORS.textSecondary,
  },

  saveButton: {
    marginTop: 20,
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonDisabled: {
    opacity: 0.55,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
  saveArrowIcon: {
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
  backLoginLink: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
    textDecorationLine: 'underline',
  },

  securityFooter: {
    backgroundColor: COLORS.badgeBg,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  securityIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.badgeText,
  },
  securityText: {
    flex: 1,
    color: COLORS.badgeText,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  successModal: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: COLORS.white,
    borderRadius: 22,
    paddingHorizontal: 22,
    paddingVertical: 26,
    alignItems: 'center',
  },
  successIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.badgeBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successCheckIcon: {
    width: 28,
    height: 28,
    tintColor: COLORS.navyDeep,
  },
  successTitle: {
    color: COLORS.navy,
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  successDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginBottom: 22,
  },
  loginButton: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
  loginArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
});