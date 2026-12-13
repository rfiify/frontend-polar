import React, { useState } from 'react';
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
import { useAuth } from '../auth/AuthContext';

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

// Sesuaikan nama file dan path folder assets dengan struktur proyek lo
const ASSETS = {
  logoPolar: require('../assets/klien/logo-polar.png'),
  iconBack: require('../assets/klien/ic-back.png'),
  iconProfile: require('../assets/klien/ic-profile.png'),
  iconBadgeStore: require('../assets/klien/ic-store.png'),
  iconMail: require('../assets/klien/ic-mail.png'),
  iconLock: require('../assets/klien/ic-lock.png'),
  iconEyeOpen: require('../assets/klien/ic-eye-open.png'),
  iconEyeClosed: require('../assets/klien/ic-eye-closed.png'),
  iconArrowRight: require('../assets/klien/ic-arrow-right.png'),
  iconGoogle: require('../assets/klien/ic-google.png'),
};

const COLORS = {
  background: '#F4F8FB',
  white: '#FFFFFF',
  navy: '#062D47',
  text: '#062D47',
  textSecondary: '#5B6A77',
  border: '#E6EEF5',
  blueSoft: '#EBF4FA',
  accentBlue: '#286184',
};

type Props = {
  navigation: any;
};

export default function LoginKlienScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword(prev => !prev);
  };

  const handleBackToRoleSelection = () => {
    navigation.navigate('RoleSelection');
  };

  const handleLogin = async () => {
    const emailTrimmed = email.trim();

    if (!emailTrimmed || !password.trim()) {
      Alert.alert('Login Gagal', 'Email dan kata sandi wajib diisi.');
      return;
    }

    try {
      setLoading(true);
<<<<<<< HEAD
      const response = await fetch('http://10.0.2.2:5000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: emailTrimmed,
          password: password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        Alert.alert('Login Gagal', data.message || 'Email atau kata sandi salah.');
        return;
      }

      Alert.alert('Login Berhasil', 'Selamat datang kembali di POLAR!', [
        {
          text: 'OK',
          onPress: () => {
            // Sesuaikan dengan nama route BerandaKlienScreen.tsx di navigator lo
            navigation.replace('BerandaKlien');
          },
        },
      ]);
=======

      await login(email.trim(), password, 'client');

      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'DashboardKlien',
          },
        ],
      });
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>

            <TouchableOpacity
              onPress={handleBackToRoleSelection}
              style={styles.backButton}
<<<<<<< HEAD
              activeOpacity={0.7}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Image
                source={ASSETS.iconBack}
=======
              activeOpacity={0.7}>
              <Image
                source={iconBack}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <View style={styles.logoContainer}>
              <Image
<<<<<<< HEAD
                source={ASSETS.logoPolar}
                style={styles.logoImage}
                resizeMode="contain"
              />
              <Text style={styles.logoText}>POLAR</Text>
=======
                source={logoPolar}
                style={styles.logoImage}
                resizeMode="contain"
              />

              <Text style={styles.logoText}>
                POLAR
              </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </View>

          </View>

<<<<<<< HEAD
          <TouchableOpacity style={styles.profileButton} activeOpacity={0.8}>
            <Image
              source={ASSETS.iconProfile}
=======
          <TouchableOpacity
            style={styles.profileCircle}
            activeOpacity={0.8}>
            <Image
              source={iconProfile}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
              <Image
                source={ASSETS.iconBadgeStore}
                style={styles.badgeIcon}
                resizeMode="contain"
              />
              <Text style={styles.badgeText}>Klien Individu / UMKM</Text>
=======
              <Text style={styles.badgeIcon}>
                💼
              </Text>

              <Text style={styles.badgeText}>
                Klien Individu / UMKM
              </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
              <Image
                source={ASSETS.iconMail}
                style={styles.inputIcon}
                resizeMode="contain"
              />
=======
              <Text style={styles.inputIcon}>
                ✉
              </Text>

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              <TextInput
                style={styles.input}
                placeholder="Masukkan alamat email Anda"
                placeholderTextColor="#8E9BA8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
<<<<<<< HEAD
            <Text style={styles.emailHelper}>
              Gunakan email aktif Anda yang terdaftar di akun Klien.
            </Text>

            {/* PASSWORD */}
            <Text style={[styles.label, {marginTop: 18}]}>Kata Sandi</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={ASSETS.iconLock}
                style={styles.inputIcon}
                resizeMode="contain"
              />
=======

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

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              <TextInput
                style={styles.input}
                placeholder="Masukkan kata sandi"
                placeholderTextColor="#8E9BA8"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
<<<<<<< HEAD
              <TouchableOpacity
                onPress={handleTogglePassword}
                style={styles.eyeBtn}
                activeOpacity={0.7}
                hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
                accessibilityLabel={
                  showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
                }>
                <Image
                  source={showPassword ? ASSETS.iconEyeOpen : ASSETS.iconEyeClosed}
                  style={styles.eyeIcon}
                  resizeMode="contain"
                />
=======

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

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              </TouchableOpacity>
            </View>

            {/* REMEMBER + FORGOT */}
            <View style={styles.optionsRow}>

              <TouchableOpacity
                style={styles.rememberContainer}
<<<<<<< HEAD
                onPress={() => setRememberMe(prev => !prev)}
                activeOpacity={0.7}>
                <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                  {rememberMe && <Text style={styles.checkMark}>✓</Text>}
