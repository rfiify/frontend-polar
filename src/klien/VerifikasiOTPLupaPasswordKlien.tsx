import React, {useEffect, useRef, useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import {authApi} from '../services/auth.api';

const iconBack = require('../assets/klien/loginKlien/iconBack.png');
const iconProfile = require('../assets/klien/loginKlien/iconProfile.png');
const iconVerification = require('../assets/klien/loginKlien/iconVerification.png');
const iconEmail = require('../assets/klien/loginKlien/iconEmail.png');
const iconHourglass = require('../assets/klien/loginKlien/iconHourglass.png');
const iconArrowRight = require('../assets/klien/loginKlien/iconArrowRight.png');
const iconResend = require('../assets/klien/loginKlien/iconResend.png');
const iconSecurity = require('../assets/klien/loginKlien/iconSecurity.png');

// Semua ikon & logo di-import dari src/assets/klien/
// Sesuaikan nama file jika di folder aset lo memakai nama file lain
const ASSETS = {
  iconBack: require('../assets/klien/ic-back.png'),
  iconProfile: require('../assets/klien/ic-profile.png'),
  iconMailCheck: require('../assets/klien/ic-mail-check.png'),
  iconRecoveryLock: require('../assets/klien/ic-recovery-lock.png'),
  iconMail: require('../assets/klien/ic-mail.png'),
  iconHourglass: require('../assets/klien/ic-hourglass.png'),
  iconArrowRight: require('../assets/klien/ic-arrow-right.png'),
  iconResend: require('../assets/klien/ic-resend.png'),
  iconLockFooter: require('../assets/klien/ic-lock.png'),
};

const COLORS = {
  background: '#F3F8FC',
  white: '#FFFFFF',
  navy: '#062D47',
  navyDark: '#123F5A',
  blue: '#2B6B8E',
  blueSoft: '#DCEFFC',
  blueVerySoft: '#EAF4FC',
  text: '#173A50',
  secondary: '#596771',
  border: '#E8EEF3',
  muted: '#AAB7C1',
  red: '#C93030',
  otpPlaceholder: '#CBD5E0',
  greyIcon: '#4A5568',
};

export default function VerifikasiOTPLupaPasswordKlien({
  navigation,
  route,
}: any) {
  const email = route?.params?.email || '';

<<<<<<< HEAD
  const [otp, setOtp] = useState(['8', '4', '0', '', '', '']);
  const [seconds, setSeconds] = useState(55);
  const [loading, setLoading] = useState(false);
=======
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [seconds, setSeconds] = useState(60);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58

  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const handleOtpChange = (value: string, index: number) => {
    const cleanValue = value.replace(/[^0-9]/g, '').slice(-1);

    const newOtp = [...otp];
    newOtp[index] = cleanValue;
    setOtp(newOtp);

    if (cleanValue && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (event: any, index: number) => {
    if (
      event.nativeEvent.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');

    if (otpCode.length !== 6) {
      Alert.alert(
        'Gagal',
        'Masukkan 6 digit kode verifikasi.',
      );
      return;
    }

<<<<<<< HEAD
    try {
      setLoading(true);
      const response = await fetch(
        'http://10.0.2.2:5000/auth/verify-otp-forgot-password/klien',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            otp: otpCode,
          }),
        },
      );

      const data = await response.json();
      if (!response.ok) {
        Alert.alert(
          'Verifikasi Gagal',
          data.message || 'Kode OTP tidak valid atau sudah kedaluwarsa.',
        );
        return;
      }

      navigation.navigate('ResetPasswordKlien', {
        email,
        otp: otpCode,
      });
    } catch (error) {
      navigation.navigate('ResetPasswordKlien', {email, otp: otpCode});
=======
    if (loading) {
      return;
    }

    try {
      setLoading(true);
      await authApi.verifyResetOtp(email, otpCode);
      navigation.navigate('ResetPasswordKlien', {email, otp: otpCode});
    } catch (err: any) {
      Alert.alert(
        'Verifikasi Gagal',
        err?.message || 'Kode OTP tidak valid atau sudah kedaluwarsa.',
      );
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
<<<<<<< HEAD
    if (seconds > 0) return;

    try {
      await fetch('http://10.0.2.2:5000/auth/forgot-password/klien', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email}),
      });
    } catch (_) {
      // Tetap reset timer agar pengguna bisa mencoba kembali
    }

    setSeconds(55);
    Alert.alert('OTP Dikirim', 'Kode OTP baru telah dikirim ke email Anda.');
=======
    if (seconds > 0 || resending) return;

    try {
      setResending(true);
      await authApi.resendResetOtp(email);
      setSeconds(60);

      Alert.alert(
        'OTP Dikirim',
        'Kode OTP baru telah dikirim ke email Anda.',
      );
    } catch (err: any) {
      Alert.alert(
        'Gagal Kirim Ulang',
        err?.message || 'Tidak dapat mengirim ulang kode OTP.',
      );
    } finally {
      setResending(false);
    }
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  };

  const firstEmptyIndex = otp.findIndex(v => v === '');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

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

            <Text style={styles.headerTitle}>Verifikasi Akun</Text>
=======
              onPress={() => navigation.goBack()}>

              <Image
                source={iconBack}
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              Verifikasi Akun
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
            {/* BADGE */}
            <View style={styles.badge}>
              <View style={styles.badgeDots}>
                <View style={styles.badgeDot} />
                <View style={styles.badgeDotSmall} />
              </View>
<<<<<<< HEAD
=======

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              <Text style={styles.badgeText}>
                VERIFIKASI KODE OTP • POLAR KLIEN
              </Text>
            </View>

            {/* ILLUSTRATION */}
            <View style={styles.illustrationArea}>
<<<<<<< HEAD
              <View style={styles.circleBg}>
                <Image
                  source={ASSETS.iconMailCheck}
                  style={styles.mailCheckIcon}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.badgeOverlap}>
                <Image
                  source={ASSETS.iconRecoveryLock}
                  style={styles.overlapLockIcon}
                  resizeMode="contain"
                />
              </View>
