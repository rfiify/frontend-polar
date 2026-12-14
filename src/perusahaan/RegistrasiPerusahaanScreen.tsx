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
  logoPolar: require('../assets/loginPerusahaan/logoPolar.png'),
  iconBack: require('../assets/loginPerusahaan/iconArrowBack.png'),
  iconUser: require('../assets/loginPerusahaan/iconUser.png'),
  iconMail: require('../assets/loginPerusahaan/iconMail.png'),
  iconLock: require('../assets/loginPerusahaan/iconLock.png'),
  iconResetLock: require('../assets/loginPerusahaan/iconResetLock.png'),
  iconEyeOpen: require('../assets/loginPerusahaan/iconEyeOpen.png'),
  iconEyeOff: require('../assets/loginPerusahaan/iconEyeOff.png'),
  iconInfo: require('../assets/loginPerusahaan/iconInfoCircle.png'),
  iconCheck: require('../assets/loginPerusahaan/iconCheck.png'),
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
};

type Props = {
  navigation: any;
};

const RegistrasiPerusahaanScreen = ({ navigation }: Props) => {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [konfirmasiPassword, setKonfirmasiPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showKonfirmasiPassword, setShowKonfirmasiPassword] = useState(false);
  const [setuju, setSetuju] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDaftar = async () => {
    if (!nama.trim()) {
      Alert.alert('Nama Kosong', 'Silakan masukkan nama penanggung jawab.');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Email Kosong', 'Silakan masukkan email perusahaan.');
      return;
    }

    if (!password) {
      Alert.alert('Password Kosong', 'Silakan masukkan kata sandi.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Password Terlalu Pendek', 'Kata sandi minimal 8 karakter.');
      return;
    }

    if (password !== konfirmasiPassword) {
      Alert.alert(
        'Password Tidak Sama',
        'Konfirmasi password harus sama dengan password.',
      );
      return;
    }

    if (!setuju) {
      Alert.alert(
        'Persetujuan Diperlukan',
        'Silakan menyetujui ketentuan layanan POLAR.',
      );
      return;
    }

    if (loading) {
      return;
    }

    try {
      setLoading(true);
      const res = await authApi.register({
        email: email.trim(),
        password,
        password_confirmation: konfirmasiPassword,
        role: 'company',
        name: nama.trim(),
        full_name: nama.trim(),
        company_name: nama.trim(),
        address: 'Belum diisi',
        terms: true,
      });
      Alert.alert(
        'Pendaftaran Terkirim',
        res?.message || 'Pendaftaran perusahaan dikirim. Akun menunggu persetujuan Admin POLAR sebelum dapat masuk.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('LoginPerusahaan'),
          },
        ],
      );
    } catch (err: any) {
      Alert.alert(
        'Registrasi Gagal',
        err?.message || 'Tidak dapat mendaftarkan akun perusahaan.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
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
          style={styles.scroll}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            {/* Title & Subtitle */}
            <Text style={styles.title}>Daftar Akun Perusahaan</Text>
            <Text style={styles.subtitle}>
              Buat akun perusahaan untuk bergabung dengan POLAR.
            </Text>

            {/* Form Card */}
            <View style={styles.formCard}>
              {/* Nama Penanggung Jawab */}
              <Text style={styles.label}>Nama Penanggung Jawab</Text>
              <View style={styles.inputWrapper}>
                <Image
                  source={ASSETS.iconUser}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
                <TextInput
                  style={styles.input}
                  value={nama}
                  onChangeText={setNama}
                  placeholder="Masukkan nama lengkap"
                  placeholderTextColor={COLORS.textMuted}
                  autoCapitalize="words"
                />
              </View>

              {/* Email Perusahaan */}
              <Text style={styles.label}>Email Perusahaan</Text>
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
                  placeholder="nama@perusahaan.com"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              {/* Password */}
              <Text style={styles.label}>Password</Text>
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
                  placeholder="Buat kata sandi"
                  placeholderTextColor={COLORS.textMuted}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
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

              {/* Password Helper */}
              <View style={styles.helperRow}>
                <Image
                  source={ASSETS.iconInfo}
                  style={styles.helperIcon}
                  resizeMode="contain"
                />
                <Text style={styles.helperText}>
                  Gunakan kata sandi yang kuat dan mudah Anda ingat.
                </Text>
              </View>

              {/* Konfirmasi Password */}
              <Text style={styles.label}>Konfirmasi Password</Text>
              <View style={styles.inputWrapper}>
                <Image
                  source={ASSETS.iconResetLock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
                <TextInput
                  style={styles.input}
                  value={konfirmasiPassword}
                  onChangeText={setKonfirmasiPassword}
                  placeholder="Masukkan ulang kata sandi"
                  placeholderTextColor={COLORS.textMuted}
                  secureTextEntry={!showKonfirmasiPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowKonfirmasiPassword(prev => !prev)}
                  activeOpacity={0.75}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Image
                    source={
                      showKonfirmasiPassword
                        ? ASSETS.iconEyeOff
                        : ASSETS.iconEyeOpen
                    }
                    style={styles.eyeIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Agreement */}
            <TouchableOpacity
              style={styles.agreementRow}
              onPress={() => setSetuju(prev => !prev)}
              activeOpacity={0.75}>
              <View
                style={[
                  styles.checkbox,
                  setuju && styles.checkboxChecked,
                ]}>
                {setuju && (
                  <Image
                    source={ASSETS.iconCheck}
                    style={styles.checkMarkIcon}
                    resizeMode="contain"
                  />
                )}
              </View>

              <Text style={styles.agreementText}>
                Saya menyetujui{' '}
                <Text style={styles.boldText}>Ketentuan Layanan POLAR</Text>{' '}
                serta <Text style={styles.boldText}>kebijakan privasi</Text>{' '}
                data mitra vokasi Polinela.
              </Text>
            </TouchableOpacity>

            {/* Register Button */}
            <TouchableOpacity
              style={styles.registerButton}
              onPress={handleDaftar}
              activeOpacity={0.82}>
              <Text style={styles.registerButtonText}>Daftar Sekarang</Text>
            </TouchableOpacity>

            {/* Login Link */}
            <View style={styles.loginRow}>
              <Text style={styles.loginText}>Sudah memiliki akun? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('LoginPerusahaan')}
                activeOpacity={0.75}>
                <Text style={styles.loginLink}>Masuk</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  scroll: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingBottom: 34,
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

  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  title: {
    fontSize: 28,
    lineHeight: 35,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
    marginBottom: 18,
  },

  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '800',
    color: COLORS.navy,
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
    marginBottom: 12,
  },
  inputIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.textSecondary,
  },
  input: {
    flex: 1,
    height: 48,
    paddingVertical: 0,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.navy,
  },

  eyeButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.textSecondary,
  },

  helperRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: -4,
    marginBottom: 14,
    gap: 6,
  },
  helperIcon: {
    width: 14,
    height: 14,
    marginTop: 1,
    tintColor: COLORS.textMuted,
  },
  helperText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textSecondary,
  },

  agreementRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 16,
    paddingHorizontal: 2,
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    borderRadius: 6,
    backgroundColor: COLORS.white,
    marginTop: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  boldText: {
    color: COLORS.navy,
    fontWeight: '800',
  },

  registerButton: {
    height: 50,
    backgroundColor: COLORS.navyDeep,
    borderRadius: 12,
    marginTop: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },

  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  loginText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  loginLink: {
    fontSize: 13,
    color: COLORS.navy,
    fontWeight: '900',
  },
});

export default RegistrasiPerusahaanScreen;