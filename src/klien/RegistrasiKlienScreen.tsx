import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import {authApi} from '../services/auth.api';

/* ============================================================
  ASSETS
============================================================ */

const iconBack = require('../assets/klien/loginKlien/iconBack.png');
const iconProfile = require('../assets/klien/loginKlien/iconProfile.png');
const iconClient = require('../assets/klien/loginKlien/iconClient.png');
const iconGoogle = require('../assets/klien/loginKlien/iconGoogle.png');
const iconBusiness = require('../assets/klien/loginKlien/iconBusiness.png');
const iconEmail = require('../assets/klien/loginKlien/iconEmail.png');
const iconPassword = require('../assets/klien/loginKlien/iconPassword.png');
const iconEye = require('../assets/klien/loginKlien/iconEye.png');
const iconArrowRight = require('../assets/klien/loginKlien/iconArrowRight.png');

const COLORS = {
  background: '#E9EEF2',
  white: '#FFFFFF',
  navy: '#062D47',
  text: '#173A50',
  textSecondary: '#596771',
  border: '#E8EEF3',
  input: '#EAF4FC',
  blueSoft: '#DCEFFC',
  blueIcon: '#2B6B8E',
  greyLight: '#8A9BA7',
  greyLabel: '#7B8790',
  navyDark: '#073650',
  buttonNavy: '#123F5A',
  green: '#38A169',
};

