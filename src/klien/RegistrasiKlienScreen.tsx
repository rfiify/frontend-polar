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
  };

  return (
    <SafeAreaView style={styles.safeArea}>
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
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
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
            </Text>
          </View>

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
            </View>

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
                </TouchableOpacity>
              </View>
            </View>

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
    marginRight: 10,
  },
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
  clientPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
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
    paddingTop: 20,
    paddingBottom: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 12,
  },
  badgeIcon: {
    width: 14,
    height: 14,
    marginRight: 6,
  },
  badgeText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    color: COLORS.accentBlue,
  },
  heading: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 8,
  },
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
  googleButton: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  googleButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
  },
  dividerRow: {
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
  fieldGroup: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE4EC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  inputIcon: {
    width: 18,
    height: 18,
    marginRight: 11,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.navy,
    paddingVertical: 0,
  },
  eyeButton: {
    padding: 4,
  },
  eyeIcon: {
    width: 20,
    height: 20,
  },
  termsRow: {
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
  checkboxChecked: {
    borderColor: COLORS.navy,
    backgroundColor: COLORS.navy,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 14,
    fontWeight: 'bold',
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
  termsLink: {
    color: COLORS.accentBlue,
    fontWeight: '700',
  },
  submitButton: {
    height: 54,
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.accentBlue,
  },
});