import React, { useRef, useState } from 'react';
import {
  Alert,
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
import { authApi } from '../services/auth.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  logoPolar: require('../assets/loginPerusahaan/logoPolar.png'),
  iconBack: require('../assets/loginPerusahaan/iconArrowBack.png'),
  iconMail: require('../assets/loginPerusahaan/iconMail.png'),
  iconArrowRight: require('../assets/loginPerusahaan/iconArrowRight.png'),
  iconShieldCheck: require('../assets/loginPerusahaan/iconShieldCheck.png'),
};

const COLORS = {
  background: '#F4F7FA',
  white: '#FFFFFF',
  navy: '#082A42',
  navyDeep: '#062D47',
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
  route: any;
};

const VerifikasiOTPRegistrasiPerusahaan = ({
  navigation,
  route,
}: Props) => {
  const email = route?.params?.email || 'hrd@perusahaan.co.id';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  const handleChange = (value: string, index: number) => {
    const cleanValue = value.replace(/[^0-9]/g, '');

    const newOtp = [...otp];
    newOtp[index] = cleanValue.slice(-1);

    setOtp(newOtp);

    if (cleanValue && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (event: any, index: number) => {
    if (
      event.nativeEvent.key === 'Backspace' &&
      otp[index] === '' &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifikasi = async () => {
    const kode = otp.join('');

    if (kode.length !== 6) {
      Alert.alert(
        'Kode OTP Belum Lengkap',
        'Silakan masukkan 6 digit kode OTP.',
      );
      return;
    }

    if (loading) {
      return;
    }

    try {
      setLoading(true);
      await authApi.verifyOtp(email, kode);
      Alert.alert(
        'Verifikasi Berhasil',
        'Akun perusahaan berhasil diverifikasi. Silakan login terlebih dahulu sebelum melengkapi profil.',
        [
          {
            text: 'Login Sekarang',
            onPress: () => navigation.navigate('LoginPerusahaan', { email }),
          },
        ],
      );
    } catch (err: any) {
      Alert.alert(
        'Verifikasi Gagal',
        err?.message || 'Kode OTP tidak valid atau sudah kedaluwarsa.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKirimUlang = async () => {
    if (resending) {
      return;
    }

    try {
      setResending(true);
      await authApi.resendOtp(email);
      Alert.alert(
        'Kode OTP Dikirim',
        `Kode OTP baru telah dikirim ke ${email}.`,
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
      <StatusBar barStyle="dark-content" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Image
            source={ASSETS.iconBack}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={styles.logoRow}>
          <Image
            source={ASSETS.logoPolar}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>POLAR</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            {/* Hero Mail Icon */}
            <View style={styles.emailIconContainer}>
              <Image
                source={ASSETS.iconMail}
                style={styles.heroMailIcon}
                resizeMode="contain"
              />
            </View>

            {/* Title & Description */}
            <Text style={styles.title}>Verifikasi Email Perusahaan</Text>
            <Text style={styles.description}>
              Masukkan 6 digit kode OTP yang kami kirimkan ke:
            </Text>

            {/* Email & Timer Pill */}
            <View style={styles.emailPill}>
              <Image
                source={ASSETS.iconMail}
                style={styles.pillMailIcon}
                resizeMode="contain"
              />
              <Text
                style={styles.emailText}
                numberOfLines={1}
                ellipsizeMode="middle">
                {email}
              </Text>
              <View style={styles.emailDivider} />
              <Text style={styles.timer}>04:45</Text>
            </View>

            {/* OTP Inputs */}
            <View style={styles.otpContainer}>
              {otp.map((value, index) => (
                <TextInput
                  key={index}
                  ref={ref => {
                    inputRefs.current[index] = ref;
                  }}
                  style={[
                    styles.otpInput,
                    value !== '' && styles.otpInputFilled,
                  ]}
                  value={value}
                  onChangeText={text => handleChange(text, index)}
                  onKeyPress={event => handleKeyPress(event, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  selectTextOnFocus
                />
              ))}
            </View>

            {/* Verify Button */}
            <TouchableOpacity
              style={styles.verifyButton}
              onPress={handleVerifikasi}
              activeOpacity={0.82}>
              <Text style={styles.verifyButtonText}>
                Verifikasi &amp; Lanjutkan
              </Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.verifyArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            {/* Resend */}
            <View style={styles.resendRow}>
              <Text style={styles.resendText}>Belum menerima kode? </Text>
              <TouchableOpacity
                onPress={handleKirimUlang}
                activeOpacity={0.75}>
                <Text style={styles.resendLink}>Kirim Ulang</Text>
              </TouchableOpacity>
              <Text style={styles.resendTimer}> (45s)</Text>
            </View>

            {/* Back to Registration */}
            <TouchableOpacity
              style={styles.backRegistration}
              onPress={() => navigation.goBack()}
              activeOpacity={0.75}>
              <Image
                source={ASSETS.iconBack}
                style={styles.backRegIcon}
                resizeMode="contain"
              />
              <Text style={styles.backRegistrationText}>
                Kembali ke pendaftaran
              </Text>
            </TouchableOpacity>

            {/* Help */}
            <View style={styles.helpSection}>
              <Text style={styles.helpText}>Butuh bantuan verifikasi? </Text>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    'Bantuan',
                    'Silakan hubungi Customer Service POLAR.',
                  )
                }
                activeOpacity={0.75}>
                <Text style={styles.csText}>Hubungi CS</Text>
              </TouchableOpacity>
            </View>

            {/* Security Footer */}
            <View style={styles.securityRow}>
              <Image
                source={ASSETS.iconShieldCheck}
                style={styles.securityIcon}
                resizeMode="contain"
              />
              <Text style={styles.securityText}>
                Enkripsi SSL 256-Bit • Mitra Industri Polinela
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboard: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingBottom: 40,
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
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoImage: {
    width: 38,
    height: 38,
    borderRadius: 10,
  },
  logoText: {
    color: COLORS.navy,
    fontSize: 20.5,
    fontWeight: '900',
    letterSpacing: 0.3,
  },

  content: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 28,
  },

  emailIconContainer: {
    width: 74,
    height: 74,
    borderRadius: 20,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  heroMailIcon: {
    width: 32,
    height: 32,
    tintColor: COLORS.navyDeep,
  },

  title: {
    fontSize: 26,
    lineHeight: 33,
    fontWeight: '900',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 10,
  },

  emailPill: {
    height: 40,
    maxWidth: '94%',
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  pillMailIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.badgeText,
    marginRight: 7,
  },
  emailText: {
    flexShrink: 1,
    fontSize: 13,
    color: COLORS.navy,
    fontWeight: '700',
  },
  emailDivider: {
    width: 1,
    height: 16,
    backgroundColor: COLORS.inputBorder,
    marginHorizontal: 10,
  },
  timer: {
    fontSize: 13,
    color: COLORS.badgeText,
    fontWeight: '800',
  },

  otpContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 26,
  },
  otpInput: {
    width: 48,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
    padding: 0,
  },
  otpInputFilled: {
    backgroundColor: COLORS.inputBg,
    borderColor: COLORS.navyDeep,
  },

  verifyButton: {
    width: '100%',
    height: 52,
    backgroundColor: COLORS.navyDeep,
    borderRadius: 12,
    marginTop: 26,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  verifyButtonText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  verifyArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },

  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  resendText: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  resendLink: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.badgeText,
    fontWeight: '800',
  },
  resendTimer: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.badgeText,
    fontWeight: '700',
  },

  backRegistration: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    height: 28,
    gap: 6,
  },
  backRegIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.textSecondary,
  },
  backRegistrationText: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.textSecondary,
    fontWeight: '700',
  },

  helpSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  helpText: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  csText: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.badgeText,
    fontWeight: '800',
  },

  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    gap: 6,
  },
  securityIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.textMuted,
  },
  securityText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
});

export default VerifikasiOTPRegistrasiPerusahaan;