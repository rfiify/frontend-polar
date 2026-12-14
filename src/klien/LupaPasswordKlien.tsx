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
import {authApi} from '../services/auth.api';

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
  cyan: '#DFF5F7',
  greyLight: '#8A9BA7',
  greyLabel: '#7B8790',
  navyDark: '#073650',
  buttonNavy: '#173F5A',
};

/* ============================================================
  SCREEN
============================================================ */

export default function LupaPasswordKlien({navigation}: any) {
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

    if (loading) {
      return;
    }

    try {
      setLoading(true);
      await authApi.forgotPassword(emailTrimmed);
      navigation.navigate('VerifikasiOTPLupaPasswordKlien', {
        email: emailTrimmed,
      });
    } catch (err: any) {
      Alert.alert(
        'Gagal Mengirim OTP',
        err?.message || 'Tidak dapat mengirim kode pemulihan.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
        translucent={false}
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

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
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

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
        </View>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">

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

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}
              style={styles.backLoginButton}>

              <Text style={styles.backLoginArrow}>
                ‹
              </Text>

              <Text style={styles.backLoginLink}>
                Masuk Kembali
              </Text>
            </TouchableOpacity>
          </View>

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

  /* ============================================================
     SCREEN
  ============================================================ */

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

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
    fontWeight: '800',
  },

  headerProfileCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },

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
    color: COLORS.navy,
    fontSize: 27,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 9,
  },

  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    paddingHorizontal: 7,
    marginBottom: 22,
  },

  /* ============================================================
     FORM CARD
  ============================================================ */

  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 18,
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
    color: COLORS.navyDark,
    fontSize: 14,
    fontWeight: '800',
  },

  accountTypeText: {
    color: COLORS.greyLabel,
    fontSize: 11,
    fontWeight: '600',
  },

  /* ============================================================
     INPUT
  ============================================================ */

  inputWrapper: {
    height: 51,
    backgroundColor: COLORS.input,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  emailIcon: {
    width: 20,
    height: 17,
    marginRight: 10,
  },

  input: {
    flex: 1,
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

  sendButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },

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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  backLoginArrow: {
    color: COLORS.blueIcon,
    fontSize: 22,
    fontWeight: '500',
    lineHeight: 21,
    marginRight: 3,
  },

  backLoginLink: {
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  securityIcon: {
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
  },
});