import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  Modal,
  Alert,
  Image,
} from 'react-native';

// Semua ikon & logo di-import dari src/assets/klien/
// Sesuaikan nama file jika di folder aset lo memakai nama file lain
const ASSETS = {
  iconBack: require('../assets/klien/ic-back.png'),
  iconProfile: require('../assets/klien/ic-profile.png'),
  iconShieldBadge: require('../assets/klien/ic-shield-badge.png'),
  iconKey: require('../assets/klien/ic-key.png'),
  iconVerifiedCheck: require('../assets/klien/ic-verified-check.png'),
  iconLock: require('../assets/klien/ic-lock.png'),
  iconRepeatLock: require('../assets/klien/ic-repeat-lock.png'),
  iconEyeOpen: require('../assets/klien/ic-eye-open.png'),
  iconEyeClosed: require('../assets/klien/ic-eye-closed.png'),
  iconInfo: require('../assets/klien/ic-info.png'),
  iconArrowRight: require('../assets/klien/ic-arrow-right.png'),
};

const COLORS = {
  background: '#F3F8FC',
  white: '#FFFFFF',
  navy: '#062D47',
  navyDark: '#123F5A',
  text: '#173A50',
  textSecondary: '#596771',
  border: '#E8EEF3',
  inputBg: '#EAF4FC',
  blueSoft: '#DCEFFC',
  infoBg: '#EBF4FC',
  blue: '#2B6B8E',
  red: '#E53E3E',
  green: '#38A169',
  greyPlaceholder: '#858F98',
};

type Props = {
  navigation: any;
  route?: any;
};

