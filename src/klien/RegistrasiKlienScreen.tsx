import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
<<<<<<< HEAD
  ScrollView,
  Alert,
  StatusBar,
  Image,
} from 'react-native';

// Semua aset diambil dari folder assets/klien (sesuaikan nama file jika berbeda)
const ASSETS = {
  iconBack: require('../assets/klien/ic-back.png'),
  iconBadgeBriefcase: require('../assets/klien/ic-briefcase.png'),
  iconGoogle: require('../assets/klien/ic-google.png'),
  iconStore: require('../assets/klien/ic-store.png'),
  iconMail: require('../assets/klien/ic-mail.png'),
  iconLock: require('../assets/klien/ic-lock.png'),
  iconEyeOpen: require('../assets/klien/ic-eye-open.png'),
  iconEyeClosed: require('../assets/klien/ic-eye-closed.png'),
  iconArrowRight: require('../assets/klien/ic-arrow-right.png'),
};

const COLORS = {
  background: '#F4F8FB',
=======
  Image,
} from 'react-native';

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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  white: '#FFFFFF',
  navy: '#062D47',
  text: '#062D47',
  textSecondary: '#5B6A77',
  border: '#E2EAF1',
  blueSoft: '#EBF4FA',
  accentBlue: '#286184',
  greenDot: '#10B981',
  requiredRed: '#DC2626',
};

type Props = {
  navigation: any;
};