=======
              <Image
                source={iconVerification}
                style={styles.verificationIcon}
                resizeMode="contain"
              />
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </View>

            {/* TITLE */}
            <Text style={styles.mainTitle}>
              Verifikasi Kode OTP
            </Text>

            <Text style={styles.description}>
<<<<<<< HEAD
              Masukkan 6 digit kode verifikasi yang telah dikirimkan ke email
              Klien/Mitra Anda:
=======
              Masukkan 6 digit kode verifikasi yang telah
              dikirimkan ke email Klien/Mitra Anda:
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </Text>

            {/* EMAIL INFO CARD */}
            <View style={styles.infoCard}>
              <View style={styles.emailRow}>
                <Image
<<<<<<< HEAD
                  source={ASSETS.iconMail}
                  style={styles.emailIconSmall}
                  resizeMode="contain"
                />
                <Text style={styles.emailText}>{email}</Text>
=======
                  source={iconEmail}
                  style={styles.emailIconSmall}
                  resizeMode="contain"
                />

                <Text style={styles.emailText}>
                  {email}
                </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              </View>

              <View style={styles.expiredRow}>
                <Image
<<<<<<< HEAD
                  source={ASSETS.iconHourglass}
                  style={styles.hourglassIcon}
                  resizeMode="contain"
                />
                <Text style={styles.expiredText}>
                  Kode kedaluwarsa dalam{' '}
                  <Text style={styles.boldText}>5 menit</Text>
=======
                  source={iconHourglass}
                  style={styles.hourglassIcon}
                  resizeMode="contain"
                />

                <Text style={styles.expiredText}>
                  Kode kedaluwarsa dalam{' '}
                  <Text style={styles.boldText}>
                    5 menit
                  </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                </Text>
              </View>
            </View>

            {/* OTP CARD */}
            <View style={styles.otpCard}>
              <View style={styles.otpHeader}>
                <Text style={styles.otpLabel}>
                  KODE VERIFIKASI 6-DIGIT
                </Text>

                <View style={styles.autoBadge}>
                  <Text style={styles.autoText}>
                    Otomatis
                  </Text>
                </View>
              </View>

              <View style={styles.otpInputRow}>
                {otp.map((value, index) => {
<<<<<<< HEAD
                  const isActive =
                    index === firstEmptyIndex ||
                    (firstEmptyIndex === -1 && index === 5);
=======
                  const firstEmptyIndex =
                    otp.findIndex(v => v === '');

                  const isActive =
                    index === firstEmptyIndex ||
                    (otp.every(v => v !== '') && index === 5);
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58

                  return (
                    <View
                      key={index}
                      style={[
                        styles.otpBox,
                        value !== '' && styles.otpBoxFilled,
                        isActive && styles.otpBoxActive,
                      ]}>
<<<<<<< HEAD
=======

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                      <TextInput
                        ref={ref => {
                          inputRefs.current[index] = ref;
                        }}
                        value={value}
<<<<<<< HEAD
                        onChangeText={text => handleOtpChange(text, index)}
                        onKeyPress={event => handleKeyPress(event, index)}
=======
                        onChangeText={text =>
                          handleOtpChange(text, index)
                        }
                        onKeyPress={event =>
                          handleKeyPress(event, index)
                        }
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                        keyboardType="number-pad"
                        maxLength={1}
                        style={styles.textInput}
                        placeholder={index >= 4 ? '-' : ''}
<<<<<<< HEAD
                        placeholderTextColor={COLORS.otpPlaceholder}
=======
                        placeholderTextColor={
                          COLORS.otpPlaceholder
                        }
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                      />
                    </View>
                  );
                })}
              </View>

              <Text style={styles.securityNote}>
