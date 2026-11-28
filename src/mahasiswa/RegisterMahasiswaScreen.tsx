import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
  StatusBar,
  SafeAreaView,
  Image,
} from 'react-native';

const COLORS = {
  background: '#F8FAFC',
  white: '#FFFFFF',
  navy: '#062D47',
  text: '#062D47',
  textSecondary: '#596771',
  border: '#F0F4F8',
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

      const response = await fetch('http://10.0.2.2:5000/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
          role: 'student',
          name: nama.trim(),
          student_number: nim.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        Alert.alert('Registrasi gagal', result.message || 'Terjadi kesalahan.');
        return;
      }

      setSuccessModal(true);
    } catch (error) {
      Alert.alert(
        'Tidak dapat terhubung',
        'Periksa koneksi internet atau server.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleMasukSekarang = () => {
    setSuccessModal(false);
    navigation.navigate('LoginMahasiswa');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Daftar Akun</Text>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <Text style={styles.title}>Daftar Mahasiswa</Text>
            <Text style={styles.subtitle}>
              Buat akun POLAR untuk akses magang dan proyek kampus Polinela.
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

            {/* NIM */}
            <Text style={styles.label}>Nomor Induk Mahasiswa (NIM)</Text>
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
                placeholder="nama@polinela.ac.id"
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
  },
  header: {
    height:
      Platform.OS === 'android' ? 64 + (StatusBar.currentHeight || 0) : 100,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F8',
  },
  backButton: {
    width: 32,
    height: 40,
    justifyContent: 'center',
  },
  backText: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    color: '#062D47',
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#062D47',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    color: '#062D47',
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    lineHeight: 22,
    color: '#596771',
    marginBottom: 32,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginBottom: 32,
  },
  label: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#062D47',
    marginBottom: 8,
  },
  inputWrapper: {
    height: 56,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  inputAssetIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
    tintColor: '#8A9BAA',
  },
  input: {
    fontFamily: 'Inter-Regular',
    flex: 1,
    color: '#062D47',
    fontSize: 15,
  },
  eyeBtn: {
    padding: 5,
  },
  eyeAssetIcon: {
    width: 22,
    height: 22,
    tintColor: '#8A9BAA',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    marginBottom: 32,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    borderColor: COLORS.navy,
  },
  checkboxAssetIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.navy,
  },
  checkboxText: {
    fontFamily: 'Inter-Regular',
    flex: 1,
    fontSize: 14,
    color: '#596771',
    lineHeight: 20,
  },
  boldText: {
    fontFamily: 'Inter-Bold',
    color: '#062D47',
  },
  submitButton: {
    height: 56,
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
    fontSize: 16,
  },
  buttonArrowAsset: {
    width: 20,
    height: 20,
    marginLeft: 10,
    tintColor: COLORS.white,
  },
  footer: {
    marginTop: 48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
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