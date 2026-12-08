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
  logoPolar: require('../assets/loginMahasiswa/logoPolar.png'),
  iconBack: require('../assets/loginMahasiswa/iconArrowBack.png'),
  iconUser: require('../assets/loginMahasiswa/iconUser.png'),
  iconIdCard: require('../assets/loginMahasiswa/iconIdCard.png'),
  iconMail: require('../assets/loginMahasiswa/iconMail.png'),
  iconLock: require('../assets/loginMahasiswa/iconLock.png'),
  iconEyeOpen: require('../assets/loginMahasiswa/iconEyeOpen.png'),
  iconEyeOff: require('../assets/loginMahasiswa/iconEyeOff.png'),
  iconCheck: require('../assets/loginMahasiswa/iconCheck.png'),
  iconArrowRight: require('../assets/loginMahasiswa/iconArrowRight.png'),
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
  overlay: 'rgba(8, 42, 66, 0.45)',
};

type Props = {
  navigation: any;
};

const RegisterMahasiswaScreen = ({ navigation }: Props) => {
  const [namaLengkap, setNamaLengkap] = useState('');
  const [npm, setNpm] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleRegister = () => {
    const cleanNama = namaLengkap.trim();
    const cleanNpm = npm.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanNama) {
      Alert.alert('Nama Kosong', 'Silakan masukkan nama lengkap sesuai KTM.');
      return;
    }

    if (!cleanNpm) {
      Alert.alert('NPM Kosong', 'Silakan masukkan Nomor Pokok Mahasiswa.');
      return;
    }

    if (!cleanEmail) {
      Alert.alert('Email Kosong', 'Silakan masukkan email kampus Polinela.');
      return;
    }

    if (!cleanEmail.endsWith('@polinela.ac.id')) {
      Alert.alert(
        'Email Tidak Valid',
        'Gunakan email resmi institusi kampus (@polinela.ac.id).',
      );
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        'Kata Sandi Terlalu Pendek',
        'Kata sandi minimal 8 karakter.',
      );
      return;
    }

    if (!agreeTerms) {
      Alert.alert(
        'Persetujuan Diperlukan',
        'Silakan setujui Ketentuan Layanan & Kebijakan Privasi POLAR terlebih dahulu.',
      );
      return;
    }

    setLoading(true);

    // Dummy registrasi sementara (belum tersambung ke backend/API)
    setTimeout(() => {
      setLoading(false);
      setShowSuccessModal(true);
    }, 300);
  };

  const handleGoToLogin = () => {
    setShowSuccessModal(false);
    navigation.navigate('LoginMahasiswa');
  };

  const handleOpenTerms = () => {
    Alert.alert(
      'Ketentuan Layanan & Kebijakan Privasi',
      'Data akun mahasiswa digunakan untuk keperluan autentikasi, magang, dan kolaborasi proyek resmi di lingkungan POLAR Polinela.',
    );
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

          <View style={styles.logoRow}>
            <Image
              source={ASSETS.logoPolar}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.logoText}>POLAR</Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.container}>
          {/* Title & Subtitle */}
          <Text style={styles.title}>Daftar Mahasiswa</Text>
          <Text style={styles.subtitle}>
            Buat akun POLAR untuk akses magang dan proyek kampus Polinela.
          </Text>

          {/* Form Card */}
          <View style={styles.formCard}>
            {/* Nama Lengkap */}
            <Text style={styles.label}>Nama Lengkap</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={ASSETS.iconUser}
                style={styles.inputIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                value={namaLengkap}
                onChangeText={setNamaLengkap}
                placeholder="Nama sesuai KTM"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="words"
                editable={!loading}
              />
            </View>

            {/* NPM */}
            <Text style={[styles.label, styles.fieldSpacing]}>
              Nomor Pokok Mahasiswa (NPM)
            </Text>
            <View style={styles.inputWrapper}>
              <Image
                source={ASSETS.iconIdCard}
                style={styles.inputIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                value={npm}
                onChangeText={text => setNpm(text.replace(/[^0-9]/g, ''))}
                placeholder="Contoh: 21753045"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="number-pad"
                maxLength={15}
                editable={!loading}
              />
            </View>

            {/* Email Kampus Polinela */}
            <Text style={[styles.label, styles.fieldSpacing]}>
              Email Kampus Polinela
            </Text>
            <View style={styles.inputWrapper}>
              <Image
                source={ASSETS.iconMail}
                style={styles.inputIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="nama@polinela.ac.id"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            {/* Kata Sandi */}
            <Text style={[styles.label, styles.fieldSpacing]}>Kata Sandi</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={ASSETS.iconLock}
                style={styles.inputIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Minimal 8 karakter"
                placeholderTextColor={COLORS.textMuted}
                secureTextEntry={!showPassword}
                editable={!loading}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(prev => !prev)}
                activeOpacity={0.75}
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

            {/* Agreement Checkbox */}
            <View style={styles.agreementRow}>
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  agreeTerms && styles.checkboxChecked,
                ]}
                onPress={() => setAgreeTerms(prev => !prev)}
                activeOpacity={0.75}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
                {agreeTerms && (
                  <Image
                    source={ASSETS.iconCheck}
                    style={styles.checkMarkIcon}
                    resizeMode="contain"
                  />
                )}
              </TouchableOpacity>

              <Text style={styles.agreementText}>
                Saya menyetujui{' '}
                <Text style={styles.agreementLink} onPress={handleOpenTerms}>
                  Ketentuan Layanan
                </Text>{' '}
                &amp;{' '}
                <Text style={styles.agreementLink} onPress={handleOpenTerms}>
                  Kebijakan Privasi
                </Text>{' '}
                POLAR
              </Text>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                loading && styles.submitButtonDisabled,
              ]}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.82}>
              <Text style={styles.submitButtonText}>
                {loading ? 'Memproses...' : 'Daftar Sekarang'}
              </Text>
              {!loading && (
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.submitArrowIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
          </View>

          {/* Footer Security Note */}
          <View style={styles.footerNote}>
            <Image
              source={ASSETS.iconLock}
              style={styles.footerLockIcon}
              resizeMode="contain"
            />
            <Text style={styles.footerNoteText}>
              Data terenkripsi &amp; terhubung aman SSO Polinela
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
        onRequestClose={handleGoToLogin}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.successIconCircle}>
              <Image
                source={ASSETS.iconCheck}
                style={styles.successCheckIcon}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.modalTitle}>Akun anda berhasil dibuat</Text>
            <Text style={styles.modalMessage}>
              Akun mahasiswa POLAR Anda telah aktif. Silakan masuk untuk mulai
              mengeksplorasi lowongan dan proyek kampus.
            </Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={handleGoToLogin}
              activeOpacity={0.85}>
              <Text style={styles.modalButtonText}>Masuk Sekarang</Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.modalArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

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
    paddingBottom: 28,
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
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoImage: {
    width: 38,
    height: 38,
    borderRadius: 10,
  },
  logoText: {
    color: COLORS.navy,
    fontSize: 20.5,
    fontWeight: '900',
    letterSpacing: 0.3,
  },

  title: {
    color: COLORS.navy,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 6,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },

  formCard: {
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
  fieldSpacing: {
    marginTop: 14,
  },
  inputWrapper: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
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

  agreementRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 16,
    marginBottom: 20,
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.inputBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 1,
  },
  checkboxChecked: {
    backgroundColor: COLORS.navyDeep,
    borderColor: COLORS.navyDeep,
  },
  checkMarkIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },
  agreementText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  agreementLink: {
    color: COLORS.navy,
    fontWeight: '800',
  },

  submitButton: {
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  submitButtonDisabled: {
    opacity: 0.65,
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  submitArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  footerNote: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    gap: 6,
  },
  footerLockIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.textMuted,
  },
  footerNoteText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 22,
    paddingHorizontal: 22,
    paddingVertical: 26,
    alignItems: 'center',
    elevation: 8,
  },
  successIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.badgeBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successCheckIcon: {
    width: 28,
    height: 28,
    tintColor: COLORS.navyDeep,
  },
  modalTitle: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalMessage: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 22,
  },
  modalButton: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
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
});

export default RegisterMahasiswaScreen;