export default function ResetPasswordKlien({navigation, route}: Props) {
  const email = route?.params?.email || '';
  const otp = route?.params?.otp || '';

  const [password, setPassword] = useState('');
  const [konfirmasiPassword, setKonfirmasiPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showKonfirmasi, setShowKonfirmasi] = useState(false);
  const [loading, setLoading] = useState(false);

  // POPUP SUCCESS
  const [showSuccess, setShowSuccess] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasUpperLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumberOrSymbol = /[0-9!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);
  const isPasswordValid = hasMinLength && hasUpperLower && hasNumberOrSymbol;

  const handleUpdate = async () => {
    if (!password.trim() || !konfirmasiPassword.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Kata sandi baru dan konfirmasi kata sandi wajib diisi.',
      );
      return;
    }

    if (!isPasswordValid) {
      Alert.alert(
        'Kata Sandi Belum Memenuhi Syarat',
        'Pastikan kata sandi minimal 8 karakter, memuat huruf besar & kecil, serta angka atau simbol.',
      );
      return;
    }

    if (password !== konfirmasiPassword) {
      Alert.alert(
        'Konfirmasi Tidak Cocok',
        'Konfirmasi kata sandi baru harus sama dengan kata sandi baru.',
      );
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        'http://10.0.2.2:5000/auth/reset-password/klien',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            otp,
            password,
          }),
        },
      );

      const data = await response.json();
      if (!response.ok) {
        Alert.alert(
          'Gagal Memperbarui',
          data.message || 'Terjadi kesalahan saat memperbarui kata sandi.',
        );
        return;
      }

      setShowSuccess(true);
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
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.backButton}
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Image
                source={ASSETS.iconBack}
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Reset Kata Sandi</Text>
          </View>

          <View style={styles.headerProfile}>
            <View style={styles.profileCircle}>
              <Image
                source={ASSETS.iconProfile}
                style={styles.profileIcon}
                resizeMode="contain"
              />
            </View>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            {/* BADGE */}
            <View style={styles.badge}>
              <Image
                source={ASSETS.iconShieldBadge}
                style={styles.badgeIcon}
                resizeMode="contain"
              />
              <Text style={styles.badgeText}>
                PEMBARUAN KATA SANDI • POLAR KLIEN
              </Text>
            </View>

            {/* KEY ILLUSTRATION */}
            <View style={styles.illustrationArea}>
              <View style={styles.circleBg}>
                <View style={styles.keyDarkCircle}>
                  <Image
                    source={ASSETS.iconKey}
                    style={styles.keyIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              <View style={styles.smallBadge}>
                <Image
                  source={ASSETS.iconVerifiedCheck}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* TITLE & DESCRIPTION */}
            <Text style={styles.mainTitle}>Buat Kata Sandi Baru</Text>
            <Text style={styles.description}>
              Buat kombinasi kata sandi baru yang kuat untuk menjaga keamanan
              akun bisnis, proyek, dan dana escrow Anda.
            </Text>

            {/* FORM CARD */}
            <View style={styles.formCard}>
              <View style={styles.fieldHeader}>
                <Text style={styles.fieldLabel}>Kata Sandi Baru</Text>
                {password.length > 0 && (
                  <Text style={styles.checkingText}>Memeriksa...</Text>
                )}
              </View>

              {/* PASSWORD INPUT */}
              <View style={styles.inputWrapper}>
                <Image
                  source={ASSETS.iconLock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Minimal 8 karakter unik"
                  placeholderTextColor={COLORS.greyPlaceholder}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.textInput}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(prev => !prev)}
                  activeOpacity={0.7}
                  hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
                  accessibilityLabel={
                    showPassword
                      ? 'Sembunyikan kata sandi baru'
                      : 'Tampilkan kata sandi baru'
                  }>
                  <Image
                    source={
                      showPassword ? ASSETS.iconEyeOpen : ASSETS.iconEyeClosed
                    }
                    style={styles.eyeIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>

              {/* STRENGTH INDICATOR */}
              <View style={styles.strengthContainer}>
                <View
                  style={[
                    styles.strengthBar,
                    {
                      width:
                        password.length === 0
                          ? '0%'
                          : isPasswordValid
                          ? '100%'
                          : '50%',
                      backgroundColor:
                        password.length === 0
                          ? 'transparent'
                          : isPasswordValid
                          ? COLORS.green
                          : COLORS.red,
                    },
                  ]}
                />
              </View>

              {/* REQUIREMENTS */}
              <View style={styles.requirements}>
                <Requirement text="Minimal 8 karakter" valid={hasMinLength} />
                <Requirement
                  text="Kombinasi huruf besar & kecil (A-Z)"
                  valid={hasUpperLower}
                />
                <Requirement
                  text="Memuat angka (0-9) atau simbol unik (@$!#)"
                  valid={hasNumberOrSymbol}
                />
              </View>

              <Text style={styles.confirmLabel}>Konfirmasi Kata Sandi Baru</Text>

              {/* CONFIRM INPUT */}
              <View style={styles.inputWrapper}>
                <Image
                  source={ASSETS.iconRepeatLock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
                <TextInput
                  value={konfirmasiPassword}
                  onChangeText={setKonfirmasiPassword}
                  placeholder="Ulangi kata sandi baru"
                  placeholderTextColor={COLORS.greyPlaceholder}
                  secureTextEntry={!showKonfirmasi}
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.textInput}
                />
                <TouchableOpacity
                  onPress={() => setShowKonfirmasi(prev => !prev)}
                  activeOpacity={0.7}
                  hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
                  accessibilityLabel={
                    showKonfirmasi
                      ? 'Sembunyikan konfirmasi kata sandi'
                      : 'Tampilkan konfirmasi kata sandi'
                  }>
                  <Image
                    source={
                      showKonfirmasi ? ASSETS.iconEyeOpen : ASSETS.iconEyeClosed
                    }
                    style={styles.eyeIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>

              {/* INFO BOX */}
              <View style={styles.infoBox}>
                <Image
                  source={ASSETS.iconInfo}
                  style={styles.infoIcon}
                  resizeMode="contain"
                />
                <Text style={styles.infoText}>
                  Pastikan kata sandi baru berbeda dari kata sandi sebelumnya
                  untuk keamanan optimal seluruh kontrak proyek POLAR Anda.
                </Text>
              </View>

              {/* PRIMARY BUTTON */}
              <TouchableOpacity
                style={[
                  styles.primaryButton,
                  loading && styles.primaryButtonDisabled,
                ]}
                activeOpacity={0.85}
                onPress={handleUpdate}
                disabled={loading}>
                <Text style={styles.primaryButtonText}>
                  {loading ? 'Memperbarui...' : 'Perbarui Kata Sandi'}
                </Text>
                {!loading && (
                  <Image
                    source={ASSETS.iconArrowRight}
                    style={styles.arrowIcon}
                    resizeMode="contain"
                  />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* ================= SUCCESS MODAL ================= */}
      <Modal transparent visible={showSuccess} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.successIconCircle}>
              <Text style={styles.checkText}>✓</Text>
            </View>
            <Text style={styles.modalTitle}>Kata Sandi Berhasil Diperbarui</Text>
            <Text style={styles.modalDescription}>
              Kata sandi akun Klien Anda telah aktif. Silakan masuk kembali
              menggunakan kredensial baru Anda untuk melanjutkan pengelolaan
              proyek &amp; escrow.
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              activeOpacity={0.85}
              onPress={() => {
                setShowSuccess(false);
                navigation.navigate('LoginKlien');
              }}>
              <Text style={styles.modalButtonText}>Masuk ke Akun Klien</Text>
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
}

function Requirement({text, valid}: {text: string; valid: boolean}) {
  return (
    <View style={styles.reqRow}>
      <View style={[styles.reqDot, valid && styles.reqDotValid]}>
        {valid && <Text style={styles.checkTiny}>✓</Text>}
      </View>
      <Text style={[styles.reqText, valid && styles.reqTextValid]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 42,
  },
  header: {
    height: Platform.OS === 'android' ? 66 + (StatusBar.currentHeight || 0) : 68,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '700',
    color: COLORS.navy,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  headerProfile: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  profileCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.navyDark,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileIcon: {
    width: 22,
    height: 22,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 18,
  },
  badge: {
    backgroundColor: '#E7F2FC',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  badgeIcon: {
    width: 14,
    height: 14,
    marginRight: 7,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#2D6B8E',
    letterSpacing: 0.5,
  },
  illustrationArea: {
    width: 118,
    height: 118,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    position: 'relative',
  },
  circleBg: {
    width: 94,
    height: 94,
    borderRadius: 47,
    backgroundColor: '#EBF5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyDarkCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: COLORS.navyDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyIcon: {
    width: 30,
    height: 30,
  },
  smallBadge: {
    position: 'absolute',
    bottom: 10,
    right: 12,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#DCEFFC',
  },
  verifiedIcon: {
    width: 18,
    height: 18,
  },
  mainTitle: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 10,
    lineHeight: 22,
    marginBottom: 22,
  },
  formCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EDF1F5',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },
  checkingText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blue,
  },
  inputWrapper: {
    height: 52,
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 11,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.navy,
    fontWeight: '600',
    paddingVertical: 0,
  },
  eyeIcon: {
    width: 20,
    height: 20,
  },
  strengthContainer: {
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    marginBottom: 16,
    overflow: 'hidden',
  },
  strengthBar: {
    height: '100%',
    borderRadius: 2,
  },
  requirements: {
    marginBottom: 20,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
  },
  reqDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reqDotValid: {
    backgroundColor: COLORS.green,
  },
  checkTiny: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '900',
  },
  reqText: {
    fontSize: 13.5,
    color: '#718096',
    fontWeight: '500',
  },
  reqTextValid: {
    color: COLORS.navy,
    fontWeight: '700',
  },
  confirmLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 10,
  },
  infoBox: {
    backgroundColor: COLORS.infoBg,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
    marginBottom: 22,
  },
  infoIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  primaryButton: {
    width: '100%',
    height: 54,
    backgroundColor: COLORS.navyDark,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  arrowIcon: {
    marginLeft: 10,
    width: 18,
    height: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
  },
  successIconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#E6FFFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkText: {
    fontSize: 35,
    color: COLORS.green,
    fontWeight: 'bold',
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 12,
  },
  modalDescription: {
    fontSize: 14.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  modalButton: {
    width: '100%',
    height: 54,
    backgroundColor: COLORS.navyDark,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  modalArrowIcon: {
    marginLeft: 10,
    width: 18,
    height: 18,
  },
});