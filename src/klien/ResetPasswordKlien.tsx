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
  Image,
  Alert,
} from 'react-native';
import {authApi} from '../services/auth.api';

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
  blue: '#2B6B8E',
  red: '#E53E3E',
  green: '#38A169',
  greyPlaceholder: '#858F98',
};

export default function ResetPasswordKlien({navigation, route}: any) {
  const email = route?.params?.email || '';
  const otp = route?.params?.otp || '';
  const [password, setPassword] = useState('');
  const [konfirmasiPassword, setKonfirmasiPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showKonfirmasi, setShowKonfirmasi] = useState(false);

  // POPUP SUCCESS
  const [showSuccess, setShowSuccess] = useState(false);

  const hasMinLength = password.length >= 8;
  const hasUpperLower =
    /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumberOrSymbol =
    /[0-9!@#$%^&*(),.?":{}|<>_\-+=]/.test(password);

  const handleUpdate = async () => {
    if (!password || !konfirmasiPassword || loading) return;

    if (
      !hasMinLength ||
      !hasUpperLower ||
      !hasNumberOrSymbol
    ) {
      return;
    }

    if (password !== konfirmasiPassword) {
      Alert.alert('Kata Sandi Tidak Cocok', 'Pastikan konfirmasi kata sandi sama.');
      return;
    }

    if (!email || !otp) {
      Alert.alert('Sesi Tidak Valid', 'Silakan ulangi proses lupa kata sandi.');
      return;
    }

    try {
      setLoading(true);
      await authApi.resetPassword(email, otp, password);
      setShowSuccess(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Reset Kata Sandi',
        err?.message || 'Tidak dapat memperbarui kata sandi.',
      );
    } finally {
      setLoading(false);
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
              Reset Kata Sandi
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

            {/* ================= BADGE ================= */}
            <View style={styles.badge}>
              <View style={styles.badgeDots}>
                <View style={styles.badgeDot} />
                <View style={styles.badgeDotSmall} />
              </View>

              <Text style={styles.badgeText}>
                PEMBARUAN KATA SANDI • POLAR KLIEN
              </Text>
            </View>

            {/* ================= RESET PASSWORD ICON ================= */}
            <View style={styles.illustrationArea}>
              <Image
                source={iconResetPassword}
                style={styles.resetPasswordIcon}
                resizeMode="contain"
              />
            </View>

            {/* ================= TITLE ================= */}
            <Text style={styles.mainTitle}>
              Buat Kata Sandi Baru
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
                  source={iconPassword}
                  style={styles.inputIconImage}
                  resizeMode="contain"
                />

                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Minimal 8 karakter unik"
                  placeholderTextColor={COLORS.greyPlaceholder}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  style={styles.textInput}
                />

                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() =>
                    setShowPassword(!showPassword)
                  }>

                  <Image
                    source={iconEye}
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
                          : hasMinLength &&
                              hasUpperLower &&
                              hasNumberOrSymbol
                          ? '100%'
                          : '50%',
                      backgroundColor:
                        password.length === 0
                          ? 'transparent'
                          : hasMinLength &&
                              hasUpperLower &&
                              hasNumberOrSymbol
                          ? COLORS.green
                          : COLORS.red,
                    },
                  ]}
                />
              </View>

              {/* REQUIREMENTS */}
              <View style={styles.requirements}>
                <Requirement
                  text="Minimal 8 karakter"
                  valid={hasMinLength}
                />

                <Requirement
                  text="Kombinasi huruf besar & kecil (A-Z)"
                  valid={hasUpperLower}
                />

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
                  source={iconRepeat}
                  style={styles.inputIconImage}
                  resizeMode="contain"
                />

                <TextInput
                  value={konfirmasiPassword}
                  onChangeText={setKonfirmasiPassword}
                  placeholder="Ulangi kata sandi baru"
                  placeholderTextColor={COLORS.greyPlaceholder}
                  secureTextEntry={!showKonfirmasi}
                  autoCapitalize="none"
                  style={styles.textInput}
                />

                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() =>
                    setShowKonfirmasi(!showKonfirmasi)
                  }>

                  <Image
                    source={iconEye}
                    style={styles.eyeIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>

              {/* INFO BOX */}
              <View style={styles.infoBox}>
                <Image
                  source={iconInfo}
                  style={styles.infoIcon}
                  resizeMode="contain"
                />

                <Text style={styles.infoText}>
                  Pastikan kata sandi baru berbeda dari kata
                  sandi sebelumnya untuk keamanan optimal
                  seluruh kontrak proyek POLAR Anda.
                </Text>
              </View>

              {/* PRIMARY BUTTON */}
              <TouchableOpacity
                style={[
                  styles.primaryButton,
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

            <Image
              source={iconSuccess}
              style={styles.successIcon}
              resizeMode="contain"
            />

            <Text style={styles.modalTitle}>
              Kata Sandi Berhasil Diperbarui
            </Text>

            <Text style={styles.modalDescription}>
              Kata sandi akun Klien Anda telah aktif. Silakan
              masuk kembali menggunakan kredensial baru Anda
              untuk melanjutkan pengelolaan proyek & escrow.
            </Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowSuccess(false);
                navigation.navigate('LoginKlien');
              }}>

              <Text style={styles.modalButtonText}>
                Masuk ke Akun Klien
              </Text>

              <Image
                source={iconArrowRight}
                style={styles.arrowIconSmall}
                resizeMode="contain"
              />
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function Requirement({
  text,
  valid,
}: {
  text: string;
  valid: boolean;
}) {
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
    paddingBottom: 40,
  },

  /* ================= HEADER ================= */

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

  /* ================= CONTENT ================= */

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
    opacity: 0.6,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#2D6B8E',
    letterSpacing: 0.5,
  },

  /* ================= ILLUSTRATION ================= */

  illustrationArea: {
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
  },

  /* ================= TITLE ================= */

  mainTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 5,
  },

  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 10,
    lineHeight: 20,
    marginBottom: 20,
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

    shadowColor: '#123F5A',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.06,
    shadowRadius: 14,

    elevation: 3,
  },

  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  fieldLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },

  checkingText: {
    fontSize: 11,
    fontWeight: '600',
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

  inputIconImage: {
    width: 20,
    height: 20,
    marginRight: 12,
  },

  textInput: {
    flex: 1,
    fontSize: 14,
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
    opacity: 0.75,
  },

  /* ================= STRENGTH ================= */

  strengthContainer: {
    height: 5,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    marginBottom: 15,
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
    marginBottom: 8,
  },

  reqDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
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
    fontSize: 9,
    fontWeight: '900',
  },

  reqText: {
    fontSize: 12,
    color: '#718096',
    fontWeight: '500',
  },

  reqTextValid: {
    color: COLORS.navy,
    fontWeight: '600',
  },

  /* ================= CONFIRM ================= */

  confirmLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 10,
  },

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

  infoIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
    marginTop: 1,
  },

  infoText: {
    flex: 1,
    fontSize: 11,
    color: '#718096',
    lineHeight: 16,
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

  primaryButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },

  arrowIcon: {
    marginLeft: 12,
    width: 20,
    height: 20,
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
    padding: 30,
    alignItems: 'center',
  },

  successIcon: {
    width: 70,
    height: 70,
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 15,
  },

  modalDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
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
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },

  arrowIconSmall: {
    marginLeft: 10,
    width: 18,
    height: 18,
  },
});