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
  Alert,
  Image,
} from 'react-native';

<<<<<<< HEAD
// Semua icon & logo pada desain di-import dari folder src/assets/klien/
// Sesuaikan nama file jika di folder aset lo memakai nama file lain
const ASSETS = {
  iconBack: require('../assets/klien/ic-back.png'),
  iconProfile: require('../assets/klien/ic-profile.png'),
  iconStore: require('../assets/klien/ic-store.png'),
  iconRecoveryLock: require('../assets/klien/ic-recovery-lock.png'),
  iconShieldBadge: require('../assets/klien/ic-shield-badge.png'),
  iconMail: require('../assets/klien/ic-mail.png'),
  iconArrowRight: require('../assets/klien/ic-arrow-right.png'),
  iconShieldFooter: require('../assets/klien/ic-shield-footer.png'),
};
=======
/* ============================================================
  ASSETS
============================================================ */

const iconBack = require('../assets/klien/loginKlien/iconBack.png');
const iconProfile = require('../assets/klien/loginKlien/iconProfile.png');
const iconStore = require('../assets/klien/loginKlien/iconStore.png');
const iconRecovery = require('../assets/klien/loginKlien/iconRecovery.png');
const iconEmail = require('../assets/klien/loginKlien/iconEmail.png');
const iconArrowRight = require('../assets/klien/loginKlien/iconArrowRight.png');
const iconSecurity = require('../assets/klien/loginKlien/iconSecurity.png');

/* ============================================================
  COLORS
============================================================ */
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58

const COLORS = {
  background: '#F3F8FC',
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
  buttonNavy: '#173F5A',
};

<<<<<<< HEAD
type Props = {
  navigation: any;
};
=======
/* ============================================================
  SCREEN
============================================================ */

