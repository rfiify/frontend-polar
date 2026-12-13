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
<<<<<<< HEAD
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
=======
  Image,
} from 'react-native';

/* ============================================================
   ASSETS
============================================================ */

const iconBack = require('../assets/klien/loginKlien/iconBack.png');
const iconProfile = require('../assets/klien/loginKlien/iconProfile.png');
const iconResetPassword = require('../assets/klien/loginKlien/iconResetPassword.png');
const iconPassword = require('../assets/klien/loginKlien/iconPassword.png');
const iconEye = require('../assets/klien/loginKlien/iconEye.png');
const iconRepeat = require('../assets/klien/loginKlien/iconRepeat.png');
const iconInfo = require('../assets/klien/loginKlien/iconInfo.png');
const iconArrowRight = require('../assets/klien/loginKlien/iconArrowRight.png');
const iconSuccess = require('../assets/klien/loginKlien/iconSuccess.png');
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58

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
<<<<<<< HEAD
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
=======
  const hasUpperLower =
    /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumberOrSymbol =
    /[0-9!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);

  const handleUpdate = () => {
    if (!password || !konfirmasiPassword) return;

    if (
      !hasMinLength ||
      !hasUpperLower ||
      !hasNumberOrSymbol
    ) {
      return;
    }

    if (password !== konfirmasiPassword) {
      return;
    }

    setShowSuccess(true);
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.backButton}
<<<<<<< HEAD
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
=======
              onPress={() => navigation.goBack()}>

              <Image
                source={iconBack}
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              Reset Kata Sandi
            </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
          </View>

          <View style={styles.headerProfile}>
            <View style={styles.profileCircle}>
              <Image
<<<<<<< HEAD
                source={ASSETS.iconProfile}
=======
                source={iconProfile}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
            {/* BADGE */}
            <View style={styles.badge}>
              <Image
                source={ASSETS.iconShieldBadge}
                style={styles.badgeIcon}
                resizeMode="contain"
              />
=======

            {/* ================= BADGE ================= */}
            <View style={styles.badge}>
              <View style={styles.badgeDots}>
                <View style={styles.badgeDot} />
                <View style={styles.badgeDotSmall} />
              </View>

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              <Text style={styles.badgeText}>
                PEMBARUAN KATA SANDI • POLAR KLIEN
              </Text>
            </View>

            {/* ================= RESET PASSWORD ICON ================= */}
            <View style={styles.illustrationArea}>
<<<<<<< HEAD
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
=======
              <Image
                source={iconResetPassword}
                style={styles.resetPasswordIcon}
                resizeMode="contain"
              />
            </View>

            {/* ================= TITLE ================= */}
            <Text style={styles.mainTitle}>
              Buat Kata Sandi Baru
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </Text>

            <Text style={styles.description}>
              Buat kombinasi kata sandi baru yang kuat untuk
              menjaga keamanan akun bisnis, proyek, dan dana
              escrow Anda.
            </Text>

            {/* ================= FORM CARD ================= */}
            <View style={styles.formCard}>

              {/* PASSWORD LABEL */}
              <View style={styles.fieldHeader}>
                <Text style={styles.fieldLabel}>
                  Kata Sandi Baru
                </Text>

                {password.length > 0 && (
                  <Text style={styles.checkingText}>
                    Memeriksa...
                  </Text>
                )}
              </View>

              {/* PASSWORD INPUT */}
              <View style={styles.inputWrapper}>
                <Image
<<<<<<< HEAD
                  source={ASSETS.iconLock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
=======
                  source={iconPassword}
                  style={styles.inputIconImage}
                  resizeMode="contain"
                />

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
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
=======

                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() =>
                    setShowPassword(!showPassword)
                  }>

                  <Image
                    source={iconEye}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
                          : isPasswordValid
=======
                          : hasMinLength &&
                              hasUpperLower &&
                              hasNumberOrSymbol
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                          ? '100%'
                          : '50%',
                      backgroundColor:
                        password.length === 0
                          ? 'transparent'
<<<<<<< HEAD
                          : isPasswordValid
=======
                          : hasMinLength &&
                              hasUpperLower &&
                              hasNumberOrSymbol
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                          ? COLORS.green
                          : COLORS.red,
                    },
                  ]}
                />
              </View>

              {/* REQUIREMENTS */}
              <View style={styles.requirements}>
