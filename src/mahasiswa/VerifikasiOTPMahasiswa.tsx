import React, { useRef, useState } from 'react';
import {
  Alert,
  Image,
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
import { authService } from '../services/authService';

type Props = {
  navigation: any;
  route: any;
};

function maskStudentEmail(rawEmail: string): string {
  const trimmed = rawEmail.trim();
  if (!trimmed.includes('@')) return 'i******@student.polinela.ac.id';
  const [local, domain] = trimmed.split('@');
  if (!local) return `i******@${domain}`;
  const firstChar = local.charAt(0);
  return `${firstChar}******@${domain}`;
}

export default function VerifikasiOTPMahasiswa({
  navigation,
  route,
}: Props) {
  const email = route?.params?.email || '';
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    'Kode verifikasi 6 digit telah dikirim ke email Anda. Periksa Kotak Masuk atau folder Spam.',
  );
  const otpInputRef = useRef<any>(null);

  const handleVerify = async () => {
    if (otp.trim().length !== 6) {
      Alert.alert('Kode OTP tidak valid', 'Kode OTP harus terdiri dari 6 digit.');
      return;
    }

    try {
      setLoading(true);
      await authService.verifyOtp(email.trim(), otp.trim());
      Alert.alert(
        'Verifikasi berhasil',
        'Email Anda berhasil diverifikasi. Silakan masuk ke akun POLAR.',
        [
          {
            text: 'Masuk Sekarang',
            onPress: () => navigation.navigate('LoginMahasiswa', { email }),
          },
        ],
      );
    } catch (error: any) {
      Alert.alert(
        'Verifikasi gagal',
        error?.message || 'Tidak dapat terhubung ke backend.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setResending(true);
      await authService.resendOtp(email.trim());
      setStatusMessage(
        'Kode verifikasi 6 digit baru telah dikirim ke email Anda. Periksa Kotak Masuk atau folder Spam.',
      );
      Alert.alert(
        'OTP berhasil dikirim',
        'Kode OTP baru telah dikirim ke email Anda.',
      );
    } catch (error: any) {
      Alert.alert(
        'Gagal mengirim OTP',
        error?.message || 'Tidak dapat terhubung ke backend.',
      );
    } finally {
      setResending(false);
    }
  };

  const handleHelp = () => {
    Alert.alert(
      'Bantuan Verifikasi OTP',
      'Pastikan Anda menggunakan email kampus (@student.polinela.ac.id) yang aktif. Jika kode tidak masuk dalam beberapa menit, periksa folder Spam/Promosi atau hubungi tik@polinela.ac.id.',
    );
  };

  const digits = Array.from({ length: 6 }, (_, i) => otp[i] || '');
  const activeIndex = Math.min(otp.length, 5);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.backButton}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              onPress={() => navigation.goBack()}>
              <Image
                source={require('../assets/loginMahasiswa/iconArrowBack.png')}
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Verifikasi OTP</Text>
          </View>

          <TouchableOpacity activeOpacity={0.7} onPress={handleHelp}>
            <Text style={styles.helpText}>Bantuan</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            {/* CLOCK ICON BADGE */}
            <View style={styles.clockBadge}>
              <Image
                source={require('../assets/Mahasiswa/clock.png')}
                style={styles.clockIcon}
                resizeMode="contain"
              />
            </View>

            {/* PILL */}
            <View style={styles.pill}>
              <Text style={styles.pillText}>
                VERIFIKASI PENDAFTARAN MAHASISWA
              </Text>
            </View>

            {/* TITLE & DESCRIPTION */}
            <Text style={styles.title}>Verifikasi Email Kampus</Text>
            <Text style={styles.description}>
              Masukkan kode verifikasi 6 digit yang kami kirim ke email kampus
              Anda untuk menyelesaikan pendaftaran akun mahasiswa POLAR.
            </Text>

            {/* EMAIL BOX */}
            <View style={styles.emailBox}>
              <View style={styles.emailLeft}>
                <Image
                  source={require('../assets/Mahasiswa/mail.png')}
                  style={styles.mailIcon}
                  resizeMode="contain"
                />
                <Text style={styles.emailMasked} numberOfLines={1}>
                  {maskStudentEmail(email)}
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.goBack()}>
                <Text style={styles.changeEmailText}>Ubah</Text>
              </TouchableOpacity>
            </View>

            {/* INFO BOX */}
            <View style={styles.infoBox}>
              <Text style={styles.infoBoxText}>
                Kode aman dan berbatas waktu. Kode OTP berlaku selama 10 menit.
                Periksa folder Kotak Masuk, Spam, atau Promosi.
              </Text>
            </View>

            {/* SENT NOTICE BOX */}
            <View style={styles.sentBox}>
              <Text style={styles.sentBoxText}>{statusMessage}</Text>
            </View>

            {/* OTP INPUTS */}
            <Text style={styles.otpLabel}>
              Masukkan 6 Digit Kode Verifikasi
            </Text>

            <TouchableOpacity
              activeOpacity={1}
              style={styles.otpBoxesRow}
              onPress={() => otpInputRef.current?.focus()}>
              {digits.map((digit, index) => {
                const isFocused = index === activeIndex;
                return (
                  <View
                    key={index}
                    style={[
                      styles.otpCell,
                      isFocused && styles.otpCellFocused,
                    ]}>
                    <Text style={styles.otpCellText}>
                      {digit || (isFocused ? '|' : '')}
                    </Text>
                  </View>
                );
              })}
            </TouchableOpacity>

            <TextInput
              ref={otpInputRef}
              value={otp}
              onChangeText={text => setOtp(text.replace(/[^0-9]/g, '').slice(0, 6))}
              keyboardType="number-pad"
              maxLength={6}
              autoFocus
              style={styles.hiddenOtpInput}
              caretHidden
            />

            {/* RESEND */}
            <View style={styles.resendRow}>
              <Text style={styles.resendText}>
                Tidak menerima kode? Periksa Spam.{' '}
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleResendOTP}
                disabled={resending}>
                <Text style={styles.resendLink}>
                  {resending ? 'Mengirim...' : 'Kirim ulang kode'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* SUBMIT */}
            <TouchableOpacity
              style={[styles.verifyButton, loading && styles.buttonDisabled]}
              activeOpacity={0.8}
              onPress={handleVerify}
              disabled={loading}>
              <Text style={styles.verifyButtonText}>
                {loading ? 'Memverifikasi...' : 'Verifikasi Email & Selesaikan'}
              </Text>
              {!loading && (
                <Image
                  source={require('../assets/Mahasiswa/arrow-right.png')}
                  style={styles.buttonArrowIcon}
                  resizeMode="contain"
                />
              )}
            </TouchableOpacity>

            {/* BACK LINK */}
            <TouchableOpacity
              style={styles.backToFormRow}
              activeOpacity={0.7}
              onPress={() => navigation.goBack()}>
              <Image
                source={require('../assets/loginMahasiswa/iconArrowBack.png')}
                style={styles.backToFormIcon}
                resizeMode="contain"
              />
              <Text style={styles.backToFormText}>
                Kembali ke formulir pendaftaran
              </Text>
            </TouchableOpacity>
          </View>

          {/* FOOTER */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Mengalami kendala? Hubungi{' '}
              <Text style={styles.footerLink}>tik@polinela.ac.id</Text>
            </Text>
            <Text style={styles.footerCopyright}>
              © 2026 POLAR Politeknik Negeri Lampung
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height:
      Platform.OS === 'android' ? 58 + (StatusBar.currentHeight || 0) : 92,
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 30,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#0B2239',
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '700',
    color: '#0B2239',
    marginLeft: 10,
  },
  helpText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    fontWeight: '600',
    color: '#195A8A',
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: '#F3F7FB',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 22,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    alignItems: 'center',
  },
  clockBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EFF5FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  clockIcon: {
    width: 22,
    height: 22,
    tintColor: '#0D3450',
  },
  pill: {
    backgroundColor: '#DCEEFB',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 14,
  },
  pillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: '#195A8A',
    letterSpacing: 0.4,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    fontWeight: '700',
    color: '#062D47',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    lineHeight: 19,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 18,
    paddingHorizontal: 4,
  },
  emailBox: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F7FA',
    borderWidth: 1,
    borderColor: '#E4ECF4',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 12,
  },
  emailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  mailIcon: {
    width: 16,
    height: 16,
    tintColor: '#64748B',
    marginRight: 10,
  },
  emailMasked: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    fontWeight: '600',
    color: '#0B2239',
    flexShrink: 1,
  },
  changeEmailText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '700',
    color: '#195A8A',
  },
  infoBox: {
    width: '100%',
    backgroundColor: '#F4F7FA',
    borderWidth: 1,
    borderColor: '#E4ECF4',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  infoBoxText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    lineHeight: 18,
    color: '#475569',
  },
  sentBox: {
    width: '100%',
    backgroundColor: '#DFF7FA',
    borderWidth: 1,
    borderColor: '#BEEBF2',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 18,
  },
  sentBoxText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    lineHeight: 18,
    color: '#0E6375',
    textAlign: 'center',
  },
  otpLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '700',
    color: '#0B2239',
    marginBottom: 12,
    textAlign: 'center',
  },
  otpBoxesRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  otpCell: {
    width: 45,
    height: 50,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#DCE5EF',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpCellFocused: {
    borderColor: '#0D3450',
    borderWidth: 2,
  },
  otpCellText: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    fontWeight: '700',
    color: '#0B2239',
  },
  hiddenOtpInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  resendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  resendText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  resendLink: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#195A8A',
  },
  verifyButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#0D3450',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  verifyButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  buttonArrowIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
    marginLeft: 10,
  },
  backToFormRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  backToFormIcon: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
    marginRight: 6,
  },
  backToFormText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#475569',
  },
  footer: {
    marginTop: 18,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  footerLink: {
    fontFamily: 'Inter-Medium',
    color: '#195A8A',
  },
  footerCopyright: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#94A3B8',
  },
});