export default function RegistrasiKlienScreen({navigation}: any) {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nama.trim() || !email.trim() || !password.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Silakan lengkapi nama, email, dan kata sandi.',
      );
      return;
    }

    if (!agree) {
      Alert.alert(
        'Persetujuan Diperlukan',
        'Silakan setujui Ketentuan Layanan & Kebijakan Privasi.',
      );
      return;
    }

    if (loading) {
      return;
    }

    try {
      setLoading(true);
      await authApi.register({
        email: email.trim(),
        password,
        role: 'client',
        name: nama.trim(),
      });
      navigation.navigate('VerifikasiOTPRegistrasiKlien', {
        email: email.trim(),
      });
    } catch (err: any) {
      Alert.alert(
        'Registrasi Gagal',
        err?.message || 'Tidak dapat mendaftarkan akun klien.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#E9EEF2"
      />

      {/* =====================================================
          WHITE LAYER DI ATAS BACKGROUND ABU
      ===================================================== */}
      <View style={styles.pageLayer}>
        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

          {/* ================= HEADER ================= */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>
              <Image
                source={iconBack}
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              Daftar Akun
            </Text>

            <View style={styles.clientBadge}>
              <Image
                source={iconClient}
                style={styles.clientIcon}
                resizeMode="contain"
              />

              <Text style={styles.clientBadgeText}>
                POLAR Client
              </Text>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}>

            <View style={styles.content}>

              {/* ================= ROLE BADGE ================= */}
              <View style={styles.roleBadge}>
                <Image
                  source={iconBusiness}
                  style={styles.roleIcon}
                  resizeMode="contain"
                />

                <Text style={styles.roleText}>
                  Klien / Pemberi Proyek
                </Text>
              </View>

              {/* ================= TITLE ================= */}
              <Text style={styles.title}>
                Daftar Akun Klien
              </Text>

              <Text style={styles.subtitle}>
                Rekrut talenta mahasiswa dan kelola proyek freelance.
              </Text>

              {/* ================= GOOGLE BUTTON ================= */}
              <TouchableOpacity
                style={styles.googleButton}
                activeOpacity={0.8}>

                <Image
                  source={iconGoogle}
                  style={styles.googleLogo}
                  resizeMode="contain"
                />

                <Text style={styles.googleText}>
                  Daftar Cepat dengan Google
                </Text>
              </TouchableOpacity>

              {/* ================= DIVIDER ================= */}
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />

                <Text style={styles.dividerText}>
                  ATAU VIA EMAIL
                </Text>

                <View style={styles.dividerLine} />
              </View>

              {/* ================= INPUT NAMA ================= */}
              <View style={styles.inputSection}>
                <Text style={styles.label}>
                  Nama Lengkap / Nama Bisnis{' '}
                  <Text style={styles.required}>*</Text>
                </Text>

                <View style={styles.inputWrapper}>
                  <View style={styles.inputIconContainer}>
                    <Image
                      source={iconBusiness}
                      style={styles.inputIcon}
                      resizeMode="contain"
                    />
                  </View>

                  <TextInput
                    value={nama}
                    onChangeText={setNama}
                    placeholder="Nama lengkap atau bisnis"
                    placeholderTextColor="#A4B3C4"
                    style={styles.input}
                  />
                </View>
              </View>

              {/* ================= INPUT EMAIL ================= */}
              <View style={styles.inputSection}>
                <View style={styles.labelRow}>
                  <Text style={styles.label}>
                    Email{' '}
                    <Text style={styles.required}>*</Text>
                  </Text>

                  <Text style={styles.labelHint}>
                    Gmail / Email pribadi
                  </Text>
                </View>

                <View style={styles.inputWrapper}>
                  <View style={styles.inputIconContainer}>
                    <Image
                      source={iconEmail}
                      style={styles.inputIcon}
                      resizeMode="contain"
                    />
                  </View>

                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="nama@email.com"
                    placeholderTextColor="#A4B3C4"
                    style={styles.input}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* ================= INPUT PASSWORD ================= */}
              <View style={styles.inputSection}>
                <Text style={styles.label}>
                  Kata Sandi{' '}
                  <Text style={styles.required}>*</Text>
                </Text>

                <View style={styles.inputWrapper}>
                  <View style={styles.inputIconContainer}>
                    <Image
                      source={iconPassword}
                      style={styles.inputIcon}
                      resizeMode="contain"
                    />
                  </View>

                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Minimal 8 karakter"
                    placeholderTextColor="#A4B3C4"
                    style={styles.input}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />

                  <TouchableOpacity
                    onPress={() =>
                      setShowPassword(!showPassword)
                    }
                    style={styles.eyeButton}>
                    <Image
                      source={iconEye}
                      style={styles.eyeIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* ================= AGREEMENT ================= */}
              <TouchableOpacity
                style={styles.agreementRow}
                activeOpacity={0.8}
                onPress={() => setAgree(!agree)}>

                <View
                  style={[
                    styles.checkbox,
                    agree && styles.checkboxActive,
                  ]}>
                  {agree && (
                    <Text style={styles.checkmark}>
                      ✓
                    </Text>
                  )}
                </View>

                <Text style={styles.agreementText}>
                  Saya menyetujui{' '}
                  <Text style={styles.agreementLink}>
                    Ketentuan Layanan
                  </Text>{' '}
                  &{' '}
                  <Text style={styles.agreementLink}>
                    Kebijakan Privasi
                  </Text>{' '}
                  POLAR.
                </Text>
              </TouchableOpacity>

              {/* ================= REGISTER BUTTON ================= */}
              <TouchableOpacity
                style={[
                  styles.registerButton,
                  !agree && {opacity: 0.8},
                ]}
                activeOpacity={0.85}
                onPress={handleRegister}>

                <Text style={styles.registerButtonText}>
                  Daftarkan Akun
                </Text>

                <Image
                  source={iconArrowRight}
                  style={styles.btnArrowIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              {/* ================= LOGIN LINK ================= */}
              <View style={styles.loginRow}>
                <Text style={styles.loginQuestion}>
                  Sudah punya akun?{' '}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('LoginKlien')
                  }>
                  <Text style={styles.loginLink}>
                    Masuk di sini
                  </Text>
                </TouchableOpacity>
              </View>

            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  /* ============================================================
     BACKGROUND + WHITE LAYER
  ============================================================ */

  safeArea: {
    flex: 1,
    backgroundColor: '#E9EEF2',
  },

  pageLayer: {
    flex: 1,
    backgroundColor: '#FFFFFF',

    /*
     * Layer putih dibuat sedikit masuk dari sisi layar
     * supaya background abu-abu tetap terlihat seperti Figma.
     */
    marginHorizontal: 6,
    marginTop: 4,
    marginBottom: 0,

    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,

    overflow: 'hidden',
  },

  keyboard: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  /* ================= HEADER ================= */

  header: {
    height: 110,
    paddingTop: 45,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backIcon: {
    width: 22,
    height: 22,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#062D47',
    marginLeft: 5,
  },

  clientBadge: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  clientIcon: {
    width: 15,
    height: 15,
    marginRight: 6,
  },

  clientBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4A5568',
  },

  /* ================= CONTENT ================= */

  content: {
    paddingHorizontal: 25,
    paddingTop: 20,
  },

  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF4FE',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 15,
  },

  roleIcon: {
    width: 17,
    height: 17,
    marginRight: 8,
  },

  roleText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2B6B8E',
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#062D47',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
    marginBottom: 25,
  },

  /* ================= GOOGLE ================= */

  googleButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#DCE5EC',
    marginBottom: 20,

    shadowColor: '#062D47',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },

  googleLogo: {
    width: 22,
    height: 22,
    marginRight: 10,
  },

  googleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A5568',
  },

  /* ================= DIVIDER ================= */

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  dividerText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#A0AEC0',
    marginHorizontal: 15,
  },

  /* ================= INPUTS ================= */

  inputSection: {
    marginBottom: 15,
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4A5568',
    marginBottom: 8,
  },

  required: {
    color: '#E53E3E',
  },

  labelHint: {
    fontSize: 11,
    color: '#A0AEC0',
  },

  inputWrapper: {
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#DCE5EC',

    shadowColor: '#062D47',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.025,
    shadowRadius: 4,
    elevation: 1,
  },

  inputIconContainer: {
    width: 20,
    height: 22,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inputIcon: {
    width: 19,
    height: 19,
    opacity: 0.8,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#2D3748',
    fontWeight: '500',
    paddingVertical: 0,
  },

  eyeButton: {
    width: 34,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },

  eyeIcon: {
    width: 20,
    height: 20,
    opacity: 0.75,
  },

  /* ================= AGREEMENT ================= */

  agreementRow: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 25,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxActive: {
    backgroundColor: '#123F5A',
    borderColor: '#123F5A',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },

  agreementText: {
    flex: 1,
    fontSize: 12,
    color: '#718096',
    lineHeight: 18,
  },

  agreementLink: {
    color: '#2B6B8E',
    fontWeight: '700',
  },

  /* ================= BUTTON ================= */

  registerButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#123F5A',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,

    shadowColor: '#062D47',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },

  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  btnArrowIcon: {
    marginLeft: 10,
    width: 20,
    height: 20,
  },

  /* ================= LOGIN LINK ================= */

  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },

  loginQuestion: {
    fontSize: 13,
    color: '#718096',
  },

  loginLink: {
    fontSize: 13,
    fontWeight: '800',
    color: '#2B6B8E',
  },
});