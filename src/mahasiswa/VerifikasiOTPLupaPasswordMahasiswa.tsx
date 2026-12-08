import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Clipboard,
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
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

const ASSETS: Record<string, ImageSourcePropType> = {
  iconBack: require('../assets/loginMahasiswa/iconArrowBack.png'),
  iconMail: require('../assets/loginMahasiswa/iconMail.png'),
  iconChat: require('../assets/loginMahasiswa/iconChat.png'),
  iconCheck: require('../assets/loginMahasiswa/iconCheck.png'),
  iconClock: require('../assets/loginMahasiswa/iconInfoCircle.png'),
  iconClipboard: require('../assets/loginMahasiswa/iconIdCard.png'),
  iconRefresh: require('../assets/loginMahasiswa/iconArrowRight.png'),
  iconArrowRight: require('../assets/loginMahasiswa/iconArrowRight.png'),
  iconHelp: require('../assets/loginMahasiswa/iconInfoCircle.png'),
  iconExternal: require('../assets/loginMahasiswa/iconArrowRight.png'),
};

const COLORS = {
  background: '#F4F7FA',
  white: '#FFFFFF',
  navy: '#082A42',
  navyDeep: '#062D47',
  tealBadge: '#0C524E',
  textSecondary: '#586975',
  textMuted: '#8FA0AC',
  border: '#E6EEF4',
  inputBg: '#EEF5FB',
  inputBorder: '#DCEAF5',
  badgeBg: '#E3EFF8',
  badgeText: '#1D5F8A',
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      method?: 'email' | 'whatsapp';
      email?: string;
      emailOrNim?: string;
      whatsapp?: string;
    };
  };
};

const maskEmail = (raw?: string) => {
  const value = (raw || '').trim();
  if (!value) {
    return 'm***@polinela.ac.id';
  }
  if (!value.includes('@')) {
    return `${value.slice(0, 1)}***@polinela.ac.id`;
  }
  const [local, domain] = value.split('@');
  const firstChar = local.charAt(0) || 'm';
  return `${firstChar}***@${domain}`;
};

const maskPhone = (raw?: string) => {
  const digits = (raw || '').replace(/[^0-9]/g, '');
  if (!digits) {
    return '+62 812-••••-7890';
  }
  const normalized = digits.startsWith('62')
    ? digits
    : digits.startsWith('0')
      ? `62${digits.slice(1)}`
      : `62${digits}`;
  const prefix = normalized.slice(0, 5);
  const suffix = normalized.slice(-4);
  return `+${prefix.slice(0, 2)} ${prefix.slice(2)}-••••-${suffix}`;
};