export default function LupaPasswordKlien({navigation}: any) {
  const [email, setEmail] = useState('');
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58

export default function LupaPasswordKlien({navigation}: Props) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleKirim = async () => {
    const emailTrimmed = email.trim();

    if (!emailTrimmed) {
      Alert.alert(
        'Email Belum Diisi',
        'Silakan masukkan email yang terdaftar pada akun Klien.',
      );
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        'http://10.0.2.2:5000/auth/forgot-password/klien',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: emailTrimmed,
          }),
        },
      );

      const data = await response.json();
      if (!response.ok) {
        Alert.alert(
          'Gagal Mengirim',
          data.message || 'Email tidak ditemukan atau gagal memproses permintaan.',
        );
        return;
      }

      Alert.alert(
        'Tautan / Kode Terkirim',
        data.message ||
          'Instruksi pemulihan kata sandi telah dikirimkan ke email Anda.',
        [
          {
            text: 'Lanjutkan',
            onPress: () =>
              navigation.navigate('VerifikasiOTPLupaPasswordKlien', {
                email: emailTrimmed,
              }),
          },
        ],
      );
    } catch (error) {
      Alert.alert('Koneksi Gagal', 'Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigation.navigate('LoginKlien');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
<<<<<<< HEAD
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
=======
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
        translucent={false}
      />
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
<<<<<<< HEAD
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.backButton}
              activeOpacity={0.7}
              onPress={handleBackToLogin}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Image
                source={ASSETS.iconBack}
=======

        {/* ====================================================
            HEADER
        ==================================================== */}

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
              style={styles.backButton}>
              <Image
                source={iconBack}
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

<<<<<<< HEAD
            <Text style={styles.headerTitle}>Lupa Kata Sandi</Text>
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
=======
            <Text style={styles.headerTitle}>
              Lupa Kata Sandi
            </Text>
          </View>

          <View style={styles.headerProfileCircle}>
            <Image
              source={iconProfile}
              style={styles.profileIcon}
              resizeMode="contain"
            />
          </View>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
        </View>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
<<<<<<< HEAD
          <View style={styles.content}>
            {/* ================= BADGE ================= */}
            <View style={styles.badge}>
              <Image
                source={ASSETS.iconStore}
                style={styles.badgeIcon}
                resizeMode="contain"
              />
              <Text style={styles.badgeText}>PEMULIHAN AKUN KLIEN</Text>
            </View>

            {/* ================= RECOVERY ICON ================= */}
            <View style={styles.recoveryArea}>
              <View style={styles.recoveryOuter}>
                <View style={styles.recoveryMiddle}>
                  <View style={styles.recoveryInner}>
                    <Image
                      source={ASSETS.iconRecoveryLock}
                      style={styles.recoveryIcon}
                      resizeMode="contain"
                    />
                  </View>
                </View>
              </View>

              <View style={styles.shieldBadge}>
                <Image
                  source={ASSETS.iconShieldBadge}
                  style={styles.shieldBadgeIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* ================= TITLE ================= */}
            <Text style={styles.mainTitle}>Lupa Kata Sandi?</Text>
=======

          {/* ACCOUNT BADGE */}

          <View style={styles.accountBadge}>
            <Image
              source={iconStore}
              style={styles.storeIcon}
              resizeMode="contain"
            />

            <Text style={styles.accountBadgeText}>
              PEMULIHAN AKUN KLIEN
            </Text>
          </View>

          {/* RECOVERY ICON */}

          <View style={styles.recoveryIconWrapper}>
            <Image
              source={iconRecovery}
              style={styles.recoveryIcon}
              resizeMode="contain"
            />
          </View>

          {/* TITLE */}

          <Text style={styles.mainTitle}>
            Lupa Kata Sandi?
          </Text>

          <Text style={styles.description}>
            Masukkan email terdaftar akun Klien Anda. Kami
            akan mengirimkan instruksi dan tautan verifikasi
            untuk membuat kata sandi baru.
          </Text>

          {/* FORM CARD */}

          <View style={styles.formCard}>

            <View style={styles.labelRow}>
              <Text style={styles.inputLabel}>
                Email Terdaftar
              </Text>

              <Text style={styles.accountTypeText}>
                UMKM / Mitra
              </Text>
            </View>

            {/* EMAIL INPUT */}

            <View style={styles.inputWrapper}>
              <Image
                source={iconEmail}
                style={styles.emailIcon}
                resizeMode="contain"
              />

              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="contoh: nama@perusahaan.com atau email@umkm.id"
                placeholderTextColor={COLORS.greyLight}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
              />
            </View>

            <Text style={styles.helperText}>
              Tautan atau kode pemulihan akan dikirimkan ke
              email terdaftar Anda.
            </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58

            {/* SEND BUTTON */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.sendButton}
              onPress={handleKirim}>

              <Text style={styles.sendButtonText}>
                Kirim Tautan Pemulihan
              </Text>

              <Image
                source={iconArrowRight}
                style={styles.arrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* BACK LOGIN */}

          <View style={styles.backLoginSection}>
            <Text style={styles.backLoginQuestion}>
              Sudah ingat kata sandi akun?
            </Text>

<<<<<<< HEAD
            {/* ================= FORM CARD ================= */}
            <View style={styles.formCard}>
              <View style={styles.labelRow}>
                <Text style={styles.inputLabel}>Email Terdaftar</Text>
                <Text style={styles.accountType}>UMKM / Mitra</Text>
              </View>

              {/* EMAIL INPUT */}
              <View style={styles.inputWrapper}>
                <Image
                  source={ASSETS.iconMail}
                  style={styles.inputIcon}
                  resizeMode="contain"
                />

                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="contoh: nama@perusahaan.com"
                  placeholderTextColor={COLORS.greyLight}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.input}
                />
              </View>

              {/* HELPER */}
              <Text style={styles.helperText}>
                Tautan atau kode pemulihan akan dikirimkan ke email terdaftar
                Anda.
              </Text>

              {/* ================= SEND BUTTON ================= */}
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  loading && styles.sendButtonDisabled,
                ]}
                activeOpacity={0.85}
                onPress={handleKirim}
                disabled={loading}>
                <View style={styles.buttonContent}>
                  <Text style={styles.sendButtonText}>
                    {loading ? 'Mengirim...' : 'Kirim Tautan Pemulihan'}
                  </Text>
                  {!loading && (
                    <Image
                      source={ASSETS.iconArrowRight}
                      style={styles.buttonArrowIcon}
                      resizeMode="contain"
                    />
                  )}
                </View>
              </TouchableOpacity>
            </View>

            {/* ================= BACK LOGIN ================= */}
            <View style={styles.backLoginArea}>
              <Text style={styles.backLoginText}>
                Sudah ingat kata sandi akun?
