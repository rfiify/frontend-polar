import React, { useRef, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Keyboard,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { authApi } from '../services/auth.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  iconBack: require('../assets/loginPerusahaan/iconArrowBack.png'),
  iconBuilding: require('../assets/loginPerusahaan/iconBuilding.png'),
  iconOtpMail: require('../assets/loginPerusahaan/iconOtpMail.png'),
  iconLock: require('../assets/loginPerusahaan/iconLock.png'),
  iconTimer: require('../assets/loginPerusahaan/iconTimer.png'),
  iconShieldCheck: require('../assets/loginPerusahaan/iconShieldCheck.png'),
  iconArrowRight: require('../assets/loginPerusahaan/iconArrowRight.png'),
  iconHeadset: require('../assets/loginPerusahaan/iconHeadset.png'),
  iconCheck: require('../assets/loginPerusahaan/iconCheck.png'),
  iconGear: require('../assets/loginPerusahaan/iconGear.png'),
};

const COLORS = {
  background: '#F4F7FA',
  white: '#FFFFFF',
  navy: '#082A42',
  navyDeep: '#062D47',
  textSecondary: '#586975',
  textMuted: '#8FA0AC',
  border: '#E6EEF4',
  badgeBg: '#E3EFF8',
  badgeText: '#1D5F8A',
  heroBg: '#EBF4FA',
  heroBorder: '#DCEAF5',
};

type Props = {
  navigation: any;
  route?: any;
};