<<<<<<< HEAD
                Pastikan tidak membagikan kode OTP kepada siapapun termasuk pihak
                POLAR.
=======
                Pastikan tidak membagikan kode OTP kepada
                siapapun termasuk pihak POLAR.
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
              </Text>
            </View>

            {/* PRIMARY BUTTON */}
            <TouchableOpacity
<<<<<<< HEAD
              style={[
                styles.primaryButton,
                loading && styles.primaryButtonDisabled,
              ]}
              activeOpacity={0.85}
              onPress={handleVerify}
              disabled={loading}>
              <Text style={styles.primaryButtonText}>
                {loading ? 'Memverifikasi...' : 'Lanjutkan Buat Sandi Baru'}
              </Text>
              {!loading && (
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.arrowIcon}
                  resizeMode="contain"
                />
              )}
=======
              style={styles.primaryButton}
              onPress={handleVerify}>

              <Text style={styles.primaryButtonText}>
                Lanjutkan Buat Sandi Baru
              </Text>

              <Image
                source={iconArrowRight}
                style={styles.arrowIcon}
                resizeMode="contain"
              />
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </TouchableOpacity>

            {/* RESEND SECTION */}
            <View style={styles.resendArea}>
              <Text style={styles.resendLabel}>
                Tidak menerima kode?
              </Text>

              <TouchableOpacity
                style={styles.resendButton}
                disabled={seconds > 0}
                onPress={handleResend}>
<<<<<<< HEAD
                <Image
                  source={ASSETS.iconResend}
                  style={styles.resendIcon}
                  resizeMode="contain"
                />
                <Text style={styles.resendLink}>
                  Kirim Ulang OTP{' '}
                  <Text style={styles.timerText}>(Tunggu {seconds}s)</Text>
=======

                <Image
                  source={iconResend}
                  style={styles.resendIcon}
                  resizeMode="contain"
                />

                <Text style={styles.resendLink}>
                  Kirim Ulang OTP{' '}
                  <Text style={styles.timerText}>
                    (Tunggu {seconds}s)
                  </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                </Text>
              </TouchableOpacity>
            </View>

            {/* SECONDARY BUTTON */}
            <TouchableOpacity
              style={styles.backToLoginButton}
<<<<<<< HEAD
              activeOpacity={0.8}
              onPress={() => navigation.navigate('LoginKlien')}>
              <Image
                source={ASSETS.iconBack}
                style={styles.backToLoginIcon}
                resizeMode="contain"
              />
              <Text style={styles.backToLoginText}>Kembali ke Login Klien</Text>
=======
              onPress={() =>
                navigation.navigate('LoginKlien')
              }>

              <Image
                source={iconBack}
                style={styles.backToLoginIcon}
                resizeMode="contain"
              />

              <Text style={styles.backToLoginText}>
                Kembali ke Login Klien
              </Text>
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
            </TouchableOpacity>

            {/* FOOTER */}
            <View style={styles.footer}>
<<<<<<< HEAD
              <View style={styles.footerRow}>
                <Image
                  source={ASSETS.iconLockFooter}
                  style={styles.footerLockIcon}
                  resizeMode="contain"
                />