=======
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
              style={styles.backLoginButton}>

              <Text style={styles.backLoginArrow}>
                ‹
              </Text>

              <Text style={styles.backLoginLink}>
                Masuk Kembali
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              </Text>
            </TouchableOpacity>
          </View>

<<<<<<< HEAD
              <TouchableOpacity activeOpacity={0.7} onPress={handleBackToLogin}>
                <Text style={styles.backLoginLink}>‹ Masuk Kembali</Text>
              </TouchableOpacity>
            </View>

            {/* ================= SECURITY FOOTER ================= */}
            <View style={styles.securityBadge}>
              <Image
                source={ASSETS.iconShieldFooter}
                style={styles.securityIcon}
                resizeMode="contain"
              />

              <Text style={styles.securityText}>
                Data Terlindungi • Rekening Bersama (Escrow) POLAR •{'\n'}
                Enkripsi SSL
              </Text>
            </View>
=======
          {/* SECURITY */}

          <View style={styles.securityBox}>
            <Image
              source={iconSecurity}
              style={styles.securityIcon}
              resizeMode="contain"
            />

            <Text style={styles.securityText}>
              Data Terlindungi • Rekening Bersama (Escrow) POLAR •
              Enkripsi SSL
            </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* ============================================================
  STYLES
============================================================ */