export default function VerifikasiOTPPerusahaan({
  navigation,
  route,
}: Props) {
  const email = route?.params?.email || 'hrd@perusahaan.co.id';

  const [otp, setOtp] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const inputRef = useRef<TextInput>(null);

  const handleOTPChange = (value: string) => {
    const cleanValue = value.replace(/[^0-9]/g, '').slice(0, 6);
    setOtp(cleanValue);
  };

  const handleVerify = async () => {
    Keyboard.dismiss();
    if (otp.length !== 6) {
      Alert.alert('OTP Tidak Lengkap', 'Masukkan 6 digit kode OTP.');
      return;
    }
    if (loading) {
      return;
    }
    try {
      setLoading(true);
      await authApi.verifyResetOtp(email, otp);
      setShowSuccessModal(true);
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
    if (resending) {
      return;
    }
    try {
      setResending(true);
      await authApi.resendResetOtp(email);
      Alert.alert(
        'Kode Dikirim Ulang',
        `Kode OTP baru telah dikirimkan ke ${email}.`,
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

  const handleCreateNewPassword = () => {
    setShowSuccessModal(false);
    navigation.navigate('ResetPasswordPerusahaan', {
      email,
      otp,
    });
  };

  return (
    <View style={styles.rootContainer}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.white}
          translucent={false}
        />

        <View style={styles.mainContainer}>
          {/* Top Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                style={styles.backButton}
                activeOpacity={0.75}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                onPress={() => navigation.goBack()}>
                <Image
                  source={ASSETS.iconBack}
                  style={styles.backIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Verifikasi Akun</Text>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}>
            <View style={styles.content}>
              {/* Top Badge */}
              <View style={styles.badgePill}>
                <View style={styles.badgeDot} />
                <Text style={styles.badgeText}>
                  VERIFIKASI KODE OTP • PERUSAHAAN MITRA
                </Text>
              </View>

              {/* OTP Mail Illustration */}
              <View style={styles.otpHeroWrapper}>
                <View style={styles.otpHeroBox}>
                  <Image
                    source={ASSETS.iconOtpMail}
                    style={styles.otpHeroIcon}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.otpLockBadge}>
                  <Image
                    source={ASSETS.iconLock}
                    style={styles.otpLockIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* Title & Subtitle */}
              <Text style={styles.title}>Verifikasi Kode OTP</Text>
              <Text style={styles.subtitle}>
                Masukkan 6 digit kode keamanan yang telah dikirimkan ke email resmi
                perusahaan:
              </Text>

              {/* Registered Email & Timer Card */}
              <View style={styles.emailCard}>
                <View style={styles.emailIconBox}>
                  <Image
                    source={ASSETS.iconBuilding}
                    style={styles.emailIconImg}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.emailContent}>
                  <Text style={styles.emailLabel}>Email Terdaftar</Text>
                  <Text style={styles.emailText} numberOfLines={1}>
                    {email}
                  </Text>
                </View>

                <View style={styles.timerBadge}>
                  <Image
                    source={ASSETS.iconTimer}
                    style={styles.timerIconImg}
                    resizeMode="contain"
                  />
                  <Text style={styles.timerText}>04:45</Text>
                </View>
              </View>

              {/* 6-Digit OTP Boxes */}
              <TouchableOpacity
                activeOpacity={1}
                style={styles.otpRow}
                onPress={() => inputRef.current?.focus()}>
                {[0, 1, 2, 3, 4, 5].map(index => {
                  const value = otp[index] || '';
                  const isActive = index === otp.length && otp.length < 6;

                  return (
                    <View
                      key={index}
                      style={[
                        styles.otpBox,
                        value !== '' && styles.otpBoxFilled,
                        isActive && styles.otpBoxActive,
                      ]}>
                      <Text
                        style={[
                          styles.otpText,
                          value === '' && styles.otpPlaceholder,
                        ]}>
                        {value || (isActive ? '–' : '•')}
                      </Text>
                    </View>
                  );
                })}
              </TouchableOpacity>

              <TextInput
                ref={inputRef}
                value={otp}
                onChangeText={handleOTPChange}
                keyboardType="number-pad"
                maxLength={6}
                style={styles.hiddenInput}
                caretHidden
              />

              {/* Security Warning */}
              <View style={styles.warningRow}>
                <Image
                  source={ASSETS.iconShieldCheck}
                  style={styles.warningIconImg}
                  resizeMode="contain"
                />
                <Text style={styles.warningText}>
                  Jangan bagikan kode verifikasi ini kepada siapapun.
                </Text>
              </View>

              {/* Verify Button */}
              <TouchableOpacity
                style={styles.verifyButton}
                activeOpacity={0.82}
                onPress={handleVerify}>
                <Text style={styles.verifyButtonText}>Verifikasi</Text>
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.verifyArrowImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              {/* Step Info */}
              <Text style={styles.stepText}>
                Langkah 2 dari 3: Pemulihan Kredensial Perusahaan
              </Text>

              {/* Resend Row */}
              <View style={styles.resendRow}>
                <Text style={styles.resendText}>Belum menerima kode?</Text>
                <TouchableOpacity activeOpacity={0.75} onPress={handleResend}>
                  <Text style={styles.resendLink}>Kirim Ulang Sekarang</Text>
                </TouchableOpacity>
              </View>

              {/* Back to Forgot Password */}
              <TouchableOpacity
                style={styles.backForgotButton}
                activeOpacity={0.75}
                onPress={() => navigation.goBack()}>
                <Image
                  source={ASSETS.iconBack}
                  style={styles.backForgotIcon}
                  resizeMode="contain"
                />
                <Text style={styles.backForgotText}>
                  Kembali ke Lupa Kata Sandi
                </Text>
              </TouchableOpacity>

              {/* Help Card */}
              <View style={styles.helpCard}>
                <Image
                  source={ASSETS.iconHeadset}
                  style={styles.helpIconImg}
                  resizeMode="contain"
                />
                <Text style={styles.helpTitle}>Kendala akun?</Text>
                <TouchableOpacity
                  activeOpacity={0.75}
                  onPress={() =>
                    Alert.alert(
                      'CS Mitra Polinela',
                      'Menghubungi layanan bantuan Mitra Industri Polinela.',
                    )
                  }>
                  <Text style={styles.helpLink}>Hubungi CS Mitra Polinela</Text>
                </TouchableOpacity>
              </View>

              {/* Security Footer */}
              <View style={styles.securityFooter}>
                <Image
                  source={ASSETS.iconShieldCheck}
                  style={styles.securityFooterIconImg}
                  resizeMode="contain"
                />
                <Text style={styles.securityFooterText}>
                  Enkripsi SSL 256-Bit • Portal Industri Resmi POLINELA
                </Text>
              </View>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>

      {/* Fullscreen Popup Overlay */}
      {showSuccessModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.successModal}>
            <View style={styles.successIconOuter}>
              <View style={styles.successIconInner}>
                <Image
                  source={ASSETS.iconCheck}
                  style={styles.checkIconImg}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.successSmallBadge}>
                <Image
                  source={ASSETS.iconGear}
                  style={styles.smallBadgeIconImg}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Text style={styles.successTitle}>Verifikasi Berhasil!</Text>
            <Text style={styles.successDescription}>
              Kode keamanan OTP resmi perusahaan telah berhasil diverifikasi.
              Silakan lanjutkan untuk membuat kata sandi baru akun Anda.
            </Text>

            <TouchableOpacity
              style={styles.successButton}
              activeOpacity={0.85}
              onPress={handleCreateNewPassword}>
              <Text style={styles.successButtonText}>Buat Sandi Baru</Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.successButtonArrowImg}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <View style={styles.modalSecurityRow}>
              <Image
                source={ASSETS.iconShieldCheck}
                style={styles.modalSecurityIconImg}
                resizeMode="contain"
              />
              <Text style={styles.modalSecurityText}>
                Sesi Aman Terenkripsi POLINELA
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 36,
  },

  header: {
    paddingTop: Platform.OS === 'android' ? 56 : 24,
    paddingBottom: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginRight: 8,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.navy,
  },
  headerTitle: {
    color: COLORS.navy,
    fontSize: 19,
    fontWeight: '800',
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    alignItems: 'center',
  },

  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.badgeBg,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 7,
    gap: 6,
    marginBottom: 20,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.badgeText,
  },
  badgeText: {
    color: COLORS.badgeText,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  otpHeroWrapper: {
    width: 82,
    height: 82,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    position: 'relative',
  },
  otpHeroBox: {
    width: 74,
    height: 74,
    borderRadius: 20,
    backgroundColor: COLORS.heroBg,
    borderWidth: 1,
    borderColor: COLORS.heroBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpHeroIcon: {
    width: 34,
    height: 34,
    tintColor: COLORS.navyDeep,
  },
  otpLockBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 2.5,
    borderColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpLockIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.white,
  },

  title: {
    color: COLORS.navy,
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: 18,
    paddingHorizontal: 8,
  },

  emailCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },
  emailIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.heroBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  emailIconImg: {
    width: 18,
    height: 18,
    tintColor: COLORS.badgeText,
  },
  emailContent: {
    flex: 1,
  },
  emailLabel: {
    color: COLORS.textSecondary,
    fontSize: 11.5,
    fontWeight: '600',
    marginBottom: 2,
  },
  emailText: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },
  timerBadge: {
    backgroundColor: COLORS.badgeBg,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timerIconImg: {
    width: 13,
    height: 13,
    tintColor: COLORS.badgeText,
  },
  timerText: {
    color: COLORS.badgeText,
    fontSize: 12,
    fontWeight: '800',
  },

  otpRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 6,
  },
  otpBox: {
    flex: 1,
    height: 54,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
    borderColor: COLORS.heroBorder,
  },
  otpBoxActive: {
    borderColor: COLORS.badgeText,
  },
  otpBoxFilled: {
    borderColor: COLORS.navyDeep,
    backgroundColor: COLORS.heroBg,
  },
  otpText: {
    color: COLORS.navy,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  otpPlaceholder: {
    color: COLORS.textMuted,
    fontSize: 18,
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
    left: -100,
  },

  warningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    gap: 6,
  },
  warningIconImg: {
    width: 14,
    height: 14,
    tintColor: COLORS.textSecondary,
  },
  warningText: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
    lineHeight: 18,
  },

  verifyButton: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  verifyButtonText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  verifyArrowImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  stepText: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 12,
  },

  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  resendText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  resendLink: {
    color: COLORS.badgeText,
    fontSize: 13,
    fontWeight: '800',
    marginLeft: 5,
  },

  backForgotButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 20,
  },
  backForgotIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.badgeText,
  },
  backForgotText: {
    color: COLORS.badgeText,
    fontSize: 13.5,
    fontWeight: '700',
  },

  helpCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    minHeight: 54,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
    marginBottom: 14,
  },
  helpIconImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.badgeText,
  },
  helpTitle: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
    fontWeight: '600',
  },
  helpLink: {
    color: COLORS.badgeText,
    fontSize: 12.5,
    fontWeight: '800',
  },

  securityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  securityFooterIconImg: {
    width: 13,
    height: 13,
    tintColor: COLORS.textMuted,
  },
  securityFooterText: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '500',
  },

  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
    elevation: 999,
    backgroundColor: 'rgba(8, 42, 66, 0.56)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  successModal: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 20,
  },
  successIconOuter: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.heroBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    position: 'relative',
  },
  successIconInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIconImg: {
    width: 28,
    height: 28,
    tintColor: COLORS.white,
  },
  successSmallBadge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.badgeText,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: COLORS.white,
  },
  smallBadgeIconImg: {
    width: 14,
    height: 14,
    tintColor: COLORS.white,
  },
  successTitle: {
    color: COLORS.navy,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 10,
  },
  successDescription: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20.5,
    textAlign: 'center',
    marginBottom: 22,
    paddingHorizontal: 4,
  },
  successButton: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
  },
  successButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },
  successButtonArrowImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
  modalSecurityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  modalSecurityIconImg: {
    width: 14,
    height: 14,
    tintColor: COLORS.textMuted,
  },
  modalSecurityText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});