=======
              <View style={styles.footerBadge}>
                <Image
                  source={iconSecurity}
                  style={styles.securityIcon}
                  resizeMode="contain"
                />

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
                <Text style={styles.footerBadgeText}>
                  Enkripsi SSL 256-Bit • Rekening Bersama POLAR
                </Text>
              </View>

              <Text style={styles.copyrightText}>
                Politeknik Negeri Lampung © 2025 Mitra Industri
              </Text>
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

  badgeDots: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 7,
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
    opacity: 0.5,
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
<<<<<<< HEAD
  circleBg: {
    width: 94,
    height: 94,
    borderRadius: 47,
    backgroundColor: '#EBF5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mailCheckIcon: {
    width: 40,
    height: 40,
  },
  badgeOverlap: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.navyDark,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.background,
  },
  overlapLockIcon: {
    width: 16,
    height: 16,
=======

  verificationIcon: {
    width: 120,
    height: 120,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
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
    color: COLORS.secondary,
    textAlign: 'center',
    paddingHorizontal: 10,
    lineHeight: 22,
    marginBottom: 20,
  },

  infoCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDF1F5',
    marginBottom: 20,
  },

  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  emailIconSmall: {
<<<<<<< HEAD
    width: 19,
    height: 19,
    marginRight: 9,
=======
    width: 20,
    height: 15,
    marginRight: 10,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  emailText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.navy,
  },

  expiredRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  hourglassIcon: {
    width: 16,
    height: 16,
<<<<<<< HEAD
    marginRight: 7,
=======
    marginRight: 8,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  expiredText: {
    fontSize: 13,
    color: COLORS.secondary,
    fontWeight: '500',
  },

  boldText: {
    fontWeight: '800',
    color: COLORS.text,
  },

  otpCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EDF1F5',
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
<<<<<<< HEAD
    shadowOffset: {width: 0, height: 3},
=======
    shadowOffset: {
      width: 0,
      height: 4,
    },
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    shadowOpacity: 0.03,
    shadowRadius: 10,
  },

  otpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  otpLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#4A5568',
    letterSpacing: 0.5,
  },

  autoBadge: {
    backgroundColor: '#E6F3FF',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 8,
  },

  autoText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.blue,
  },

  otpInputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  otpBox: {
    width: 48,
    height: 58,
    backgroundColor: '#F7FAFC',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },

  otpBoxFilled: {
    borderColor: '#123F5A',
    backgroundColor: COLORS.white,
  },

  otpBoxActive: {
    borderColor: '#123F5A',
    borderWidth: 2,
    backgroundColor: COLORS.white,
  },

  textInput: {
    fontSize: 25,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    width: '100%',
    height: '100%',
    paddingVertical: 0,
  },

  securityNote: {
    fontSize: 12.5,
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 18,
  },

  primaryButton: {
    width: '100%',
    height: 54,
    backgroundColor: COLORS.navyDark,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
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
<<<<<<< HEAD
    marginLeft: 10,
    width: 18,
    height: 18,
=======
    width: 20,
    height: 20,
    marginLeft: 12,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  resendArea: {
    alignItems: 'center',
    marginBottom: 18,
  },

  resendLabel: {
    fontSize: 14.5,
    color: COLORS.secondary,
    marginBottom: 6,
  },

  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
<<<<<<< HEAD
=======

>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  resendIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  },

  resendLink: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.blue,
  },

  timerText: {
    color: COLORS.secondary,
    fontWeight: '600',
  },

  backToLoginButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
<<<<<<< HEAD
  backToLoginIcon: {
    width: 18,
    height: 18,
=======

  backToLoginIcon: {
    width: 20,
    height: 20,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    marginRight: 10,
  },

  backToLoginText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },

  footer: {
    alignItems: 'center',
    marginTop: 6,
    width: '100%',
  },
<<<<<<< HEAD
  footerRow: {
=======

  footerBadge: {
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
<<<<<<< HEAD
  footerLockIcon: {
    width: 15,
    height: 15,
    marginRight: 6,
=======

  securityIcon: {
    width: 16,
    height: 18,
    marginRight: 10,
>>>>>>> 3cdf80d5f7e868f210b640bcb7607a659a9b5a58
  },

  footerBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#526D7D',
  },

  copyrightText: {
    fontSize: 12.5,
    color: '#94A3B8',
    textAlign: 'center',
    fontWeight: '500',
  },
});