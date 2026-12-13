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

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [seconds, setSeconds] = useState(60);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const inputRefs = useRef<Array<TextInput | null>>([]);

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
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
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
          </View>

          <View style={styles.headerProfile}>
            <View style={styles.profileCircle}>
              <Image
                source={iconProfile}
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

              <Text style={styles.badgeText}>
                VERIFIKASI KODE OTP • POLAR KLIEN
              </Text>
            </View>

            {/* ILLUSTRATION */}
            <View style={styles.illustrationArea}>
              <Image
                source={iconVerification}
                style={styles.verificationIcon}
                resizeMode="contain"
              />
            </View>

            {/* TITLE */}
            <Text style={styles.mainTitle}>
              Verifikasi Kode OTP
            </Text>

            <Text style={styles.description}>
              Masukkan 6 digit kode verifikasi yang telah
              dikirimkan ke email Klien/Mitra Anda:
            </Text>

            {/* EMAIL INFO CARD */}
            <View style={styles.infoCard}>
              <View style={styles.emailRow}>
                <Image
                  source={iconEmail}
                  style={styles.emailIconSmall}
                  resizeMode="contain"
                />

                <Text style={styles.emailText}>
                  {email}
                </Text>
              </View>

              <View style={styles.expiredRow}>
                <Image
                  source={iconHourglass}
                  style={styles.hourglassIcon}
                  resizeMode="contain"
                />

                <Text style={styles.expiredText}>
                  Kode kedaluwarsa dalam{' '}
                  <Text style={styles.boldText}>
                    5 menit
                  </Text>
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
                  const firstEmptyIndex =
                    otp.findIndex(v => v === '');

                  const isActive =
                    index === firstEmptyIndex ||
                    (otp.every(v => v !== '') && index === 5);

                  return (
                    <View
                      key={index}
                      style={[
                        styles.otpBox,
                        value !== '' && styles.otpBoxFilled,
                        isActive && styles.otpBoxActive,
                      ]}>

                      <TextInput
                        ref={ref =>
                          (inputRefs.current[index] = ref)
                        }
                        value={value}
                        onChangeText={text =>
                          handleOtpChange(text, index)
                        }
                        onKeyPress={event =>
                          handleKeyPress(event, index)
                        }
                        keyboardType="number-pad"
                        maxLength={1}
                        style={styles.textInput}
                        placeholder={index >= 4 ? '-' : ''}
                        placeholderTextColor={
                          COLORS.otpPlaceholder
                        }
                      />
                    </View>
                  );
                })}
              </View>

              <Text style={styles.securityNote}>
                Pastikan tidak membagikan kode OTP kepada
                siapapun termasuk pihak POLAR.
              </Text>
            </View>

            {/* PRIMARY BUTTON */}
            <TouchableOpacity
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
                </Text>
              </TouchableOpacity>
            </View>

            {/* SECONDARY BUTTON */}
            <TouchableOpacity
              style={styles.backToLoginButton}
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
            </TouchableOpacity>

            {/* FOOTER */}
            <View style={styles.footer}>
              <View style={styles.footerBadge}>
                <Image
                  source={iconSecurity}
                  style={styles.securityIcon}
                  resizeMode="contain"
                />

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
    paddingBottom: 40,
  },

  header: {
    height: 110,
    paddingTop: 45,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginRight: 8,
  },

  backIcon: {
    width: 22,
    height: 22,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.navy,
  },

  headerProfile: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },

  profileCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.navy,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  profileIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.white,
  },

  content: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 15,
  },

  badge: {
    backgroundColor: '#E7F2FC',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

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
    opacity: 0.5,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#2D6B8E',
    letterSpacing: 0.5,
  },

  illustrationArea: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  verificationIcon: {
    width: 120,
    height: 120,
  },

  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 5,
  },

  description: {
    fontSize: 14,
    color: COLORS.secondary,
    textAlign: 'center',
    paddingHorizontal: 10,
    lineHeight: 20,
    marginBottom: 20,
  },

  infoCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    paddingVertical: 15,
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
    width: 20,
    height: 15,
    marginRight: 10,
  },

  emailText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
  },

  expiredRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  hourglassIcon: {
    width: 12,
    height: 16,
    marginRight: 8,
  },

  expiredText: {
    fontSize: 12,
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
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EDF1F5',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.03,
    shadowRadius: 15,
  },

  otpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  otpLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#4A5568',
    letterSpacing: 0.5,
  },

  autoBadge: {
    backgroundColor: '#E6F3FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },

  autoText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.blue,
  },

  otpInputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  otpBox: {
    width: 46,
    height: 56,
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
    backgroundColor: COLORS.white,
  },

  textInput: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    width: '100%',
    height: '100%',
  },

  securityNote: {
    fontSize: 11,
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: 16,
  },

  primaryButton: {
    width: '100%',
    height: 54,
    backgroundColor: COLORS.navyDark,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  primaryButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },

  arrowIcon: {
    width: 20,
    height: 20,
    marginLeft: 12,
  },

  resendArea: {
    alignItems: 'center',
    marginBottom: 20,
  },

  resendLabel: {
    fontSize: 13,
    color: COLORS.secondary,
    marginBottom: 6,
  },

  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  resendIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  },

  resendLink: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.blue,
  },

  timerText: {
    color: COLORS.secondary,
    fontWeight: '600',
  },

  backToLoginButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#F0F7FF',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  backToLoginIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },

  backToLoginText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },

  footer: {
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },

  footerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E7F2FC',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 25,
    marginBottom: 10,
  },

  securityIcon: {
    width: 16,
    height: 18,
    marginRight: 10,
  },

  footerBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#526D7D',
  },

  copyrightText: {
    fontSize: 11,
    color: '#A0AEC0',
    textAlign: 'center',
    fontWeight: '500',
  },
});