<<<<<<< HEAD
                <Requirement text="Minimal 8 karakter" valid={hasMinLength} />
=======
                <Requirement
                  text="Minimal 8 karakter"
                  valid={hasMinLength}
                />

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                <Requirement
                  text="Kombinasi huruf besar & kecil (A-Z)"
                  valid={hasUpperLower}
                />
<<<<<<< HEAD
=======

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                <Requirement
                  text="Memuat angka (0-9) atau simbol unik (@$!#)"
                  valid={hasNumberOrSymbol}
                />
              </View>

              {/* CONFIRM LABEL */}
              <Text style={styles.confirmLabel}>
                Konfirmasi Kata Sandi Baru
              </Text>

              {/* CONFIRM INPUT */}
              <View style={styles.inputWrapper}>
                <Image
<<<<<<< HEAD
                  source={ASSETS.iconRepeatLock}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />
=======
                  source={iconRepeat}
                  style={styles.inputIconImage}
                  resizeMode="contain"
                />

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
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
=======

                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() =>
                    setShowKonfirmasi(!showKonfirmasi)
                  }>

                  <Image
                    source={iconEye}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                    style={styles.eyeIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>

              {/* INFO BOX */}
              <View style={styles.infoBox}>
                <Image
<<<<<<< HEAD
                  source={ASSETS.iconInfo}
                  style={styles.infoIcon}
                  resizeMode="contain"
                />
                <Text style={styles.infoText}>
                  Pastikan kata sandi baru berbeda dari kata sandi sebelumnya
                  untuk keamanan optimal seluruh kontrak proyek POLAR Anda.
=======
                  source={iconInfo}
                  style={styles.infoIcon}
                  resizeMode="contain"
                />

                <Text style={styles.infoText}>
                  Pastikan kata sandi baru berbeda dari kata
                  sandi sebelumnya untuk keamanan optimal
                  seluruh kontrak proyek POLAR Anda.
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                </Text>
              </View>

              {/* PRIMARY BUTTON */}
              <TouchableOpacity
                style={[
                  styles.primaryButton,
<<<<<<< HEAD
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
=======
                  (!password || !konfirmasiPassword) && {
                    opacity: 0.7,
                  },
                ]}
                onPress={handleUpdate}>

                <Text style={styles.primaryButtonText}>
                  Perbarui Kata Sandi
                </Text>

                <Image
                  source={iconArrowRight}
                  style={styles.arrowIcon}
                  resizeMode="contain"
                />
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* ================= SUCCESS MODAL ================= */}
      <Modal
        transparent
        visible={showSuccess}
        animationType="fade">

        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
<<<<<<< HEAD
            <View style={styles.successIconCircle}>
              <Text style={styles.checkText}>✓</Text>
            </View>
            <Text style={styles.modalTitle}>Kata Sandi Berhasil Diperbarui</Text>
            <Text style={styles.modalDescription}>
              Kata sandi akun Klien Anda telah aktif. Silakan masuk kembali
              menggunakan kredensial baru Anda untuk melanjutkan pengelolaan
              proyek &amp; escrow.
=======

            <Image
              source={iconSuccess}
              style={styles.successIcon}
              resizeMode="contain"
            />

            <Text style={styles.modalTitle}>
              Kata Sandi Berhasil Diperbarui
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </Text>

            <Text style={styles.modalDescription}>
              Kata sandi akun Klien Anda telah aktif. Silakan
              masuk kembali menggunakan kredensial baru Anda
              untuk melanjutkan pengelolaan proyek & escrow.
            </Text>

            <TouchableOpacity
              style={styles.modalButton}
              activeOpacity={0.85}
              onPress={() => {
                setShowSuccess(false);
                navigation.navigate('LoginKlien');
              }}>
<<<<<<< HEAD
              <Text style={styles.modalButtonText}>Masuk ke Akun Klien</Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.modalArrowIcon}
=======

              <Text style={styles.modalButtonText}>
                Masuk ke Akun Klien
              </Text>

              <Image
                source={iconArrowRight}
                style={styles.arrowIconSmall}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                resizeMode="contain"
              />
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