export default function VerifikasiOTPLupaPasswordMahasiswa({
  navigation,
  route,
}: Props) {
  const initialMethod: 'email' | 'whatsapp' =
    route?.params?.method === 'whatsapp' ? 'whatsapp' : 'email';

  const [channel, setChannel] = useState<'email' | 'whatsapp'>(initialMethod);
  const [otpDigits, setOtpDigits] = useState<string[]>([
    '',
    '',
    '',
    '',
    '',
    '',
  ]);
  const [secondsLeft, setSecondsLeft] = useState<number>(54);
  const [verifying, setVerifying] = useState<boolean>(false);

  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const rawEmail = route?.params?.email || route?.params?.emailOrNim;
  const rawWhatsapp = route?.params?.whatsapp;

  const formattedTimer = `00:${String(secondsLeft).padStart(2, '0')}`;

  const handleOtpChange = (text: string, index: number) => {
    const cleaned = text.replace(/[^0-9]/g, '');

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, 6).split('');
      const next = ['', '', '', '', '', ''];
      pasted.forEach((char, idx) => {
        next[idx] = char;
      });
      setOtpDigits(next);
      const focusIndex = Math.min(pasted.length, 5);
      inputRefs.current[focusIndex]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = cleaned;
    setOtpDigits(next);

    if (cleaned && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (
      e.nativeEvent.key === 'Backspace' &&
      !otpDigits[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePasteOtp = async () => {
    try {
      const clipboardContent = await Clipboard.getString();
      const digitsOnly = (clipboardContent || '')
        .replace(/[^0-9]/g, '')
        .slice(0, 6);

      if (!digitsOnly) {
        Alert.alert(
          'Clipboard Kosong',
          'Tidak ditemukan kode OTP angka di clipboard.',
        );
        return;
      }

      const next = ['', '', '', '', '', ''];
      digitsOnly.split('').forEach((char, idx) => {
        next[idx] = char;
      });
      setOtpDigits(next);
      inputRefs.current[Math.min(digitsOnly.length, 5)]?.focus();
    } catch {
      Alert.alert('Gagal Menempel', 'Tidak dapat membaca isi clipboard.');
    }
  };

  const handleResend = () => {
    if (secondsLeft > 0) {
      return;
    }
    setSecondsLeft(54);
    Alert.alert(
      'Kode Dikirim Ulang',
      channel === 'email'
        ? 'Kode OTP 6-digit baru telah dikirim ke email kampus Anda.'
        : 'Kode OTP 6-digit baru telah dikirim ke WhatsApp Anda.',
    );
  };

  const handleSwitchMethod = () => {
    const nextChannel = channel === 'email' ? 'whatsapp' : 'email';
    setChannel(nextChannel);
    setSecondsLeft(54);
    setOtpDigits(['', '', '', '', '', '']);
    Alert.alert(
      'Metode Diubah',
      nextChannel === 'whatsapp'
        ? 'Kode OTP dialihkan ke WhatsApp terdaftar Anda.'
        : 'Kode OTP dialihkan ke Email Kampus Polinela Anda.',
    );
  };

  const handleVerify = () => {
    const code = otpDigits.join('');
    if (code.length < 6) {
      Alert.alert(
        'OTP Belum Lengkap',
        'Silakan masukkan lengkap 6 digit kode OTP.',
      );
      return;
    }

    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      navigation.navigate('ResetPasswordMahasiswa', {
        otp: code,
        method: channel,
      });
    }, 250);
  };

  const handleHelp = () => {
    Alert.alert(
      'Bantuan Pemulihan Akun',
      'Jika email kampus tidak aktif atau OTP belum masuk, hubungi layanan TI / Helpdesk Polinela.',
    );
  };

  const isEmailMode = channel === 'email';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.75}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Image
              source={ASSETS.iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {isEmailMode ? 'Lupa Kata Sandi' : 'Verifikasi Otp'}
          </Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.container}>
          {/* Top Info Card */}
          <View style={styles.card}>
            <View style={styles.heroWrapper}>
              <View style={styles.heroCircle}>
                <Image
                  source={isEmailMode ? ASSETS.iconMail : ASSETS.iconChat}
                  style={[
                    styles.heroIcon,
                    !isEmailMode && { tintColor: COLORS.tealBadge },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.heroCheckBadge,
                  !isEmailMode && { backgroundColor: COLORS.tealBadge },
                ]}>
                <Image
                  source={ASSETS.iconCheck}
                  style={styles.heroCheckIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Text style={styles.title}>
              {isEmailMode
                ? 'Periksa Email Kampus Anda'
                : 'Periksa Whatsapp Anda'}
            </Text>

            <Text style={styles.subtitle}>
              {isEmailMode
                ? 'Kami telah mengirimkan 6 digit kode OTP pemulihan ke alamat email institusi Polinela Anda:'
                : 'Kami telah mengirimkan 6 digit kode OTP pemulihan ke nomor Whatsapp terdaftar Anda:'}
            </Text>

            <View style={styles.targetPill}>
              <Image
                source={isEmailMode ? ASSETS.iconMail : ASSETS.iconChat}
                style={[
                  styles.targetIcon,
                  !isEmailMode && { tintColor: COLORS.tealBadge },
                ]}
                resizeMode="contain"
              />
              <Text style={styles.targetText}>
                {isEmailMode ? maskEmail(rawEmail) : maskPhone(rawWhatsapp)}
              </Text>
            </View>

            <View style={styles.expiryPill}>
              <Image
                source={ASSETS.iconClock}
                style={styles.expiryIcon}
                resizeMode="contain"
              />
              <Text style={styles.expiryText}>Kode berlaku selama 5 menit</Text>
            </View>
          </View>

          {/* OTP Input Card */}
          <View style={[styles.card, styles.otpCard]}>
            <View style={styles.otpHeaderRow}>
              <Text style={styles.otpSectionLabel}>MASUKKAN 6 DIGIT OTP</Text>
              <TouchableOpacity
                style={styles.pasteButton}
                onPress={handlePasteOtp}
                activeOpacity={0.75}>
                <Image
                  source={ASSETS.iconClipboard}
                  style={styles.pasteIcon}
                  resizeMode="contain"
                />
                <Text style={styles.pasteText}>Tempel OTP</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.otpBoxesRow}>
              {otpDigits.slice(0, 3).map((digit, index) => (
                <TextInput
                  key={`otp-${index}`}
                  ref={el => {
                    inputRefs.current[index] = el;
                  }}
                  style={[
                    styles.otpBox,
                    digit ? styles.otpBoxFilled : undefined,
                  ]}
                  value={digit}
                  onChangeText={val => handleOtpChange(val, index)}
                  onKeyPress={e => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={6}
                  selectTextOnFocus
                  editable={!verifying}
                />
              ))}

              <Text style={styles.otpDash}>-</Text>

              {otpDigits.slice(3, 6).map((digit, idx) => {
                const index = idx + 3;
                return (
                  <TextInput
                    key={`otp-${index}`}
                    ref={el => {
                      inputRefs.current[index] = el;
                    }}
                    style={[
                      styles.otpBox,
                      digit ? styles.otpBoxFilled : undefined,
                    ]}
                    value={digit}
                    onChangeText={val => handleOtpChange(val, index)}
                    onKeyPress={e => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={6}
                    selectTextOnFocus
                    editable={!verifying}
                  />
                );
              })}
            </View>

            {/* Resend Row */}
            <View style={styles.resendRow}>
              <Text style={styles.resendMuted}>Tidak menerima kode? </Text>
              <TouchableOpacity
                onPress={handleResend}
                disabled={secondsLeft > 0}
                activeOpacity={0.75}>
                <Text
                  style={[
                    styles.resendAction,
                    secondsLeft > 0 && styles.resendActionMuted,
                  ]}>
                  Kirim Ulang ({formattedTimer})
                </Text>
              </TouchableOpacity>
              <Image
                source={ASSETS.iconRefresh}
                style={styles.resendIcon}
                resizeMode="contain"
              />
            </View>

            {/* Switch Channel Link */}
            <TouchableOpacity
              style={styles.switchChannelRow}
              onPress={handleSwitchMethod}
              activeOpacity={0.75}>
              <Image
                source={isEmailMode ? ASSETS.iconChat : ASSETS.iconMail}
                style={styles.switchChannelIcon}
                resizeMode="contain"
              />
              <Text style={styles.switchChannelText}>
                {isEmailMode ? 'Kirim via Whatsapp' : 'Kirim via SMS'}
              </Text>
            </TouchableOpacity>

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                verifying && styles.submitButtonDisabled,
              ]}
              onPress={handleVerify}
              disabled={verifying}
              activeOpacity={0.85}>
              <Text style={styles.submitButtonText}>
                {verifying ? 'Memverifikasi...' : 'Verifikasi & Buat Sandi Baru'}
              </Text>
              {!verifying && (
                <Image
                  source={ASSETS.iconArrowRight}
                  style={styles.submitArrowIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>
          </View>

          {/* Back to Login Button */}
          <TouchableOpacity
            style={styles.backToLoginBtn}
            onPress={() => navigation.navigate('LoginMahasiswa')}
            activeOpacity={0.8}>
            <Image
              source={ASSETS.iconBack}
              style={styles.backToLoginIcon}
              resizeMode="contain"
            />
            <Text style={styles.backToLoginText}>Kembali ke Halaman Masuk</Text>
          </TouchableOpacity>

          {/* Help Card (Email Mode) */}
          {isEmailMode && (
            <View style={styles.helpCard}>
              <View style={styles.helpIconCircle}>
                <Image
                  source={ASSETS.iconHelp}
                  style={styles.helpIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.helpTextCol}>
                <Text style={styles.helpTitle}>Kendala Email Kampus?</Text>
                <Text style={styles.helpDesc} numberOfLines={2}>
                  Email tidak aktif atau tidak menerima OTP? Hubungi...
                </Text>
              </View>
              <TouchableOpacity
                style={styles.helpButton}
                onPress={handleHelp}
                activeOpacity={0.85}>
                <Text style={styles.helpButtonText}>Bantuan</Text>
                <Image
                  source={ASSETS.iconExternal}
                  style={styles.helpButtonIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          )}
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
  keyboard: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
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
  backButton: {
    width: 32,
    height: 34,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 8,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.navy,
  },
  headerTitle: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  otpCard: {
    marginTop: 14,
  },

  heroWrapper: {
    alignSelf: 'center',
    position: 'relative',
    marginBottom: 14,
  },
  heroCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.inputBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroIcon: {
    width: 32,
    height: 32,
    tintColor: COLORS.navyDeep,
  },
  heroCheckBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 2.5,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCheckIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },

  title: {
    color: COLORS.navy,
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 14,
  },

  targetPill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    marginBottom: 10,
  },
  targetIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.badgeText,
  },
  targetText: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },

  expiryPill: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    gap: 6,
  },
  expiryIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.badgeText,
  },
  expiryText: {
    color: COLORS.badgeText,
    fontSize: 11.5,
    fontWeight: '700',
  },

  otpHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  otpSectionLabel: {
    color: COLORS.badgeText,
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  pasteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  pasteIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.navy,
  },
  pasteText: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '800',
  },

  otpBoxesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  otpBox: {
    width: 45,
    height: 52,
    borderRadius: 11,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    textAlign: 'center',
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
    padding: 0,
  },
  otpBoxFilled: {
    borderColor: COLORS.navyDeep,
    backgroundColor: COLORS.white,
  },
  otpDash: {
    color: COLORS.textMuted,
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: 2,
  },

  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 10,
  },
  resendMuted: {
    color: COLORS.textSecondary,
    fontSize: 12.5,
  },
  resendAction: {
    color: COLORS.navy,
    fontSize: 12.5,
    fontWeight: '800',
  },
  resendActionMuted: {
    color: COLORS.badgeText,
  },
  resendIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.badgeText,
  },

  switchChannelRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 18,
  },
  switchChannelIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.badgeText,
  },
  switchChannelText: {
    color: COLORS.badgeText,
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },

  submitButton: {
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  submitButtonDisabled: {
    opacity: 0.65,
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
  submitArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  backToLoginBtn: {
    marginTop: 14,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.inputBg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  backToLoginIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navy,
  },
  backToLoginText: {
    color: COLORS.navy,
    fontSize: 13.5,
    fontWeight: '800',
  },

  helpCard: {
    marginTop: 14,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  helpIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.inputBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.badgeText,
  },
  helpTextCol: {
    flex: 1,
  },
  helpTitle: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 2,
  },
  helpDesc: {
    color: COLORS.textSecondary,
    fontSize: 11.5,
    lineHeight: 16,
  },
  helpButton: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  helpButtonText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  helpButtonIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },
});