const styles = StyleSheet.create({
<<<<<<< HEAD
=======

  /* ============================================================
     SCREEN
  ============================================================ */

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
<<<<<<< HEAD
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
  },
  badge: {
    marginTop: 22,
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeIcon: {
    width: 15,
    height: 15,
    marginRight: 7,
  },
  badgeText: {
    fontSize: 11,
=======

  keyboardContainer: {
    flex: 1,
  },

  /* ============================================================
     HEADER
  ============================================================ */

  header: {
    height: 120,
    paddingTop: 28,
    paddingHorizontal: 20,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  backIcon: {
    width: 24,
    height: 24,
  },

  headerTitle: {
    color: COLORS.navy,
    fontSize: 19,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    fontWeight: '800',
  },
<<<<<<< HEAD
  recoveryArea: {
    marginTop: 26,
    marginBottom: 16,
    position: 'relative',
  },
  recoveryOuter: {
    width: 94,
    height: 94,
    borderRadius: 47,
    backgroundColor: '#EBF5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recoveryMiddle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#D6E9FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recoveryInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recoveryIcon: {
    width: 28,
    height: 28,
  },
  shieldBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.navyDark,
=======

  headerProfileCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    justifyContent: 'center',
  },
<<<<<<< HEAD
  shieldBadgeIcon: {
    width: 14,
    height: 14,
  },
  mainTitle: {
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '800',
=======

  profileIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.white,
  },

  /* ============================================================
     SCROLL
  ============================================================ */

  scrollView: {
    flex: 1,
  },

  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
  },

  /* ============================================================
     ACCOUNT BADGE
  ============================================================ */

  accountBadge: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginBottom: 15,
  },

  storeIcon: {
    width: 17,
    height: 17,
    marginRight: 7,
  },

  accountBadgeText: {
    color: COLORS.blueIcon,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  /* ============================================================
     RECOVERY ICON
  ============================================================ */

  recoveryIconWrapper: {
    width: 125,
    height: 125,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    overflow: 'visible',
  },

  recoveryIcon: {
    width: 105,
    height: 105,
    transform: [{scale: 2.5}],
  },

  /* ============================================================
     TITLE
  ============================================================ */

  mainTitle: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    color: COLORS.navy,
    fontSize: 27,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 9,
  },
  description: {
<<<<<<< HEAD
    fontSize: 15,
=======
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
<<<<<<< HEAD
    marginTop: 10,
    lineHeight: 22,
    paddingHorizontal: 10,
  },
=======
    paddingHorizontal: 7,
    marginBottom: 22,
  },

  /* ============================================================
     FORM CARD
  ============================================================ */

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  formCard: {
    backgroundColor: COLORS.white,
<<<<<<< HEAD
    borderRadius: 18,
    padding: 18,
    marginTop: 24,
=======
    borderRadius: 17,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 18,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    borderWidth: 1,
    borderColor: '#EDF1F4',
    marginBottom: 16,

    shadowColor: '#062D47',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.05,
    shadowRadius: 7,
    elevation: 2,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  inputLabel: {
<<<<<<< HEAD
    fontSize: 15,
=======
    color: COLORS.navyDark,
    fontSize: 14,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    fontWeight: '800',
  },
<<<<<<< HEAD
  accountType: {
    fontSize: 12,
=======

  accountTypeText: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    color: COLORS.greyLabel,
    fontSize: 11,
    fontWeight: '600',
  },
<<<<<<< HEAD
  inputWrapper: {
    height: 52,
=======

  /* ============================================================
     INPUT
  ============================================================ */

  inputWrapper: {
    height: 51,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    backgroundColor: COLORS.input,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
<<<<<<< HEAD
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 11,
=======

  emailIcon: {
    width: 20,
    height: 17,
    marginRight: 10,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },
  input: {
    flex: 1,
<<<<<<< HEAD
    fontSize: 14,
    color: COLORS.navy,
    fontWeight: '500',
    paddingVertical: 0,
  },
  helperText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 9,
    lineHeight: 17,
  },
  sendButton: {
    height: 52,
    backgroundColor: COLORS.buttonNavy,
    borderRadius: 12,
    justifyContent: 'center',
=======
    color: COLORS.navy,
    fontSize: 14,
    paddingVertical: 0,
  },

  /* ============================================================
     HELPER
  ============================================================ */

  helperText: {
    color: COLORS.greyLabel,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 9,
    marginBottom: 17,
    paddingHorizontal: 3,
  },

  /* ============================================================
     SEND BUTTON
  ============================================================ */

  sendButton: {
    height: 51,
    borderRadius: 11,
    backgroundColor: COLORS.buttonNavy,
    flexDirection: 'row',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: '#062D47',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 2,
  },
  sendButtonDisabled: {
    opacity: 0.7,
  },
<<<<<<< HEAD
  buttonContent: {
=======

  arrowIcon: {
    width: 18,
    height: 18,
    marginLeft: 8,
  },

  /* ============================================================
     BACK LOGIN
  ============================================================ */

  backLoginSection: {
    alignItems: 'center',
    marginTop: 0,
    marginBottom: 19,
  },

  backLoginQuestion: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 6,
  },

  backLoginButton: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
<<<<<<< HEAD
  sendButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  buttonArrowIcon: {
    width: 17,
    height: 17,
    marginLeft: 8,
  },
  backLoginArea: {
    marginTop: 26,
    alignItems: 'center',
  },
  backLoginText: {
    fontSize: 15,
    color: COLORS.textSecondary,
=======

  backLoginArrow: {
    color: COLORS.blueIcon,
    fontSize: 22,
    fontWeight: '500',
    lineHeight: 21,
    marginRight: 3,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },
  backLoginLink: {
<<<<<<< HEAD
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.blueIcon,
    marginTop: 6,
  },
  securityBadge: {
    marginTop: 36,
    backgroundColor: COLORS.blueSoft,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
=======
    color: COLORS.blueIcon,
    fontSize: 14,
    fontWeight: '800',
  },

  /* ============================================================
     SECURITY
  ============================================================ */

  securityBox: {
    backgroundColor: COLORS.blueSoft,
    borderRadius: 13,
    minHeight: 42,
    paddingHorizontal: 11,
    paddingVertical: 8,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  securityIcon: {
<<<<<<< HEAD
    width: 18,
    height: 18,
    marginRight: 10,
  },
  securityText: {
    fontSize: 11,
    color: COLORS.text,
    lineHeight: 16,
    textAlign: 'left',
=======
    width: 19,
    height: 19,
    marginRight: 8,
  },

  securityText: {
    flex: 1,
    color: '#536775',
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '600',
    textAlign: 'center',
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },
});