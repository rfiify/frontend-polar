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

type Props = {
  navigation: any;
};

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
              onPress={handleBackToLogin}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Image
                source={ASSETS.iconBack}
                style={styles.backIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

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
        </View>

        {/* ================= CONTENT ================= */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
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

            {/* ================= DESCRIPTION ================= */}
            <Text style={styles.description}>
              Masukkan email terdaftar akun Klien Anda. Kami akan mengirimkan
              instruksi dan tautan verifikasi untuk membuat kata sandi baru.
            </Text>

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
              </Text>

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
    fontWeight: '800',
    color: COLORS.blueIcon,
    letterSpacing: 0.5,
  },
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
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  shieldBadgeIcon: {
    width: 14,
    height: 14,
  },
  mainTitle: {
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  formCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#EDF1F5',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },
  accountType: {
    fontSize: 12,
    color: COLORS.greyLabel,
    fontWeight: '700',
  },
  inputWrapper: {
    height: 52,
    backgroundColor: COLORS.input,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  inputIcon: {
    width: 20,
    height: 20,
    marginRight: 11,
  },
  input: {
    flex: 1,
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
    alignItems: 'center',
    marginTop: 20,
  },
  sendButtonDisabled: {
    opacity: 0.7,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  },
  backLoginLink: {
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
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  securityIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
  },
  securityText: {
    fontSize: 11,
    color: COLORS.text,
    lineHeight: 16,
    textAlign: 'left',
  },
});