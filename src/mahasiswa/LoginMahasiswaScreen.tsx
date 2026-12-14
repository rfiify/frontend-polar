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
import { useAuth } from '../auth/AuthContext';

const ASSETS: Record<string, ImageSourcePropType> = {
  logoPolar: require('../assets/loginMahasiswa/logoPolar.png'),
  iconBack: require('../assets/loginMahasiswa/iconArrowBack.png'),
  iconGraduation: require('../assets/loginMahasiswa/iconGraduation.png'),
  iconMail: require('../assets/loginMahasiswa/iconMail.png'),
  iconInfo: require('../assets/loginMahasiswa/iconInfoCircle.png'),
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
};

type Props = {
  navigation: any;
  route?: any;
};

const LoginMahasiswaScreen = ({ navigation, route }: Props) => {
  const [email, setEmail] = useState(String(route?.params?.email || ''));
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      Alert.alert('Email Kosong', 'Silakan masukkan email kampus Anda.');
      return;
    }

    if (!trimmedEmail.endsWith('@student.polinela.ac.id')) {
      Alert.alert(
        'Email Tidak Valid',
        'Gunakan email mahasiswa (@student.polinela.ac.id).',
      );
      return;
    }

    if (!password) {
      Alert.alert('Password Kosong', 'Silakan masukkan kata sandi.');
      return;
    }

    setLoading(true);

    try {
      await login(trimmedEmail, password, 'student');
      navigation.reset({
        index: 0,
        routes: [{ name: 'BerandaMahasiswa' }],
      });
    } catch (error: any) {
      Alert.alert(
        'Login Gagal',
        error?.message || 'Email atau kata sandi tidak sesuai.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('LupaPasswordMahasiswa');
  };

  const handleRegister = () => {
    navigation.navigate('RegisterMahasiswa');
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
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: 'RoleSelection' }],
              })
            }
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
          {/* Badge */}
          <View style={styles.badge}>
            <Image
              source={ASSETS.iconGraduation}
              style={styles.badgeIcon}
              resizeMode="contain"
            />
            <Text style={styles.badgeText}>Mahasiswa Polinela</Text>
          </View>

          {/* Title & Subtitle */}
          <Text style={styles.title}>Login Mahasiswa</Text>
          <Text style={styles.subtitle}>
            Selamat datang kembali! Masuk untuk melanjutkan perjalananmu
            bersama POLAR.
          </Text>

          {/* Form Card */}
          <View style={styles.loginCard}>
            {/* Email Kampus */}
            <View style={styles.emailLabelRow}>
              <Text style={styles.labelNoMargin}>Email Kampus</Text>
              <Text style={styles.domainHint}>@student.polinela.ac.id</Text>
            </View>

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
                placeholder="Masukkan email kampus"
                placeholderTextColor={COLORS.textMuted}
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
                Gunakan alamat email resmi institusi kampus Anda.
              </Text>
            </View>

            {/* Kata Sandi */}
            <Text style={[styles.label, styles.passwordLabel]}>Kata Sandi</Text>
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
                placeholder="Masukkan kata sandi"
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

            {/* Options Row */}
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.rememberRow}
                onPress={() => setRememberMe(prev => !prev)}
                activeOpacity={0.75}>
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && styles.checkboxChecked,
                  ]}>
                  {rememberMe && (
                    <Image
                      source={ASSETS.iconCheck}
                      style={styles.checkMarkIcon}
                      resizeMode="contain"
                    />
                  )}
                </View>
                <Text style={styles.rememberText}>Ingat saya</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleForgotPassword}
                activeOpacity={0.75}>
                <Text style={styles.forgotText}>Lupa kata sandi?</Text>
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.loginButtonDisabled,
              ]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.82}>
              <Text style={styles.loginButtonText}>
                {loading ? 'Memproses...' : 'Masuk'}
              </Text>
              {!loading && (
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.loginArrowIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
          </View>

          {/* Register Link */}
          <View style={styles.registerRow}>
            <Text style={styles.registerText}>Belum punya akun? </Text>
            <TouchableOpacity onPress={handleRegister} activeOpacity={0.75}>
              <Text style={styles.registerLink}>Daftar sekarang</Text>
            </TouchableOpacity>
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

  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.badgeBg,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
    marginBottom: 12,
  },
  badgeIcon: {
    width: 15,
    height: 15,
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
    marginBottom: 6,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },

  loginCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emailLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelNoMargin: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },
  domainHint: {
    color: COLORS.badgeText,
    fontSize: 12.5,
    fontWeight: '700',
  },
  label: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  passwordLabel: {
    marginTop: 16,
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

  helperRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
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

  eyeButton: {
    padding: 4,
  },
  eyeIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.textSecondary,
  },

  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  rememberText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  forgotText: {
    color: COLORS.badgeText,
    fontSize: 13,
    fontWeight: '800',
  },

  loginButton: {
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  loginButtonDisabled: {
    opacity: 0.65,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  loginArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  registerText: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
  },
  registerLink: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '900',
    textDecorationLine: 'underline',
  },
});

export default LoginMahasiswaScreen;