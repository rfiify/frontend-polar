import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  StatusBar,
  Image,
} from 'react-native';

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

export default function LoginMahasiswaScreen({ navigation }: Props) {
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

      const response = await fetch('http://10.0.2.2:5000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert(
          'Login Gagal',
          data.message || 'Email atau kata sandi salah.',
        );
        return;
      }

<<<<<<< HEAD
      Alert.alert('Login Berhasil', 'Selamat datang kembali di POLAR!');
      navigation.replace('BerandaMahasiswa');
=======
      // Pastikan akun benar-benar mahasiswa
      if (data.data?.user?.role !== 'student') {
        Alert.alert(
          'Login Gagal',
          'Akun ini bukan akun mahasiswa.',
        );
        return;
      }

      Alert.alert(
        'Login Berhasil',
        'Selamat datang kembali di POLAR!',
      );

      // Nanti setelah halaman dashboard mahasiswa siap,
      // kita bisa arahkan ke sana di sini.
      // navigation.navigate('DashboardMahasiswa');

>>>>>>> origin/perusahaan
    } catch (error) {
      console.error('Login error:', error);

      Alert.alert(
        'Koneksi Gagal',
        'Tidak dapat terhubung ke server.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
              activeOpacity={0.7}>
              <Text style={styles.backText}>←</Text>
            </TouchableOpacity>

            <View style={styles.logoContainer}>
              <View style={styles.logoBox}>
                <Text style={styles.logoP}>P</Text>
              </View>
              <Text style={styles.logoText}>POLAR</Text>
            </View>
          </View>

          {/* Elemen Profil Header dari Asset */}
          <TouchableOpacity style={styles.profileCircle} activeOpacity={0.8}>
            <Image
              source={require('../assets/kandidat/profile-rayhan.png')}
              style={styles.profileAssetImage}
              resizeMode="cover"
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
              <Image
                source={require('../assets/Mahasiswa/grad-cap.png')}
                style={styles.badgeAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.badgeText}>Mahasiswa Polinela</Text>
            </View>

            <Text style={styles.title}>Login Mahasiswa</Text>
            <Text style={styles.subtitle}>
              Selamat datang kembali! Masuk untuk melanjutkan perjalananmu
              bersama POLAR.
            </Text>
          </View>

          {/* LOGIN CARD */}
          <View style={styles.card}>
            {/* EMAIL */}
            <View style={styles.labelRow}>
              <Text style={styles.label}>Email Kampus</Text>
              <Text style={styles.domainText}>@polinela.ac.id</Text>
            </View>

            <View style={styles.inputWrapper}>
              {/* Elemen Ikon Email dari Asset */}
              <Image
                source={require('../assets/Mahasiswa/mail.png')}
                style={styles.inputAssetIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                placeholder="Masukkan email kampus"
                placeholderTextColor="#8A9BAA"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoCircle}>
                <Text style={styles.infoI}>i</Text>
              </View>
              <Text style={styles.helperText}>
                Gunakan alamat email resmi institusi kampus Anda.
              </Text>
            </View>

            {/* PASSWORD */}
            <Text style={[styles.label, { marginTop: 15 }]}>Kata Sandi</Text>
            <View style={styles.inputWrapper}>
              {/* Elemen Ikon Gembok dari Asset */}
              <Image
                source={require('../assets/Mahasiswa/lock.png')}
                style={styles.inputAssetIcon}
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
              {/* Elemen Ikon Mata Password dari Asset */}
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeBtn}>
                <Image
                  source={
                    showPassword
                      ? require('../assets/Mahasiswa/eye-close.png')
                      : require('../assets/Mahasiswa/eye-open.png')
                  }
                  style={styles.eyeAssetIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* REMEMBER + FORGOT */}
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.rememberContainer}
                onPress={() => setRememberMe(!rememberMe)}
                activeOpacity={0.7}>
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && styles.checkboxChecked,
                  ]}>
                  {rememberMe && <Text style={styles.checkMark}>✓</Text>}
                </View>
                <Text style={styles.rememberText}>Ingat saya</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('LupaPasswordMahasiswa')}>
                <Text style={styles.forgotText}>Lupa kata sandi?</Text>
              </TouchableOpacity>
            </View>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.loginButtonDisabled,
              ]}
              activeOpacity={0.8}
              onPress={handleLogin}
              disabled={loading}>
              <View style={styles.buttonContent}>
                <Text style={styles.loginButtonText}>
                  {loading ? 'Memproses...' : 'Masuk'}
                </Text>

                {!loading && <Text style={styles.loginArrow}>→</Text>}
              </View>
            </TouchableOpacity>
          </View>

          {/* REGISTER */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Belum punya akun?</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('RegisterMahasiswa')}>
              <Text style={styles.registerLink}>Daftar sekarang</Text>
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
  header: {
    height:
      Platform.OS === 'android' ? 64 + (StatusBar.currentHeight || 0) : 100,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 40,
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
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  backText: {
    fontFamily: 'Inter-Bold',
    fontSize: 36,
    color: '#062D47',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logoP: {
    fontFamily: 'Inter-Bold',
    color: COLORS.white,
    fontSize: 20,
  },
  logoText: {
    fontFamily: 'Inter-Bold',
    color: COLORS.navy,
    fontSize: 22,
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
  profileAssetImage: {
    width: '100%',
    height: '100%',
  },
  titleContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FA',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
    gap: 6,
  },
  badgeAssetIcon: {
    width: 14,
    height: 14,
  },
  badgeText: {
    fontFamily: 'Inter-Bold',
    color: '#286184',
    fontSize: 12,
  },
  title: {
    fontFamily: 'Inter-Bold',
    color: COLORS.navy,
    fontSize: 32,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    marginHorizontal: 24,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontFamily: 'Inter-Bold',
    color: COLORS.navy,
    fontSize: 14,
  },
  domainText: {
    fontFamily: 'Inter-Bold',
    color: '#286184',
    fontSize: 12,
  },
  inputWrapper: {
    height: 56,
    backgroundColor: '#EDF4FB',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  inputAssetIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: '#8A9BAA',
  },
  input: {
    fontFamily: 'Inter-Regular',
    flex: 1,
    color: COLORS.navy,
    fontSize: 15,
  },
  eyeBtn: {
    padding: 5,
  },
  eyeAssetIcon: {
    width: 22,
    height: 22,
    tintColor: '#8A9BAA',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  infoCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#8A9BAA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  infoI: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#8A9BAA',
  },
  helperText: {
    fontFamily: 'Inter-Regular',
    color: '#8A9BAA',
    fontSize: 12,
    flex: 1,
  },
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
    fontFamily: 'Inter-Bold',
    color: COLORS.navy,
    fontSize: 14,
  },
  rememberText: {
    fontFamily: 'Inter-Regular',
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  forgotText: {
    fontFamily: 'Inter-Bold',
    color: '#286184',
    fontSize: 14,
  },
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
    fontFamily: 'Inter-Bold',
    color: COLORS.white,
    fontSize: 16,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  loginArrow: {
    fontFamily: 'Inter-Bold',
    color: COLORS.white,
    fontSize: 26,
    marginLeft: 10,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  registerContainer: {
    marginTop: 32,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerText: {
    fontFamily: 'Inter-Regular',
    color: COLORS.textSecondary,
    fontSize: 15,
  },
  registerLink: {
    fontFamily: 'Inter-Bold',
    color: COLORS.navy,
    fontSize: 15,
    marginLeft: 5,
    textDecorationLine: 'underline',
  },
});