<<<<<<< HEAD
function Requirement({text, valid}: {text: string; valid: boolean}) {
=======
function Requirement({
  text,
  valid,
}: {
  text: string;
  valid: boolean;
}) {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  return (
    <View style={styles.reqRow}>
      <View
        style={[
          styles.reqDot,
          valid && styles.reqDotValid,
        ]}>
        {valid && (
          <Text style={styles.checkTiny}>
            ✓
          </Text>
        )}
      </View>

      <Text
        style={[
          styles.reqText,
          valid && styles.reqTextValid,
        ]}>
        {text}
      </Text>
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

  /* ================= HEADER ================= */

  header: {
<<<<<<< HEAD
    height: Platform.OS === 'android' ? 66 + (StatusBar.currentHeight || 0) : 68,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0,
=======
    height: 110,
    paddingTop: 45,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
<<<<<<< HEAD
    alignItems: 'center',
    marginRight: 10,
  },
  backIcon: {
    width: 24,
    height: 24,
=======
    marginRight: 8,
  },

  backIcon: {
    width: 22,
    height: 22,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  headerTitle: {
    fontSize: 18,
<<<<<<< HEAD
    lineHeight: 22,
=======
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
<<<<<<< HEAD
  profileIcon: {
    width: 22,
    height: 22,
=======

  profileIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.white,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  /* ================= CONTENT ================= */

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
<<<<<<< HEAD
  badgeIcon: {
    width: 14,
    height: 14,
    marginRight: 7,
=======

  badgeDots: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 6,
  },

  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2D6B8E',
    marginRight: 3,
  },

  badgeDotSmall: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2D6B8E',
    opacity: 0.6,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#2D6B8E',
    letterSpacing: 0.5,
  },

  /* ================= ILLUSTRATION ================= */

  illustrationArea: {
<<<<<<< HEAD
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
=======
    width: 130,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    overflow: 'visible',
  },

  resetPasswordIcon: {
    width: 180,
    height: 180,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  /* ================= TITLE ================= */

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

  /* ================= FORM CARD ================= */

  formCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5EDF3',
    marginBottom: 20,
<<<<<<< HEAD
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
=======

    shadowColor: '#123F5A',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 14,

    elevation: 3,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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

  /* ================= INPUT ================= */

  inputWrapper: {
    height: 52,
    backgroundColor: COLORS.inputBg,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#DDEBF4',
  },
<<<<<<< HEAD
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 11,
=======

  inputIconImage: {
    width: 20,
    height: 20,
    marginRight: 12,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  textInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.navy,
    fontWeight: '600',
    paddingVertical: 0,
  },

  eyeButton: {
    width: 30,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },

  eyeIcon: {
    width: 20,
    height: 20,
<<<<<<< HEAD
=======
    opacity: 0.75,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  /* ================= STRENGTH ================= */

  strengthContainer: {
    height: 5,
    backgroundColor: '#E2E8F0',
<<<<<<< HEAD
    borderRadius: 2,
    marginBottom: 16,
=======
    borderRadius: 3,
    marginBottom: 15,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    overflow: 'hidden',
  },

  strengthBar: {
    height: '100%',
    borderRadius: 3,
  },

  /* ================= REQUIREMENTS ================= */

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

  /* ================= CONFIRM ================= */

  confirmLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 10,
  },
<<<<<<< HEAD
  infoBox: {
    backgroundColor: COLORS.infoBg,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
    marginBottom: 22,
  },
=======

  /* ================= INFO ================= */

  infoBox: {
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#EDF2F7',
  },

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  infoIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
<<<<<<< HEAD
    marginTop: 2,
  },
=======
    marginTop: 1,
  },

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  infoText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },

  /* ================= PRIMARY BUTTON ================= */

  primaryButton: {
    width: '100%',
    height: 54,
    backgroundColor: COLORS.navyDark,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
<<<<<<< HEAD
  primaryButtonDisabled: {
    opacity: 0.7,
  },
=======

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  primaryButtonText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },

  arrowIcon: {
<<<<<<< HEAD
    marginLeft: 10,
    width: 18,
    height: 18,
=======
    marginLeft: 12,
    width: 20,
    height: 20,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  /* ================= MODAL ================= */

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

  successIcon: {
    width: 70,
    height: 70,
    marginBottom: 20,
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
<<<<<<< HEAD
  modalArrowIcon: {
=======

  arrowIconSmall: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    marginLeft: 10,
    width: 18,
    height: 18,
  },
});