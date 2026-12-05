import React, {useState} from 'react';
import {
  Alert,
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
  Modal,
  Image,
} from 'react-native';

import {
  pick,
  types,
  isErrorWithCode,
  errorCodes,
} from '@react-native-documents/picker';

import RegistrasiPerusahaanHeader from './RegistrasiPerusahaanHeader';

// ============================================================
// ASSETS
// ============================================================

const iconChevronDown = require('../assets/perusahaan/lengkapiProfil/iconChevronDown.png');
const iconLock = require('../assets/perusahaan/lengkapiProfil/iconLock.png');
const iconUpload = require('../assets/perusahaan/lengkapiProfil/iconUpload.png');
const iconDocument = require('../assets/perusahaan/lengkapiProfil/iconDocument.png');
const iconShield = require('../assets/perusahaan/lengkapiProfil/iconShield.png');
const iconInfo = require('../assets/perusahaan/lengkapiProfil/iconInfo.png');
const iconSend = require('../assets/perusahaan/lengkapiProfil/iconSend.png');
const iconHourglass = require('../assets/perusahaan/lengkapiProfil/iconHourglass.png');

// ============================================================
// COMPONENT
// ============================================================

const LengkapiProfilPerusahaan = ({navigation, route}: any) => {
  // ==========================================================
  // STATE
  // ==========================================================

  const emailTerdaftar =
    route?.params?.email || 'kontak@perusahaan.com';

  const [namaPerusahaan, setNamaPerusahaan] = useState('');
  const [jenisPerusahaan, setJenisPerusahaan] = useState('');
  const [bidangUsaha, setBidangUsaha] = useState('');
  const [alamat, setAlamat] = useState('');
  const [telepon, setTelepon] = useState('');
  const [website, setWebsite] = useState('');

  const [dokumenUtama, setDokumenUtama] =
    useState<any>(null);

  const [dokumenPendukung, setDokumenPendukung] =
    useState<any>(null);

  const [showVerificationModal, setShowVerificationModal] =
    useState(false);

  const [showJenisModal, setShowJenisModal] =
    useState(false);

  // ==========================================================
  // DROPDOWN JENIS PERUSAHAAN
  // ==========================================================

  const handlePilihJenis = () => {
    setShowJenisModal(true);
  };

  const pilihJenisPerusahaan = (jenis: string) => {
    setJenisPerusahaan(jenis);
    setShowJenisModal(false);
  };

  // ==========================================================
  // VALIDASI FILE
  // ==========================================================

  const isFileAllowed = (file: any) => {
    const name = file?.name || '';
    const type = file?.type || '';
    const nativeType = file?.nativeType || '';

    const extensionAllowed =
      /\.(pdf|jpg|jpeg|png)$/i.test(name);

    const mimeAllowed =
      type === 'application/pdf' ||
      type === 'image/jpeg' ||
      type === 'image/png' ||
      type?.startsWith('image/') ||
      nativeType === 'application/pdf' ||
      nativeType?.startsWith('image/');

    return extensionAllowed || mimeAllowed;
  };

  // ==========================================================
  // ERROR DOCUMENT PICKER
  // ==========================================================

  const handlePickerError = (error: unknown) => {
    if (isErrorWithCode(error)) {
      if (
        error.code ===
        errorCodes.OPERATION_CANCELED
      ) {
        return;
      }

      if (
        error.code ===
        errorCodes.IN_PROGRESS
      ) {
        Alert.alert(
          'Picker Sedang Dibuka',
          'Tunggu sampai pemilih dokumen selesai.',
        );
        return;
      }

      if (
        error.code ===
        errorCodes.UNABLE_TO_OPEN_FILE_TYPE
      ) {
        Alert.alert(
          'Tidak Bisa Membuka Dokumen',
          'Pemilih dokumen tidak dapat dibuka pada perangkat ini.',
        );
        return;
      }

      console.log(
        'Document picker error:',
        error,
      );

      Alert.alert(
        'Gagal Memilih File',
        'Terjadi kesalahan saat membuka pemilih dokumen.',
      );

      return;
    }

    console.log(
      'Unknown document picker error:',
      error,
    );

    Alert.alert(
      'Gagal Memilih File',
      'Terjadi kesalahan saat memilih dokumen.',
    );
  };

  // ==========================================================
  // PILIH DOKUMEN UTAMA
  // ==========================================================

  const handleUploadUtama = async () => {
    try {
      console.log(
        'Membuka document picker untuk dokumen utama...',
      );

      const results = await pick({
        type: [types.pdf, types.images],
        allowMultiSelection: false,
        mode: 'import',
      });

      const file = Array.isArray(results)
        ? results[0]
        : results;

      console.log(
        'Hasil dokumen utama:',
        file,
      );

      if (!file) {
        return;
      }

      // ------------------------------------------------------
      // VALIDASI FORMAT
      // ------------------------------------------------------

      if (!isFileAllowed(file)) {
        Alert.alert(
          'Format Tidak Didukung',
          'Silakan pilih file PDF, JPG, JPEG, atau PNG.',
        );
        return;
      }

      // ------------------------------------------------------
      // VALIDASI UKURAN
      // ------------------------------------------------------

      if (
        file.size &&
        file.size > 5 * 1024 * 1024
      ) {
        Alert.alert(
          'Ukuran File Terlalu Besar',
          'Ukuran file maksimal 5 MB.',
        );
        return;
      }

      // ------------------------------------------------------
      // SIMPAN FILE KE STATE
      // ------------------------------------------------------

      setDokumenUtama(file);

      Alert.alert(
        'Dokumen Dipilih',
        `${file.name || 'Dokumen'} berhasil dipilih.`,
      );
    } catch (error) {
      handlePickerError(error);
    }
  };

  // ==========================================================
  // PILIH DOKUMEN PENDUKUNG
  // ==========================================================

  const handleUploadPendukung = async () => {
    try {
      console.log(
        'Membuka document picker untuk dokumen pendukung...',
      );

      const results = await pick({
        type: [types.pdf, types.images],
        allowMultiSelection: false,
        mode: 'import',
      });

      const file = Array.isArray(results)
        ? results[0]
        : results;

      console.log(
        'Hasil dokumen pendukung:',
        file,
      );

      if (!file) {
        return;
      }

      // ------------------------------------------------------
      // VALIDASI FORMAT
      // ------------------------------------------------------

      if (!isFileAllowed(file)) {
        Alert.alert(
          'Format Tidak Didukung',
          'Silakan pilih file PDF, JPG, JPEG, atau PNG.',
        );
        return;
      }

      // ------------------------------------------------------
      // VALIDASI UKURAN
      // ------------------------------------------------------

      if (
        file.size &&
        file.size > 5 * 1024 * 1024
      ) {
        Alert.alert(
          'Ukuran File Terlalu Besar',
          'Ukuran file maksimal 5 MB.',
        );
        return;
      }

      // ------------------------------------------------------
      // SIMPAN FILE KE STATE
      // ------------------------------------------------------

      setDokumenPendukung(file);

      Alert.alert(
        'Dokumen Dipilih',
        `${file.name || 'Dokumen'} berhasil dipilih.`,
      );
    } catch (error) {
      handlePickerError(error);
    }
  };

  // ==========================================================
  // FORMAT UKURAN FILE
  // ==========================================================

  const formatFileSize = (
    size?: number | null,
  ) => {
    if (!size) {
      return 'Ukuran tidak diketahui';
    }

    if (size < 1024) {
      return `${size} B`;
    }

    if (size < 1024 * 1024) {
      return `${(
        size / 1024
      ).toFixed(1)} KB`;
    }

    return `${(
      size /
      (1024 * 1024)
    ).toFixed(1)} MB`;
  };

  // ==========================================================
  // KIRIM
  // ==========================================================

  const handleKirim = () => {
    if (!namaPerusahaan.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Nama perusahaan wajib diisi.',
      );
      return;
    }

    if (!jenisPerusahaan.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Jenis perusahaan wajib dipilih.',
      );
      return;
    }

    if (!bidangUsaha.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Bidang usaha wajib diisi.',
      );
      return;
    }

    if (!alamat.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Alamat perusahaan wajib diisi.',
      );
      return;
    }

    if (!telepon.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Nomor telepon perusahaan wajib diisi.',
      );
      return;
    }

    if (!dokumenUtama) {
      Alert.alert(
        'Dokumen Belum Ada',
        'Silakan upload dokumen legalitas utama.',
      );
      return;
    }

    // ========================================================
    // BUKA POPUP VERIFIKASI
    // ========================================================

    setShowVerificationModal(true);
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7F9FC"
      />

      <RegistrasiPerusahaanHeader
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }>

        <ScrollView
          contentContainerStyle={
            styles.container
          }
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">

          {/* ================================================== */}
          {/* JUDUL */}
          {/* ================================================== */}

          <View style={styles.pageIntro}>
            <Text style={styles.pageTitle}>
              Lengkapi Profil Perusahaan
            </Text>

            <Text style={styles.pageSubtitle}>
              Lengkapi informasi dan dokumen
              perusahaan untuk proses verifikasi
              Admin POLAR.
            </Text>
          </View>

          {/* ================================================== */}
          {/* INFORMASI PERUSAHAAN */}
          {/* ================================================== */}

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              Informasi Perusahaan
            </Text>

            <Text
              style={styles.sectionDescription}>
              Masukkan informasi dasar mengenai
              perusahaan Anda.
            </Text>

            {/* NAMA PERUSAHAAN */}

            <Text style={styles.label}>
              Nama Perusahaan
              <Text style={styles.required}>
                {' '}
                *
              </Text>
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Masukkan nama resmi perusahaan"
              placeholderTextColor="#7C8996"
              value={namaPerusahaan}
              onChangeText={
                setNamaPerusahaan
              }
            />

            {/* JENIS PERUSAHAAN */}

            <Text style={styles.label}>
              Jenis Perusahaan
              <Text style={styles.required}>
                {' '}
                *
              </Text>
            </Text>

            <TouchableOpacity
              style={styles.dropdown}
              activeOpacity={0.7}
              onPress={
                handlePilihJenis
              }>

              <Text
                style={[
                  styles.dropdownText,
                  !jenisPerusahaan &&
                    styles.placeholderText,
                ]}>
                {jenisPerusahaan ||
                  'Pilih jenis badan usaha'}
              </Text>

              <Image
                source={iconChevronDown}
                style={
                  styles.chevronIcon
                }
                resizeMode="contain"
              />
            </TouchableOpacity>

            {/* BIDANG USAHA */}

            <Text style={styles.label}>
              Bidang Usaha
              <Text style={styles.required}>
                {' '}
                *
              </Text>
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Contoh: Teknologi Informasi, Agrikultur"
              placeholderTextColor="#7C8996"
              value={bidangUsaha}
              onChangeText={
                setBidangUsaha
              }
            />

            {/* ALAMAT */}

            <Text style={styles.label}>
              Alamat Perusahaan
              <Text style={styles.required}>
                {' '}
                *
              </Text>
            </Text>

            <TextInput
              style={[
                styles.input,
                styles.textArea,
              ]}
              placeholder="Masukkan alamat lengkap operasional atau kantor pusat"
              placeholderTextColor="#7C8996"
              value={alamat}
              onChangeText={setAlamat}
              multiline
              textAlignVertical="top"
            />

            {/* TELEPON */}

            <Text style={styles.label}>
              Nomor Telepon Perusahaan
              <Text style={styles.required}>
                {' '}
                *
              </Text>
            </Text>

            <TextInput
              style={styles.input}
              placeholder="+62  812-3456-7890 / (021) 555-0123"
              placeholderTextColor="#7C8996"
              value={telepon}
              onChangeText={setTelepon}
              keyboardType="phone-pad"
            />

            {/* EMAIL */}

            <View
              style={
                styles.emailLabelRow
              }>

              <Text
                style={styles.labelEmail}>
                Email Perusahaan
              </Text>

              <View
                style={
                  styles.registeredBadge
                }>

                <Text
                  style={
                    styles.registeredText
                  }>
                  Terdaftar
                </Text>

              </View>
            </View>

            <View
              style={
                styles.emailInputWrapper
              }>

              <TextInput
                style={styles.emailInput}
                placeholder="kontak@perusahaan.com"
                placeholderTextColor="#7C8996"
                value={emailTerdaftar}
                editable={false}
              />

              <Image
                source={iconLock}
                style={
                  styles.emailLockIcon
                }
                resizeMode="contain"
              />
            </View>

            <Text
              style={styles.emailHelper}>
              Email akun yang didaftarkan pada
              tahap awal.
            </Text>

            {/* WEBSITE */}

            <View
              style={
                styles.websiteLabelRow
              }>

              <Text
                style={styles.labelEmail}>
                Website Perusahaan
              </Text>

              <Text
                style={
                  styles.optionalText
                }>
                (Opsional)
              </Text>
            </View>

            <TextInput
              style={styles.input}
              placeholder="https://www.perusahaan.com"
              placeholderTextColor="#7C8996"
              value={website}
              onChangeText={setWebsite}
              autoCapitalize="none"
              keyboardType="url"
            />
          </View>

          {/* ================================================== */}
          {/* DOKUMEN LEGALITAS */}
          {/* ================================================== */}

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              Dokumen Legalitas
            </Text>

            <Text
              style={styles.sectionDescription}>
              Unggah dokumen resmi sebagai bukti
              identitas dan legalitas perusahaan.
            </Text>

            {/* DOKUMEN UTAMA */}

            <View
              style={
                styles.documentTitleRow
              }>

              <Text
                style={
                  styles.labelDocument
                }>
                Dokumen Legalitas Utama
                <Text style={styles.required}>
                  {' '}
                  *
                </Text>
              </Text>

              <Text
                style={
                  styles.documentExamples
                }>
                NIB / Akta / NPWP / SIUP
              </Text>
            </View>

            <TouchableOpacity
              style={
                styles.mainUploadBox
              }
              activeOpacity={0.75}
              onPress={
                handleUploadUtama
              }>

              <View
                style={
                  styles.uploadCircle
                }>

                <Image
                  source={
                    dokumenUtama
                      ? iconDocument
                      : iconUpload
                  }
                  style={
                    styles.mainUploadIcon
                  }
                  resizeMode="contain"
                />
              </View>

              {dokumenUtama ? (
                <>
                  <Text
                    style={
                      styles.mainUploadTitle
                    }
                    numberOfLines={1}>

                    {dokumenUtama.name ||
                      'Dokumen berhasil dipilih'}
                  </Text>

                  <Text
                    style={
                      styles.mainUploadSubtitle
                    }>

                    {formatFileSize(
                      dokumenUtama.size,
                    )}

                    {'  •  '}
                    Ketuk untuk mengganti
                  </Text>
                </>
              ) : (
                <>
                  <Text
                    style={
                      styles.mainUploadTitle
                    }>
                    Unggah Dokumen Legalitas
                  </Text>

                  <Text
                    style={
                      styles.mainUploadSubtitle
                    }>
                    Format PDF, JPG, atau PNG
                    (Maks. 5MB)
                  </Text>
                </>
              )}
            </TouchableOpacity>

            {/* DOKUMEN PENDUKUNG HEADER */}

            <View
              style={
                styles.supportHeader
              }>

              <Text
                style={
                  styles.labelDocument
                }>
                Dokumen{'\n'}Pendukung
              </Text>

              <Text
                style={
                  styles.supportExamples
                }>
                Surat Kuasa / SK /{'\n'}
                Portofolio
              </Text>
            </View>

            {/* DOKUMEN PENDUKUNG */}

            <TouchableOpacity
              style={
                styles.supportUploadBox
              }
              activeOpacity={0.75}
              onPress={
                handleUploadPendukung
              }>

              <Image
                source={
                  dokumenPendukung
                    ? iconDocument
                    : iconUpload
                }
                style={
                  styles.supportIcon
                }
                resizeMode="contain"
              />

              <View
                style={
                  styles.supportTextContainer
                }>

                {dokumenPendukung ? (
                  <>
                    <Text
                      style={
                        styles.supportUploadTitle
                      }
                      numberOfLines={1}>

                      {dokumenPendukung.name ||
                        'Dokumen berhasil dipilih'}
                    </Text>

                    <Text
                      style={
                        styles.supportUploadSubtitle
                      }>

                      {formatFileSize(
                        dokumenPendukung.size,
                      )}

                      {'  •  '}
                      Ketuk untuk mengganti
                    </Text>
                  </>
                ) : (
                  <>
                    <Text
                      style={
                        styles.supportUploadTitle
                      }>
                      Unggah Dokumen Pendukung
                    </Text>

                    <Text
                      style={
                        styles.supportUploadSubtitle
                      }>
                      Opsional • PDF, JPG, PNG
                      (Maks. 5M)
                    </Text>
                  </>
                )}
              </View>
            </TouchableOpacity>

            {/* CATATAN DOKUMEN */}

            <View
              style={
                styles.documentNotice
              }>

              <Image
                source={iconShield}
                style={
                  styles.noticeIcon
                }
                resizeMode="contain"
              />

              <Text
                style={
                  styles.noticeText
                }>
                Pastikan dokumen yang diunggah
                terbaca dengan jelas, masih dalam
                masa berlaku, dan nama tertera
                identik dengan profil badan usaha.
              </Text>
            </View>
          </View>

          {/* ================================================== */}
          {/* INFORMASI VERIFIKASI */}
          {/* ================================================== */}

          <View
            style={
              styles.verificationBox
            }>

            <Image
              source={iconInfo}
              style={
                styles.verificationIcon
              }
              resizeMode="contain"
            />

            <View
              style={
                styles.verificationContent
              }>

              <Text
                style={
                  styles.verificationTitle
                }>
                Informasi Verifikasi
              </Text>

              <Text
                style={
                  styles.verificationText
                }>
                Setelah seluruh data dan dokumen
                dikirim, Admin POLAR akan melakukan
                pemeriksaan keabsahan. Anda akan
                menerima pemberitahuan melalui email
                setelah hasil verifikasi tersedia
                (maksimal 1-2 hari kerja).
              </Text>
            </View>
          </View>

          {/* ================================================== */}
          {/* BUTTON KIRIM */}
          {/* ================================================== */}

          <TouchableOpacity
            style={
              styles.submitButton
            }
            activeOpacity={0.85}
            onPress={handleKirim}>

            <Text
              style={styles.submitText}>
              Kirim untuk Verifikasi
            </Text>

            <Image
              source={iconSend}
              style={styles.sendIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text
            style={styles.disclaimer}>
            Dengan menekan tombol di atas, Anda
            menyatakan bahwa data yang diisi adalah
            benar dan dapat dipertanggungjawabkan.
          </Text>

          <View
            style={styles.bottomSpace}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* ====================================================== */}
      {/* MODAL JENIS PERUSAHAAN */}
      {/* ====================================================== */}

      <Modal
        visible={showJenisModal}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setShowJenisModal(false)
        }>

        <View
          style={
            styles.modalOverlay
          }>

          <View
            style={
              styles.jenisModalCard
            }>

            <Text
              style={
                styles.jenisModalTitle
              }>
              Pilih Jenis Badan Usaha
            </Text>

            <Text
              style={
                styles.jenisModalSubtitle
              }>
              Pilih jenis badan usaha perusahaan Anda
            </Text>

            <TouchableOpacity
              style={
                styles.jenisOption
              }
              activeOpacity={0.7}
              onPress={() =>
                pilihJenisPerusahaan(
                  'PT',
                )
              }>

              <Text
                style={
                  styles.jenisOptionText
                }>
                PT
              </Text>

              <Text
                style={
                  styles.jenisOptionArrow
                }>
                ›
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.jenisOption
              }
              activeOpacity={0.7}
              onPress={() =>
                pilihJenisPerusahaan(
                  'CV',
                )
              }>

              <Text
                style={
                  styles.jenisOptionText
                }>
                CV
              </Text>

              <Text
                style={
                  styles.jenisOptionArrow
                }>
                ›
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.jenisOption
              }
              activeOpacity={0.7}
              onPress={() =>
                pilihJenisPerusahaan(
                  'Firma',
                )
              }>

              <Text
                style={
                  styles.jenisOptionText
                }>
                Firma
              </Text>

              <Text
                style={
                  styles.jenisOptionArrow
                }>
                ›
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.jenisOption
              }
              activeOpacity={0.7}
              onPress={() =>
                pilihJenisPerusahaan(
                  'Yayasan',
                )
              }>

              <Text
                style={
                  styles.jenisOptionText
                }>
                Yayasan
              </Text>

              <Text
                style={
                  styles.jenisOptionArrow
                }>
                ›
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.cancelJenisButton
              }
              activeOpacity={0.7}
              onPress={() =>
                setShowJenisModal(false)
              }>

              <Text
                style={
                  styles.cancelJenisText
                }>
                Batal
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ====================================================== */}
      {/* MODAL PENGAJUAN SEDANG DIVERIFIKASI */}
      {/* ====================================================== */}

      <Modal
        visible={showVerificationModal}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setShowVerificationModal(false)
        }>

        <View
          style={
            styles.verificationModalOverlay
          }>

          <View
            style={
              styles.verificationModalCard
            }>

            {/* ICON JAM PASIR */}

            <View
              style={
                styles.hourglassCircle
              }>

              <Image
                source={iconHourglass}
                style={
                  styles.hourglassIcon
                }
                resizeMode="contain"
              />

            </View>

            {/* TITLE */}

            <Text
              style={
                styles.verificationModalTitle
              }>
              Pengajuan Sedang Diverifikasi
            </Text>

            {/* DESCRIPTION */}

            <Text
              style={
                styles.verificationModalDescription
              }>
              Data profil dan berkas perusahaan Anda
              {'\n'}
              sedang ditinjau oleh Admin POLAR Polinela.
            </Text>

            {/* EMAIL BOX */}

            <View
              style={
                styles.verificationEmailBox
              }>

              <Text
                style={
                  styles.verificationEmailText
                }>
                Hasil verifikasi (Disetujui / Ditolak) akan
                {'\n'}
                dikirimkan melalui email:
              </Text>

              <Text
                style={
                  styles.verificationEmailAddress
                }>
                {emailTerdaftar}
              </Text>

              <Text
                style={
                  styles.verificationEstimate
                }>
                Estimasi peninjauan: 1–2 hari kerja
              </Text>

            </View>

            {/* SELESAI */}

            <TouchableOpacity
              style={
                styles.verificationDoneButton
              }
              activeOpacity={0.8}
              onPress={() => {
                setShowVerificationModal(false);
                navigation.navigate('LoginPerusahaan');
              }}>

              <Text
                style={
                  styles.verificationDoneText
                }>
                Selesai →
              </Text>

            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
};

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  flex: {
    flex: 1,
  },

  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 30,
  },

  // ==========================================================
  // INTRO
  // ==========================================================

  pageIntro: {
    marginBottom: 18,
  },

  pageTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#062D47',
    marginBottom: 6,
  },

  pageSubtitle: {
    fontSize: 14,
    lineHeight: 19,
    color: '#5F6872',
  },

  // ==========================================================
  // CARD
  // ==========================================================

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    paddingHorizontal: 15,
    paddingVertical: 16,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#173F5B',
    marginBottom: 3,
  },

  sectionDescription: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#606A73',
    marginBottom: 8,
  },

  // ==========================================================
  // LABEL
  // ==========================================================

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#243743',
    marginTop: 12,
    marginBottom: 7,
  },

  required: {
    color: '#D83A3A',
  },

  // ==========================================================
  // INPUT
  // ==========================================================

  input: {
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#243743',
    backgroundColor: '#EAF5FF',
  },

  textArea: {
    height: 86,
    paddingTop: 12,
    paddingBottom: 12,
  },

  // ==========================================================
  // DROPDOWN
  // ==========================================================

  dropdown: {
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EAF5FF',
  },

  dropdownText: {
    flex: 1,
    fontSize: 14,
    color: '#243743',
  },

  placeholderText: {
    color: '#56636E',
  },

  chevronIcon: {
    width: 12,
    height: 12,
    marginLeft: 8,
  },

  // ==========================================================
  // EMAIL
  // ==========================================================

  emailLabelRow: {
    marginTop: 12,
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  labelEmail: {
    fontSize: 14,
    fontWeight: '700',
    color: '#243743',
  },

  registeredBadge: {
    backgroundColor: '#DCECF8',
    borderRadius: 11,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  registeredText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#456779',
  },

  emailInputWrapper: {
    height: 48,
    borderRadius: 10,
    backgroundColor: '#EAF5FF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  emailInput: {
    flex: 1,
    height: 48,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#52616D',
  },

  emailLockIcon: {
    width: 18,
    height: 18,
    marginRight: 13,
  },

  emailHelper: {
    fontSize: 11.5,
    color: '#68747E',
    marginTop: 6,
  },

  // ==========================================================
  // WEBSITE
  // ==========================================================

  websiteLabelRow: {
    marginTop: 14,
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionalText: {
    fontSize: 11,
    color: '#69757E',
    marginLeft: 5,
  },

  // ==========================================================
  // DOCUMENT
  // ==========================================================

  labelDocument: {
    fontSize: 14,
    fontWeight: '700',
    color: '#243743',
  },

  documentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 5,
    marginBottom: 8,
  },

  documentExamples: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#287093',
    marginLeft: 5,
  },

  mainUploadBox: {
    minHeight: 116,
    borderRadius: 10,
    backgroundColor: '#EAF5FF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 13,
  },

  uploadCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#A9DFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },

  mainUploadIcon: {
    width: 21,
    height: 21,
  },

  mainUploadTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#173F5B',
    textAlign: 'center',
    maxWidth: '90%',
  },

  mainUploadSubtitle: {
    fontSize: 11.5,
    color: '#596874',
    marginTop: 4,
    textAlign: 'center',
  },

  supportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 8,
  },

  supportExamples: {
    fontSize: 10.5,
    lineHeight: 15,
    color: '#3C4A54',
    textAlign: 'left',
    width: 125,
  },

  supportUploadBox: {
    minHeight: 65,
    borderRadius: 10,
    backgroundColor: '#EAF5FF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  supportIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },

  supportTextContainer: {
    flex: 1,
  },

  supportUploadTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#173F5B',
    marginBottom: 3,
  },

  supportUploadSubtitle: {
    fontSize: 11,
    color: '#68747E',
  },

  documentNotice: {
    backgroundColor: '#E1F0FF',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 11,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  noticeIcon: {
    width: 18,
    height: 18,
    marginRight: 9,
    marginTop: 1,
  },

  noticeText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 17,
    color: '#4E5E69',
  },

  // ==========================================================
  // VERIFICATION
  // ==========================================================

  verificationBox: {
    backgroundColor: '#D5ECFF',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },

  verificationIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
    marginTop: 1,
  },

  verificationContent: {
    flex: 1,
  },

  verificationTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#173F5B',
    marginBottom: 6,
  },

  verificationText: {
    fontSize: 11.5,
    lineHeight: 17,
    color: '#4F5E68',
  },

  // ==========================================================
  // BUTTON
  // ==========================================================

  submitButton: {
    height: 49,
    borderRadius: 11,
    backgroundColor: '#002E47',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  sendIcon: {
    width: 17,
    height: 17,
    marginLeft: 8,
  },

  disclaimer: {
    fontSize: 10.5,
    lineHeight: 15,
    color: '#5F6972',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 10,
  },

  bottomSpace: {
    height: 18,
  },

  // ==========================================================
  // MODAL UMUM
  // ==========================================================

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },

  // ==========================================================
  // MODAL JENIS PERUSAHAAN
  // ==========================================================

  jenisModalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 15,
  },

  jenisModalTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#062D47',
    marginBottom: 5,
  },

  jenisModalSubtitle: {
    fontSize: 13,
    color: '#68747E',
    marginBottom: 15,
  },

  jenisOption: {
    height: 49,
    borderRadius: 10,
    backgroundColor: '#EAF5FF',
    paddingHorizontal: 15,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  jenisOptionText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#173F5B',
  },

  jenisOptionArrow: {
    fontSize: 24,
    color: '#5B7483',
    fontWeight: '400',
  },

  cancelJenisButton: {
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 3,
  },

  cancelJenisText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6A737B',
  },

  // ==========================================================
  // MODAL PENGAJUAN SEDANG DIVERIFIKASI
  // ==========================================================

  verificationModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  verificationModalCard: {
    width: '100%',
    maxWidth: 410,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 26,
    alignItems: 'center',
  },

  hourglassCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#EEF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },

  hourglassIcon: {
    width: 43,
    height: 43,
  },

  verificationModalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#253447',
    textAlign: 'center',
    marginBottom: 6,
  },

  verificationModalDescription: {
    fontSize: 15.5,
    lineHeight: 23,
    color: '#5E6670',
    textAlign: 'center',
    marginBottom: 20,
  },

  verificationEmailBox: {
    width: '100%',
    backgroundColor: '#F0F6FF',
    borderWidth: 1,
    borderColor: '#D8E7F7',
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 22,
  },

  verificationEmailText: {
    color: '#5E6670',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },

  verificationEmailAddress: {
    color: '#173F5B',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 5,
    marginBottom: 9,
    textAlign: 'center',
  },

  verificationEstimate: {
    color: '#7B858F',
    fontSize: 13,
    textAlign: 'center',
  },

  verificationDoneButton: {
    width: '100%',
    height: 51,
    backgroundColor: '#173F5B',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  verificationDoneText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default LengkapiProfilPerusahaan;