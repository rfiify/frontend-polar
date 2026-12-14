import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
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

const COLORS = {
  background: '#F3F7FB',
  white: '#FFFFFF',
  navy: '#0D3450',
  text: '#062D47',
  textSecondary: '#64748B',
  border: '#E6EDF5',
  blueSoft: '#EBF4FA',
  accentBlue: '#286184',
};

type Props = {
  navigation: any;
};

export default function RegisterMahasiswaScreen({ navigation }: Props) {
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const handleRegister = async () => {
    if (!nama.trim() || !nim.trim() || !email.trim() || !password) {
      Alert.alert('Data belum lengkap', 'Silakan lengkapi semua data.');
      return;
    }

    if (!agree) {
      Alert.alert(
        'Persetujuan diperlukan',
        'Silakan menyetujui Ketentuan Layanan & Kebijakan Privasi.',
      );
      return;
    }

    try {
      setLoading(true);

      const result = await authService.register({
        email: email.trim(),
        password,
        role: 'student',
        name: nama.trim(),
        student_number: nim.trim(),
      });

      navigation.setParams?.({ email: email.trim() });
      setSuccessModal(true);
    } catch (error: any) {
      Alert.alert('Registrasi gagal', error?.message || 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  };

  const handleMasukSekarang = () => {
    setSuccessModal(false);
    navigation.navigate('VerifikasiOTPMahasiswa', { email: email.trim() });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* HEADER */}
        <View style={styles.header}>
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

          <Text style={styles.headerTitle}>Daftar Akun</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.title}>Daftar Mahasiswa</Text>
            <Text style={styles.subtitle}>
              Buat akun POLAR untuk akses magang dan proyek{'\n'}kampus Polinela.
            </Text>

            <View style={styles.divider} />

            {/* NAMA LENGKAP */}
            <Text style={styles.label}>Nama Lengkap</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/Mahasiswa/user.png')}
                style={styles.inputAssetIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                placeholder="Nama sesuai KTM"
                placeholderTextColor="#8A9BAA"
                value={nama}
                onChangeText={setNama}
              />
            </View>

            {/* NPM */}
            <Text style={styles.label}>Nomor Pokok Mahasiswa (NPM)</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/Mahasiswa/id-card.png')}
                style={styles.inputAssetIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                placeholder="Contoh: 21753045"
                placeholderTextColor="#8A9BAA"
                value={nim}
                onChangeText={setNim}
                keyboardType="numeric"
              />
            </View>

            {/* EMAIL */}
            <Text style={styles.label}>Email Kampus Polinela</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/Mahasiswa/mail.png')}
                style={styles.inputAssetIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                placeholder="nama@student.polinela.ac.id"
                placeholderTextColor="#8A9BAA"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* KATA SANDI */}
            <Text style={styles.label}>Kata Sandi</Text>
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/Mahasiswa/lock.png')}
                style={styles.inputAssetIcon}
                resizeMode="contain"
              />
              <TextInput
                style={styles.input}
                placeholder="Minimal 8 karakter"
                placeholderTextColor="#8A9BAA"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeBtn}>
                <Image
                  source={
                    showPassword
                      ? require('../assets/Mahasiswa/eye-open.png')
                      : require('../assets/Mahasiswa/eye-close.png')
                  }
                  style={styles.eyeAssetIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* CHECKBOX */}
            <TouchableOpacity
              style={styles.checkboxRow}
              activeOpacity={0.7}
              onPress={() => setAgree(!agree)}>
              <View style={[styles.checkbox, agree && styles.checkboxChecked]}>
                {agree && (
                  <Image
                    source={require('../assets/Mahasiswa/checkbox.png')}
                    style={styles.checkboxAssetIcon}
                    resizeMode="contain"
                  />
                )}
              </View>
              <Text style={styles.checkboxText}>
                Saya menyetujui{' '}
                <Text style={styles.boldText}>Ketentuan Layanan</Text> &{' '}
                <Text style={styles.boldText}>Kebijakan Privasi</Text> POLAR
              </Text>
            </TouchableOpacity>

            {/* SUBMIT BUTTON */}
            <TouchableOpacity
              style={[styles.submitButton, loading && { opacity: 0.7 }]}
              activeOpacity={0.8}
              onPress={handleRegister}
              disabled={loading}>
              <View style={styles.buttonInner}>
                <Text style={styles.submitButtonText}>
                  {loading ? 'Memproses...' : 'Daftar Sekarang'}
                </Text>
                {!loading && (
                  <Image
                    source={require('../assets/Mahasiswa/arrow-right.png')}
                    style={styles.buttonArrowAsset}
                    resizeMode="contain"
                  />
                )}
              </View>
            </TouchableOpacity>
          </View>

          {/* FOOTER */}
          <View style={styles.footer}>
            <Image
              source={require('../assets/Mahasiswa/lock.png')}
              style={styles.footerAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.footerText}>
              Data terenkripsi & terhubung aman SSO Polinela
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* SUCCESS MODAL */}
      <Modal
        visible={successModal}
        transparent
        animationType="fade"
        onRequestClose={() => setSuccessModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIconOuter}>
              <View style={styles.successIconCircle}>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.successCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Text style={styles.successTitle}>Akun anda berhasil dibuat</Text>

            <Text style={styles.successDescription}>
              Akun mahasiswa POLAR Anda telah aktif. Silakan masuk untuk mulai
              mengeksplorasi lowongan dan proyek kampus.
            </Text>

            <TouchableOpacity
              style={styles.loginNowButton}
              activeOpacity={0.8}
              onPress={handleMasukSekarang}>
              <View style={styles.loginNowContent}>
                <Text style={styles.loginNowText}>Masuk Sekarang</Text>
                <Image
                  source={require('../assets/Mahasiswa/arrow-right.png')}
                  style={styles.loginNowArrowAsset}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  header: {
    height:
      Platform.OS === 'android' ? 58 + (StatusBar.currentHeight || 0) : 92,
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  backButton: {
    width: 32,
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
    fontSize: 21,
    fontWeight: '700',
    color: '#0B2239',
    marginLeft: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: '#EDF2F7',
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 26,
    color: '#062D47',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    lineHeight: 21,
    color: '#64748B',
    marginBottom: 22,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 22,
  },
  label: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0B2239',
    marginBottom: 8,
  },
  inputWrapper: {
    height: 50,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E6EDF5',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  inputAssetIcon: {
    width: 18,
    height: 18,
    marginRight: 11,
    tintColor: '#94A3B8',
  },
  input: {
    fontFamily: 'Inter-Regular',
    flex: 1,
    color: '#062D47',
    fontSize: 14,
  },
  eyeBtn: {
    padding: 5,
  },
  eyeAssetIcon: {
    width: 20,
    height: 20,
    tintColor: '#94A3B8',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
    marginBottom: 24,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#DCE5EF',
    borderRadius: 5,
    marginRight: 10,
    marginTop: 2,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    borderColor: COLORS.navy,
  },
  checkboxAssetIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.navy,
  },
  checkboxText: {
    fontFamily: 'Inter-Regular',
    flex: 1,
    fontSize: 13,
    color: '#64748B',
    lineHeight: 19,
  },
  boldText: {
    fontFamily: 'Inter-Bold',
    color: '#0B2239',
  },
  submitButton: {
    height: 52,
    backgroundColor: COLORS.navy,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  submitButtonText: {
    fontFamily: 'Inter-Bold',
    color: COLORS.white,
    fontSize: 15,
  },
  buttonArrowAsset: {
    width: 18,
    height: 18,
    marginLeft: 8,
    tintColor: COLORS.white,
  },
  footer: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  footerAssetIcon: {
    width: 14,
    height: 14,
    marginRight: 8,
    tintColor: '#94A3B8',
  },
  footerText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#94A3B8',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(5, 32, 48, 0.7)',
  },
  successCard: {
    width: '85%',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  successIconOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#EBF4FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  successIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.navy,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successCheckAsset: {
    width: 24,
    height: 24,
    tintColor: COLORS.white,
  },
  successTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 12,
  },
  successDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  loginNowButton: {
    width: '100%',
    height: 56,
    backgroundColor: COLORS.navy,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginNowContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginNowText: {
    fontFamily: 'Inter-Bold',
    color: COLORS.white,
    fontSize: 16,
  },
  loginNowArrowAsset: {
    width: 18,
    height: 18,
    marginLeft: 10,
    tintColor: COLORS.white,
  },
});