=======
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

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
              style={[styles.loginButton, loading && styles.loginButtonDisabled]}
              activeOpacity={0.85}
=======
              style={[
                styles.loginButton,
                loading &&
                styles.loginButtonDisabled,
              ]}
              activeOpacity={0.8}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              onPress={handleLogin}
              disabled={loading}>

              <View style={styles.buttonContent}>
                <Text style={styles.loginButtonText}>
                  {loading
                    ? 'Memproses...'
                    : 'Masuk'}
                </Text>
<<<<<<< HEAD
                {!loading && (
                  <Image
                    source={ASSETS.iconArrowRight}
                    style={styles.loginArrowIcon}
=======

                {!loading && (
                  <Image
                    source={iconArrowRight}
                    style={styles.loginArrow}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                    resizeMode="contain"
                  />
                )}
              </View>

            </TouchableOpacity>

            {/* OR SEPARATOR */}
            <View style={styles.orRow}>
              <View style={styles.orLine} />

              <Text style={styles.orText}>
                atau
              </Text>

              <View style={styles.orLine} />
            </View>

            {/* GOOGLE LOGIN */}
<<<<<<< HEAD
            <TouchableOpacity style={styles.googleButton} activeOpacity={0.85}>
              <Image
                source={ASSETS.iconGoogle}
                style={styles.googleIcon}
                resizeMode="contain"
              />
              <Text style={styles.googleText}>Masuk dengan Google</Text>
=======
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

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
    paddingBottom: 36,
    backgroundColor: COLORS.background,
  },

  /* ============================================================
     HEADER
  ============================================================ */

  header: {
<<<<<<< HEAD
    height: Platform.OS === 'android' ? 62 + (StatusBar.currentHeight || 0) : 64,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0,
=======
    height:
      Platform.OS === 'android'
        ? 64 + (StatusBar.currentHeight || 0)
        : 100,

    paddingHorizontal: 20,

    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 40,

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: COLORS.white,

    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
<<<<<<< HEAD
    width: 36,
    height: 36,
=======
    height: 40,
    width: 40,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
<<<<<<< HEAD
=======

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  backIcon: {
    width: 22,
    height: 22,
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
<<<<<<< HEAD
  logoImage: {
    width: 36,
    height: 36,
    marginRight: 10,
  },
=======

  logoImage: {
    width: 34,
    height: 34,
    marginRight: 10,
  },

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  logoText: {
    color: COLORS.navy,
    fontSize: 20,
    lineHeight: 24,
    fontWeight: '800',
    letterSpacing: 0.6,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
<<<<<<< HEAD
  profileButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
=======

  profileCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.navy,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
<<<<<<< HEAD
  profileIcon: {
    width: 38,
    height: 38,
=======

  profileIcon: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  /* ============================================================
     TITLE
  ============================================================ */

  titleContainer: {
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 18,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.blueSoft,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 14,
  },

  badgeIcon: {
    width: 14,
    height: 14,
    marginRight: 6,
  },

  badgeText: {
    color: COLORS.accentBlue,
    fontSize: 12,
    fontWeight: '700',
  },

  title: {
    color: COLORS.navy,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '800',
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
    marginHorizontal: 22,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
<<<<<<< HEAD
    shadowColor: '#0F172A',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.04,
    shadowRadius: 12,
=======

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    elevation: 2,
  },

  label: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },

  inputWrapper: {
    height: 54,
    backgroundColor: '#EEF4FA',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  inputIcon: {
    width: 18,
    height: 18,
    marginRight: 12,
  },

  emailHelper: {
    fontSize: 12,
    color: '#6E7E8D',
    lineHeight: 17,
    marginTop: 8,
  },
<<<<<<< HEAD
=======

  lockIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  input: {
    flex: 1,
    color: COLORS.navy,
    fontSize: 15,
    paddingVertical: 0,
  },

  eyeBtn: {
    padding: 4,
  },
<<<<<<< HEAD
  eyeIcon: {
    width: 20,
    height: 20,
=======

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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  /* ============================================================
     OPTIONS
  ============================================================ */

  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 22,
  },

  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#C5D0DC',
    borderRadius: 4,
    marginRight: 9,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkboxChecked: {
    borderColor: COLORS.navy,
    backgroundColor: COLORS.navy,
  },

  checkMark: {
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 14,
    fontWeight: 'bold',
  },

  rememberText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },

  forgotText: {
    color: COLORS.accentBlue,
    fontSize: 14,
    fontWeight: '700',
  },

  /* ============================================================
     LOGIN BUTTON
  ============================================================ */

  loginButton: {
    height: 54,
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
    lineHeight: 20,
    fontWeight: '700',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
<<<<<<< HEAD
  loginArrowIcon: {
    width: 18,
    height: 18,
    marginLeft: 8,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8EEF4',
  },
  orText: {
    marginHorizontal: 14,
    color: '#8E9BA8',
    fontSize: 13,
=======

  loginArrow: {
    width: 20,
    height: 20,
    marginLeft: 10,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  /* ============================================================
     GOOGLE
  ============================================================ */

  googleButton: {
    height: 52,
    borderRadius: 12,
    backgroundColor: '#F3F6F9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
<<<<<<< HEAD
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
=======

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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  googleText: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '700',
  },

  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
  },

  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },

  orText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginHorizontal: 12,
  },

  /* ============================================================
     REGISTER
  ============================================================ */

  registerContainer: {
    marginTop: 28,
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
    fontWeight: '700',
    marginLeft: 5,
    textDecorationLine: 'underline',
  },
});