export default function RegistrasiKlienScreen({navigation}: Props) {
  const [namaBisnis, setNamaBisnis] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [loading, setLoading] = useState(false);

<<<<<<< HEAD
  const handleTogglePassword = () => {
    setShowPassword(prev => !prev);
  };

  const handleRegister = async () => {
    if (!namaBisnis.trim() || !email.trim() || !password.trim()) {
      Alert.alert(
        'Pendaftaran Gagal',
        'Nama lengkap/bisnis, email, dan kata sandi wajib diisi.',
      );
      return;
    }

    if (password.length < 8) {
      Alert.alert('Pendaftaran Gagal', 'Kata sandi minimal 8 karakter.');
      return;
    }

    if (!agreedTerms) {
      Alert.alert(
        'Persetujuan Diperlukan',
        'Centang persetujuan Ketentuan Layanan & Kebijakan Privasi POLAR terlebih dahulu.',
      );
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('http://10.0.2.2:5000/auth/register/klien', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nama_bisnis: namaBisnis.trim(),
          email: email.trim(),
          password: password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        Alert.alert(
          'Pendaftaran Gagal',
          data.message || 'Terjadi kesalahan saat mendaftarkan akun.',
        );
        return;
      }

      Alert.alert('Berhasil', 'Akun Klien POLAR berhasil dibuat!', [
        {
          text: 'Masuk Sekarang',
          onPress: () => navigation.navigate('LoginKlien'),
        },
      ]);
    } catch (error) {
      Alert.alert('Koneksi Gagal', 'Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
=======
  const handleRegister = () => {
    if (!nama.trim()) {
      return;
    }

    if (!email.trim()) {
      return;
    }

    if (!password.trim()) {
      return;
    }

    if (!agree) {
      return;
    }

    navigation.navigate('VerifikasiOTPRegistrasiKlien', {
      email: email.trim(),
    });
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  };

  return (
    <SafeAreaView style={styles.safeArea}>
<<<<<<< HEAD
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* TOP HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              onPress={() => navigation.navigate('LoginKlien')}
              style={styles.backButton}
              activeOpacity={0.7}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Image
                source={ASSETS.iconBack}
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
<<<<<<< HEAD
            <Text style={styles.headerTitle}>Daftar Akun</Text>
          </View>

          <View style={styles.clientPill}>
            <View style={styles.greenDot} />
            <Text style={styles.clientPillText}>POLAR Client</Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* TITLE & BADGE */}
          <View style={styles.titleSection}>
            <View style={styles.badge}>
              <Image
                source={ASSETS.iconBadgeBriefcase}
                style={styles.badgeIcon}
                resizeMode="contain"
              />
              <Text style={styles.badgeText}>Klien / Pemberi Proyek</Text>
            </View>

            <Text style={styles.heading}>Daftar Akun Klien</Text>
            <Text style={styles.subheading}>
              Rekrut talenta mahasiswa dan kelola proyek freelance.
=======

            <Text style={styles.headerTitle}>
              Daftar Akun
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </Text>
          </View>

<<<<<<< HEAD
          {/* FORM CARD */}
          <View style={styles.card}>
            {/* GOOGLE SIGN UP */}
            <TouchableOpacity
              style={styles.googleButton}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert('Info', 'Daftar Cepat dengan Google belum dihubungkan.')
              }>
              <Image
                source={ASSETS.iconGoogle}
                style={styles.googleIcon}
                resizeMode="contain"
              />
              <Text style={styles.googleButtonText}>Daftar Cepat dengan Google</Text>
            </TouchableOpacity>

            {/* DIVIDER */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ATAU VIA EMAIL</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* NAMA LENGKAP / NAMA BISNIS */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>
                Nama Lengkap / Nama Bisnis{' '}
                <Text style={styles.requiredAsterisk}>*</Text>
              </Text>
              <View style={styles.inputBox}>
                <Image
                  source={ASSETS.iconStore}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Nama lengkap atau bisnis"
                  placeholderTextColor="#94A3B8"
                  value={namaBisnis}
                  onChangeText={setNamaBisnis}
                  autoCapitalize="words"
                />
              </View>
=======
            <View style={styles.clientBadge}>
              <Image
                source={iconClient}
                style={styles.clientIcon}
                resizeMode="contain"
              />

              <Text style={styles.clientBadgeText}>
                POLAR Client
              </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </View>
          </View>

<<<<<<< HEAD
            {/* EMAIL */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>
                  Email <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <Text style={styles.emailHint}>Gmail / Email pribadi</Text>
              </View>
              <View style={styles.inputBox}>
                <Image
                  source={ASSETS.iconMail}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
                <TextInput
                  style={styles.input}
                  placeholder="nama@email.com"
                  placeholderTextColor="#94A3B8"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* KATA SANDI */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>
                Kata Sandi <Text style={styles.requiredAsterisk}>*</Text>
              </Text>
              <View style={styles.inputBox}>
                <Image
                  source={ASSETS.iconLock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Minimal 8 karakter"
                  placeholderTextColor="#94A3B8"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={handleTogglePassword}
                  style={styles.eyeButton}
                  activeOpacity={0.7}
                  hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
                  accessibilityLabel={
                    showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'
                  }>
                  <Image
                    source={showPassword ? ASSETS.iconEyeOpen : ASSETS.iconEyeClosed}
                    style={styles.eyeIcon}
                    resizeMode="contain"
                  />
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                </TouchableOpacity>
              </View>

            </View>
<<<<<<< HEAD

            {/* TERMS CHECKBOX */}
            <TouchableOpacity
              style={styles.termsRow}
              activeOpacity={0.8}
              onPress={() => setAgreedTerms(prev => !prev)}>
              <View style={[styles.checkbox, agreedTerms && styles.checkboxChecked]}>
                {agreedTerms && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                Saya menyetujui{' '}
                <Text style={styles.termsLink}>Ketentuan Layanan</Text> &amp;{' '}
                <Text style={styles.termsLink}>Kebijakan Privasi</Text> POLAR.
              </Text>
            </TouchableOpacity>

            {/* SUBMIT BUTTON */}
            <TouchableOpacity
              style={[styles.submitButton, loading && styles.submitButtonDisabled]}
              activeOpacity={0.85}
              onPress={handleRegister}
              disabled={loading}>
              <View style={styles.submitContent}>
                <Text style={styles.submitButtonText}>
                  {loading ? 'Mendaftarkan...' : 'Daftarkan Akun'}
                </Text>
                {!loading && (
                  <Image
                    source={ASSETS.iconArrowRight}
                    style={styles.submitArrowIcon}
                    resizeMode="contain"
                  />
                )}
              </View>
            </TouchableOpacity>

            {/* FOOTER LINK */}
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Sudah punya akun? </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('LoginKlien')}>
                <Text style={styles.footerLink}>Masuk di sini</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
=======
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  /* ============================================================
     BACKGROUND + WHITE LAYER
  ============================================================ */

  safeArea: {
    flex: 1,
<<<<<<< HEAD
    backgroundColor: COLORS.white,
  },
  container: {
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexGrow: 1,
    paddingBottom: 36,
    backgroundColor: COLORS.background,
  },
<<<<<<< HEAD
=======

  /* ================= HEADER ================= */

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  header: {
    height: Platform.OS === 'android' ? 60 + (StatusBar.currentHeight || 0) : 62,
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0,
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
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
<<<<<<< HEAD
    marginRight: 10,
  },
=======
  },

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  backIcon: {
    width: 22,
    height: 22,
  },

  headerTitle: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '700',
    color: COLORS.navy,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
<<<<<<< HEAD
  clientPill: {
=======

  clientBadge: {
    marginLeft: 'auto',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
<<<<<<< HEAD
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.greenDot,
    marginRight: 7,
  },
  clientPillText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    color: COLORS.navy,
  },
  titleSection: {
    paddingHorizontal: 20,
=======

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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    paddingTop: 20,
    paddingBottom: 16,
  },
<<<<<<< HEAD
  badge: {
=======

  roleBadge: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 12,
  },
<<<<<<< HEAD
  badgeIcon: {
    width: 14,
    height: 14,
    marginRight: 6,
  },
  badgeText: {
    fontSize: 12,
    lineHeight: 16,
=======

  roleIcon: {
    width: 17,
    height: 17,
    marginRight: 8,
  },

  roleText: {
    fontSize: 11,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    fontWeight: '700',
    color: COLORS.accentBlue,
  },
<<<<<<< HEAD
  heading: {
    fontSize: 30,
    lineHeight: 36,
=======

  title: {
    fontSize: 28,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 8,
  },
<<<<<<< HEAD
  subheading: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  card: {
    marginHorizontal: 16,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EDF2F7',
    shadowColor: '#0F172A',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
=======

  subtitle: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
    marginBottom: 25,
  },

  /* ================= GOOGLE ================= */

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  googleButton: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
<<<<<<< HEAD
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  googleButtonText: {
    fontSize: 15,
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    fontWeight: '700',
    color: COLORS.navy,
  },
<<<<<<< HEAD
  dividerRow: {
=======

  /* ================= DIVIDER ================= */

  dividerContainer: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E6EDF3',
  },

  dividerText: {
    marginHorizontal: 10,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: '#8E9BA8',
  },
<<<<<<< HEAD
  fieldGroup: {
    marginBottom: 16,
=======

  /* ================= INPUTS ================= */

  inputSection: {
    marginBottom: 15,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
<<<<<<< HEAD
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 8,
  },
  emailHint: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 8,
  },
  requiredAsterisk: {
    color: COLORS.requiredRed,
    fontWeight: '700',
  },
  inputBox: {
    height: 52,
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE4EC',
    flexDirection: 'row',
    alignItems: 'center',
<<<<<<< HEAD
    paddingHorizontal: 14,
  },
  inputIcon: {
    width: 18,
    height: 18,
    marginRight: 11,
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  input: {
    flex: 1,
<<<<<<< HEAD
    fontSize: 15,
    color: COLORS.navy,
=======
    fontSize: 14,
    color: '#2D3748',
    fontWeight: '500',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    paddingVertical: 0,
  },

  eyeButton: {
<<<<<<< HEAD
    padding: 4,
  },
  eyeIcon: {
    width: 20,
    height: 20,
  },
  termsRow: {
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 2,
    marginBottom: 20,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
<<<<<<< HEAD
  checkboxChecked: {
    borderColor: COLORS.navy,
    backgroundColor: COLORS.navy,
=======

  checkboxActive: {
    backgroundColor: '#123F5A',
    borderColor: '#123F5A',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  checkmark: {
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 14,
    fontWeight: 'bold',
  },
<<<<<<< HEAD
  termsText: {
=======

  agreementText: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
<<<<<<< HEAD
  termsLink: {
    color: COLORS.accentBlue,
    fontWeight: '700',
  },
  submitButton: {
    height: 54,
=======

  agreementLink: {
    color: '#2B6B8E',
    fontWeight: '700',
  },

  /* ================= BUTTON ================= */

  registerButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#123F5A',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    borderRadius: 12,
    backgroundColor: COLORS.navy,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
<<<<<<< HEAD
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  submitArrowIcon: {
    width: 18,
    height: 18,
    marginLeft: 8,
  },
  footerRow: {
=======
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
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
<<<<<<< HEAD
  footerText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.accentBlue,
=======

  loginQuestion: {
    fontSize: 13,
    color: '#718096',
  },

  loginLink: {
    fontSize: 13,
    fontWeight: '800',
    color: '#2B6B8E',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },
});