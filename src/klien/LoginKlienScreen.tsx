import React, {useState} from 'react';
import {
  Alert,
  Image,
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

import {
  KlienUser,
  loginDemoKlien,
  saveKlienSession,
} from './authSession';

/* ============================================================
   ASSETS
============================================================ */

const logoPolar = require('../assets/klien/loginKlien/logoPolar.png');
const iconProfile = require('../assets/klien/loginKlien/iconProfile.png');
const iconBack = require('../assets/klien/loginKlien/iconBack.png');
const iconLock = require('../assets/klien/loginKlien/iconLock.png');
const iconArrowRight = require('../assets/klien/loginKlien/iconArrowRight.png');
const iconGoogle = require('../assets/klien/loginKlien/iconGoogle.png');

/* ============================================================
   COLORS
============================================================ */

const COLORS = {
  background: '#F8FAFC',
  white: '#FFFFFF',
  navy: '#062D47',
  text: '#062D47',
  textSecondary: '#596771',
  border: '#F0F4F8',
  blueSoft: '#EBF4FA',
  accentBlue: '#286184',
};

type Props = {
  navigation: any;
};

export default function LoginKlienScreen({navigation}: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Login Gagal', 'Email dan kata sandi wajib diisi.');
      return;
    }

    try {
      setLoading(true);

      if (email.trim().toLowerCase() === 'klien@demo.com') {
        await loginDemoKlien(email, password);

        navigation.navigate('VerifikasiOTPRegistrasiKlien', {
          email: 'klien@demo.com',
          demoMode: true,
          otpCode: '123456',
        });

        return;
      }

      const response = await fetch(
        'http://10.0.2.2:5000/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        Alert.alert(
          'Login Gagal',
          data.message || 'Email atau kata sandi salah.',
        );
        return;
      }

      const token =
        data.token ||
        data.accessToken ||
        data.access_token ||
        data.data?.token ||
        '';

      const rawUser =
        data.user ||
        data.data?.user ||
        data.data ||
        {};

      const userData: KlienUser = {
        id: rawUser.id,
        email: rawUser.email || email.trim(),
        name:
          rawUser.name ||
          rawUser.nama ||
          rawUser.fullName ||
          rawUser.username,
        nama: rawUser.nama,
        fullName: rawUser.fullName,
        role: rawUser.role,
      };

      await saveKlienSession(token, userData);

      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'DashboardKlien',
            params: {
              user: userData,
            },
          },
        ],
      });
    } catch (error) {
      Alert.alert(
        'Login Gagal',
        error instanceof Error
          ? error.message
          : 'Tidak dapat terhubung ke server.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmail('klien@demo.com');
    setPassword('klien123');

    try {
      setLoading(true);

      await loginDemoKlien(
        'klien@demo.com',
        'klien123',
      );

      navigation.navigate('VerifikasiOTPRegistrasiKlien', {
        email: 'klien@demo.com',
        demoMode: true,
        otpCode: '123456',
      });
    } catch (error) {
      Alert.alert(
        'Login Gagal',
        error instanceof Error
          ? error.message
          : 'Gagal login demo.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>

            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
              activeOpacity={0.7}>
              <Image
                source={iconBack}
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <View style={styles.logoContainer}>
              <Image
                source={logoPolar}
                style={styles.logoImage}
                resizeMode="contain"
              />

              <Text style={styles.logoText}>
                POLAR
              </Text>
            </View>

          </View>

          <TouchableOpacity
            style={styles.profileCircle}
            activeOpacity={0.8}>
            <Image
              source={iconProfile}
              style={styles.profileIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          {/* TITLE SECTION */}
          <View style={styles.titleContainer}>
            <View style={styles.badge}>
              <Text style={styles.badgeIcon}>
                💼
              </Text>

              <Text style={styles.badgeText}>
                Klien Individu / UMKM
              </Text>
            </View>

            <Text style={styles.title}>
              Login Klien
            </Text>

            <Text style={styles.subtitle}>
              Selamat datang kembali! Masuk untuk
              mengelola proyek freelance dan talenta
              mahasiswa POLAR.
            </Text>
          </View>

          {/* LOGIN CARD */}
          <View style={styles.card}>

            {/* EMAIL */}
            <Text style={styles.label}>
              Email
            </Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputIcon}>
                ✉
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Masukkan alamat email Anda"
                placeholderTextColor="#8A9BAA"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <Text style={styles.emailHelper}>
              Gunakan email aktif Anda yang terdaftar
              di akun Klien.
            </Text>

            {/* PASSWORD */}
            <Text
              style={[
                styles.label,
                {
                  marginTop: 15,
                },
              ]}>
              Kata Sandi
            </Text>

            <View style={styles.inputWrapper}>

              <Image
                source={iconLock}
                style={styles.lockIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.input}
                placeholder="Masukkan kata sandi"
                placeholderTextColor="#8A9BAA"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />

              <TouchableOpacity
                onPress={() =>
                  setShowPassword(!showPassword)
                }
                style={styles.eyeBtn}>

                <View style={styles.eyeIconContainer}>
                  <View style={styles.eyeOuter}>
                    <View style={styles.eyeInner} />
                  </View>

                  {!showPassword && (
                    <View style={styles.eyeSlash} />
                  )}
                </View>

              </TouchableOpacity>
            </View>

            {/* REMEMBER + FORGOT */}
            <View style={styles.optionsRow}>

              <TouchableOpacity
                style={styles.rememberContainer}
                onPress={() =>
                  setRememberMe(!rememberMe)
                }
                activeOpacity={0.7}>

                <View
                  style={[
                    styles.checkbox,
                    rememberMe &&
                      styles.checkboxChecked,
                  ]}>

                  {rememberMe && (
                    <Text style={styles.checkMark}>
                      ✓
                    </Text>
                  )}

                </View>

                <Text style={styles.rememberText}>
                  Ingat saya
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  navigation.navigate(
                    'LupaPasswordKlien',
                  )
                }>
                <Text style={styles.forgotText}>
                  Lupa kata sandi?
                </Text>
              </TouchableOpacity>

            </View>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                loading &&
                  styles.loginButtonDisabled,
              ]}
              activeOpacity={0.8}
              onPress={handleLogin}
              disabled={loading}>

              <View style={styles.buttonContent}>
                <Text style={styles.loginButtonText}>
                  {loading
                    ? 'Memproses...'
                    : 'Masuk'}
                </Text>

                {!loading && (
                  <Image
                    source={iconArrowRight}
                    style={styles.loginArrow}
                    resizeMode="contain"
                  />
                )}
              </View>

            </TouchableOpacity>

            {/* DEMO ACCOUNT */}
            <View style={styles.demoCard}>

              <View style={styles.demoBadgeRow}>
                <View style={styles.demoBadge}>
                  <Text style={styles.demoBadgeText}>
                    DEMO MODE
                  </Text>
                </View>

                <Text style={styles.demoHintText}>
                  Akun uji aplikasi
                </Text>
              </View>

              <View style={styles.demoCredentialRow}>

                <View style={styles.demoCredential}>
                  <Text
                    style={
                      styles.demoCredentialLabel
                    }>
                    Email
                  </Text>

                  <Text
                    style={
                      styles.demoCredentialValue
                    }>
                    klien@demo.com
                  </Text>
                </View>

                <View style={styles.demoCredential}>
                  <Text
                    style={
                      styles.demoCredentialLabel
                    }>
                    Kata sandi
                  </Text>

                  <Text
                    style={
                      styles.demoCredentialValue
                    }>
                    klien123
                  </Text>
                </View>

              </View>

              <TouchableOpacity
                style={[
                  styles.demoButton,
                  loading &&
                    styles.loginButtonDisabled,
                ]}
                activeOpacity={0.85}
                onPress={handleDemoLogin}
                disabled={loading}>

                <Text style={styles.demoButtonText}>
                  {loading
                    ? 'Memproses...'
                    : 'Masuk ke Mode Demo'}
                </Text>

                {!loading && (
                  <Image
                    source={iconArrowRight}
                    style={styles.demoButtonArrow}
                    resizeMode="contain"
                  />
                )}

              </TouchableOpacity>

            </View>

            {/* OR SEPARATOR */}
            <View style={styles.orRow}>
              <View style={styles.orLine} />

              <Text style={styles.orText}>
                atau
              </Text>

              <View style={styles.orLine} />
            </View>

            {/* GOOGLE LOGIN */}
            <TouchableOpacity
              style={styles.googleButton}
              activeOpacity={0.8}>

              <View
                style={styles.googleIconContainer}>
                <Image
                  source={iconGoogle}
                  style={styles.googleIcon}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.googleText}>
                Masuk dengan Google
              </Text>

            </TouchableOpacity>

          </View>

          {/* REGISTER */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>
              Belum punya akun?
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                navigation.navigate(
                  'RegistrasiKlien',
                )
              }>

              <Text style={styles.registerLink}>
                Daftar sekarang
              </Text>

            </TouchableOpacity>
          </View>

        </ScrollView>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  container: {
    flexGrow: 1,
    paddingBottom: 40,
    backgroundColor: COLORS.background,
  },

  /* ============================================================
     HEADER
  ============================================================ */

  header: {
    height:
      Platform.OS === 'android'
        ? 64 + (StatusBar.currentHeight || 0)
        : 100,

    paddingHorizontal: 20,

    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 40,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: COLORS.white,

    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F8',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  backIcon: {
    width: 22,
    height: 22,
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoImage: {
    width: 34,
    height: 34,
    marginRight: 10,
  },

  logoText: {
    color: COLORS.navy,
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  profileCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  profileIcon: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },

  /* ============================================================
     TITLE
  ============================================================ */

  titleContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EBF4FA',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },

  badgeIcon: {
    fontSize: 14,
    marginRight: 6,
  },

  badgeText: {
    color: '#286184',
    fontSize: 12,
    fontWeight: 'bold',
  },

  title: {
    color: COLORS.navy,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },

  /* ============================================================
     CARD
  ============================================================ */

  card: {
    marginHorizontal: 24,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,

    elevation: 2,
  },

  label: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  inputWrapper: {
    height: 56,
    backgroundColor: '#EDF4FB',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  inputIcon: {
    fontSize: 20,
    color: '#8A9BAA',
    marginRight: 12,
  },

  emailHelper: {
    fontSize: 12,
    color: '#8A9BAA',
    lineHeight: 18,
    marginTop: 8,
  },

  lockIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },

  input: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 15,
  },

  eyeBtn: {
    padding: 5,
  },

  eyeIconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  eyeOuter: {
    width: 20,
    height: 12,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#8A9BAA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  eyeInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8A9BAA',
  },

  eyeSlash: {
    position: 'absolute',
    width: 2,
    height: 20,
    backgroundColor: '#8A9BAA',
    transform: [
      {
        rotate: '45deg',
      },
    ],
  },

  /* ============================================================
     OPTIONS
  ============================================================ */

  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 24,
  },

  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 4,
    marginRight: 10,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkboxChecked: {
    borderColor: COLORS.navy,
  },

  checkMark: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: 'bold',
  },

  rememberText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },

  forgotText: {
    color: '#286184',
    fontSize: 14,
    fontWeight: 'bold',
  },

  /* ============================================================
     LOGIN BUTTON
  ============================================================ */

  loginButton: {
    height: 56,
    borderRadius: 12,
    backgroundColor: COLORS.navy,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loginButtonDisabled: {
    opacity: 0.7,
  },

  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loginButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },

  loginArrow: {
    width: 20,
    height: 20,
    marginLeft: 10,
  },

  /* ============================================================
     DEMO
  ============================================================ */

  demoCard: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CFE3D7',
    backgroundColor: '#F5FBF7',
    padding: 12,
  },

  demoBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  demoBadge: {
    backgroundColor: '#DFF3E6',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  demoBadgeText: {
    color: '#2C7A4B',
    fontSize: 9,
    fontWeight: '800',
  },

  demoHintText: {
    color: '#7A8B82',
    fontSize: 11,
  },

  demoCredentialRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },

  demoCredential: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E4ECE7',
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  demoCredentialLabel: {
    color: '#8A9BAA',
    fontSize: 9,
  },

  demoCredentialValue: {
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 3,
  },

  demoButton: {
    height: 44,
    borderRadius: 9,
    backgroundColor: '#2E8B57',
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  demoButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },

  demoButtonArrow: {
    width: 18,
    height: 18,
    marginLeft: 8,
  },

  /* ============================================================
     OR
  ============================================================ */

  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },

  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  orText: {
    marginHorizontal: 12,
    color: '#8A9BAA',
    fontSize: 14,
  },

  /* ============================================================
     GOOGLE
  ============================================================ */

  googleButton: {
    height: 56,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  googleIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,

    elevation: 1,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },

  googleIcon: {
    width: 18,
    height: 18,
  },

  googleText: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: 'bold',
  },

  /* ============================================================
     REGISTER
  ============================================================ */

  registerContainer: {
    marginTop: 32,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  registerText: {
    color: COLORS.textSecondary,
    fontSize: 15,
  },

  registerLink: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 5,
    textDecorationLine: 'underline',
  },
});