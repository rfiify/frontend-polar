import React, { useState } from 'react';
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

import * as DocumentPicker from '@react-native-documents/picker';
import { profileApi } from '../services/profile.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  logoPolar: require('../assets/loginPerusahaan/logoPolar.png'),
  iconBack: require('../assets/loginPerusahaan/iconArrowBack.png'),
  iconChevronDown: require('../assets/loginPerusahaan/iconChevronDown.png'),
  iconLock: require('../assets/loginPerusahaan/iconLock.png'),
  iconUploadDoc: require('../assets/loginPerusahaan/iconUploadDoc.png'),
  iconAddDoc: require('../assets/loginPerusahaan/iconAddDoc.png'),
  iconCheck: require('../assets/loginPerusahaan/iconCheck.png'),
  iconShieldCheck: require('../assets/loginPerusahaan/iconShieldCheck.png'),
  iconInfo: require('../assets/loginPerusahaan/iconInfoCircle.png'),
  iconArrowRight: require('../assets/loginPerusahaan/iconArrowRight.png'),
  iconHourglass: require('../assets/loginPerusahaan/iconHourglass.png'),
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
  danger: '#C53030',
  success: '#168A6B',
};

const JENIS_BADAN_USAHA = [
  'PT (Perseroan Terbatas)',
  'CV (Commanditaire Vennootschap)',
  'Firma',
  'Yayasan',
  'BUMD / BUMN',
  'Koperasi',
];

type PickedDoc = {
  name?: string;
  size?: number;
  type?: string;
  uri?: string;
  fileCopyUri?: string | null;
};

const LengkapiProfilPerusahaan = ({ navigation, route }: any) => {
  const emailTerdaftar =
    route?.params?.email || 'kontak@perusahaan.com';

  const [namaPerusahaan, setNamaPerusahaan] = useState('');
  const [jenisPerusahaan, setJenisPerusahaan] = useState('');
  const [bidangUsaha, setBidangUsaha] = useState('');
  const [alamat, setAlamat] = useState('');
  const [telepon, setTelepon] = useState('');
  const [website, setWebsite] = useState('');

  const [showJenisDropdown, setShowJenisDropdown] = useState(false);

  const [dokumenUtama, setDokumenUtama] = useState<PickedDoc | null>(null);
  const [dokumenPendukung, setDokumenPendukung] = useState<PickedDoc | null>(
    null,
  );

  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFileAllowed = (file: PickedDoc) => {
    const mimeType = (file?.type || '').toLowerCase();
    const fileName = (file?.name || '').toLowerCase();
    const allowedExtensions = ['.pdf', '.jpg', '.jpeg', '.png'];
    return (
      allowedExtensions.some(ext => fileName.endsWith(ext)) ||
      mimeType.includes('pdf') ||
      mimeType.includes('image')
    );
  };

  const pickDokumen = async (onSuccess: (file: PickedDoc) => void) => {
    try {
      const pickerModule: any = DocumentPicker;
      const pickFn =
        pickerModule?.pick ?? pickerModule?.default?.pick ?? null;
      const docTypes =
        pickerModule?.types ?? pickerModule?.default?.types ?? {};

      if (typeof pickFn !== 'function') {
        Alert.alert(
          'Modul File Picker Belum Siap',
          'Pastikan @react-native-documents/picker sudah terpasang dan aplikasi sudah di-rebuild.',
        );
        return;
      }

      const fileTypes = [docTypes.pdf, docTypes.images].filter(Boolean);
      const results = await pickFn(
        fileTypes.length > 0
          ? { type: fileTypes, copyTo: 'cachesDirectory' }
          : { copyTo: 'cachesDirectory' },
      );

      const list = Array.isArray(results)
        ? results
        : results
          ? [results]
          : [];
      const result: PickedDoc | undefined = list[0];
      if (!result) return;

      if (!isFileAllowed(result)) {
        Alert.alert(
          'Format Tidak Didukung',
          'Pilih file PDF, JPG, JPEG, atau PNG.',
        );
        return;
      }

      if (result.size && result.size > 5 * 1024 * 1024) {
        Alert.alert('Ukuran Terlalu Besar', 'Maksimal ukuran file 5MB.');
        return;
      }

      onSuccess(result);
    } catch (error: any) {
      const cancelModule: any = DocumentPicker;
      const isCancelled =
        error?.code === 'DOCUMENT_PICKER_CANCELED' ||
        error?.code === 'OPERATION_CANCELED' ||
        (typeof cancelModule?.isCancel === 'function' &&
          cancelModule.isCancel(error));

      if (isCancelled) {
        return;
      }

      Alert.alert(
        'Gagal Membuka File',
        error?.message ||
          'Terjadi kesalahan saat memilih file. Pastikan izin penyimpanan & picker sudah terpasang.',
      );
    }
  };

  const handleUploadUtama = () => {
    pickDokumen(file => setDokumenUtama(file));
  };

  const handleUploadPendukung = () => {
    pickDokumen(file => setDokumenPendukung(file));
  };

  const handleKirim = async () => {
    if (isSubmitting) return;
    if (
      !namaPerusahaan.trim() ||
      !jenisPerusahaan ||
      !bidangUsaha.trim() ||
      !alamat.trim() ||
      !telepon.trim() ||
      !dokumenUtama
    ) {
      Alert.alert(
        'Data Belum Lengkap',
        'Silakan lengkapi semua data wajib yang bertanda (*).',
      );
      return;
    }

    try {
      setIsSubmitting(true);
      await profileApi.updateProfile({
        company_name: namaPerusahaan.trim(),
        industry_sector: bidangUsaha.trim(),
        ownership_type: jenisPerusahaan,
        address: alamat.trim(),
        phone: telepon.trim(),
        website: website.trim() || undefined,
      });

      const uploadDoc = async (doc: PickedDoc, docType: string) => {
        const uri = doc.fileCopyUri || doc.uri;
        if (!uri) return;
        const form = new FormData();
        form.append('document_type', docType);
        form.append('document_pdf', {
          uri,
          name: doc.name || 'dokumen.pdf',
          type: doc.type || 'application/pdf',
        } as any);
        await profileApi.uploadCompanyDocument(form);
      };

      await uploadDoc(dokumenUtama, 'NIB OSS RBA');
      if (dokumenPendukung) {
        await uploadDoc(dokumenPendukung, 'SK Kemenkumham');
      }

      setShowModal(true);
    } catch (err: any) {
      Alert.alert(
        'Pengajuan Gagal',
        err?.message || 'Tidak dapat menyimpan profil atau mengunggah dokumen perusahaan.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatFileSize = (size?: number) => {
    if (!size) return '';
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <View style={styles.rootContainer}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.white}
          translucent={false}
        />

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
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}>
            {/* Page Intro */}
            <View style={styles.pageIntro}>
              <Text style={styles.pageTitle}>Lengkapi Profil Perusahaan</Text>
              <Text style={styles.pageSubtitle}>
                Lengkapi informasi dan dokumen perusahaan untuk proses verifikasi
                Admin POLAR.
              </Text>
            </View>

            {/* Informasi Perusahaan Card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Informasi Perusahaan</Text>
              <Text style={styles.cardDescription}>
                Masukkan informasi dasar mengenai perusahaan Anda.
              </Text>

              <Text style={styles.label}>
                Nama Perusahaan <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.inputBox}>
                <TextInput
                  style={styles.input}
                  value={namaPerusahaan}
                  onChangeText={setNamaPerusahaan}
                  placeholder="Masukkan nama resmi perusahaan"
                  placeholderTextColor={COLORS.textMuted}
                />
              </View>

              <Text style={styles.label}>
                Jenis Perusahaan <Text style={styles.required}>*</Text>
              </Text>
              <TouchableOpacity
                style={styles.selectBox}
                onPress={() => setShowJenisDropdown(true)}
                activeOpacity={0.75}>
                <Text
                  style={[
                    styles.selectText,
                    !jenisPerusahaan && styles.placeholderText,
                  ]}>
                  {jenisPerusahaan || 'Pilih jenis badan usaha'}
                </Text>
                <Image
                  source={ASSETS.iconChevronDown}
                  style={styles.chevronIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <Text style={styles.label}>
                Bidang Usaha <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.inputBox}>
                <TextInput
                  style={styles.input}
                  value={bidangUsaha}
                  onChangeText={setBidangUsaha}
                  placeholder="Contoh: Teknologi Informasi, Agrikultur"
                  placeholderTextColor={COLORS.textMuted}
                />
              </View>

              <Text style={styles.label}>
                Alamat Perusahaan <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.textAreaBox}>
                <TextInput
                  style={styles.textAreaInput}
                  value={alamat}
                  onChangeText={setAlamat}
                  placeholder="Masukkan alamat lengkap operasional atau kantor pusat"
                  placeholderTextColor={COLORS.textMuted}
                  multiline
                />
              </View>

              <Text style={styles.label}>
                Nomor Telepon Perusahaan <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.phoneBox}>
                <Text style={styles.countryCode}>+62</Text>
                <TextInput
                  style={styles.phoneInput}
                  value={telepon}
                  onChangeText={setTelepon}
                  placeholder="812-3456-7890 / (021) 555-0123"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.emailHeaderRow}>
                <Text style={styles.labelNoMargin}>Email Perusahaan</Text>
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>Terdaftar</Text>
                </View>
              </View>
              <View style={styles.emailDisplayBox}>
                <Text style={styles.emailText} numberOfLines={1}>
                  {emailTerdaftar}
                </Text>
                <Image
                  source={ASSETS.iconLock}
                  style={styles.lockIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.emailHelper}>
                Email akun yang didaftarkan pada tahap awal.
              </Text>

              <View style={styles.optionalLabelRow}>
                <Text style={styles.labelNoMargin}>Website Perusahaan</Text>
                <Text style={styles.optionalText}>(Opsional)</Text>
              </View>
              <View style={styles.inputBoxLast}>
                <TextInput
                  style={styles.input}
                  value={website}
                  onChangeText={setWebsite}
                  placeholder="https://www.perusahaan.com"
                  placeholderTextColor={COLORS.textMuted}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Dokumen Legalitas Card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Dokumen Legalitas</Text>
              <Text style={styles.cardDescription}>
                Unggah dokumen resmi sebagai bukti identitas dan legalitas
                perusahaan.
              </Text>

              <View style={styles.docLabelRow}>
                <Text style={styles.labelSmall}>
                  Dokumen Legalitas Utama{' '}
                  <Text style={styles.required}>*</Text>
                </Text>
                <Text style={styles.docExample}>NIB / Akta / NPWP / SIUP</Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.uploadBox,
                  dokumenUtama && styles.uploadBoxActive,
                ]}
                onPress={handleUploadUtama}
                activeOpacity={0.78}>
                <View style={styles.uploadIconCircle}>
                  <Image
                    source={
                      dokumenUtama ? ASSETS.iconCheck : ASSETS.iconUploadDoc
                    }
                    style={styles.uploadIconImg}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.uploadTitle}>
                  {dokumenUtama?.name || 'Unggah Dokumen Legalitas'}
                </Text>
                <Text style={styles.uploadSubTitle}>
                  {dokumenUtama
                    ? `${formatFileSize(dokumenUtama.size)} • Ketuk untuk mengganti`
                    : 'Format PDF, JPG, atau PNG (Maks. 5MB)'}
                </Text>
              </TouchableOpacity>

              <View style={styles.docLabelRow}>
                <Text style={styles.labelSmall}>Dokumen{'\n'}Pendukung</Text>
                <Text style={styles.docExampleRight}>
                  Surat Kuasa / SK /{'\n'}Portofolio
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.uploadBoxSmall,
                  dokumenPendukung && styles.uploadBoxActive,
                ]}
                onPress={handleUploadPendukung}
                activeOpacity={0.78}>
                <View style={styles.uploadIconCircleSmall}>
                  <Image
                    source={
                      dokumenPendukung ? ASSETS.iconCheck : ASSETS.iconAddDoc
                    }
                    style={styles.uploadIconSmallImg}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.uploadSmallTextCol}>
                  <Text style={styles.uploadTitleSmall} numberOfLines={1}>
                    {dokumenPendukung?.name || 'Unggah Dokumen Pendukung'}
                  </Text>
                  <Text style={styles.uploadSubTitleSmall} numberOfLines={1}>
                    {dokumenPendukung
                      ? `${formatFileSize(dokumenPendukung.size)} • Ganti file`
                      : 'Opsional • PDF, JPG, PNG (Maks. 5MB)'}
                  </Text>
                </View>
              </TouchableOpacity>

              <View style={styles.noteBox}>
                <Image
                  source={ASSETS.iconShieldCheck}
                  style={styles.noteIconImg}
                  resizeMode="contain"
                />
                <Text style={styles.noteText}>
                  Pastikan dokumen yang diunggah terbaca dengan jelas, masih
                  dalam masa berlaku, dan nama tertera identik dengan profil
                  badan usaha.
                </Text>
              </View>
            </View>

            {/* Informasi Verifikasi */}
            <View style={styles.verifInfoBox}>
              <View style={styles.verifInfoHeader}>
                <Image
                  source={ASSETS.iconInfo}
                  style={styles.verifInfoIconImg}
                  resizeMode="contain"
                />
                <Text style={styles.verifInfoTitle}>Informasi Verifikasi</Text>
              </View>
              <Text style={styles.verifInfoText}>
                Setelah seluruh data dan dokumen dikirim, Admin POLAR akan
                melakukan pemeriksaan keabsahan. Anda akan menerima
                pemberitahuan melalui email setelah hasil verifikasi tersedia
                (maksimal 1-2 hari kerja).
              </Text>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleKirim}
              activeOpacity={0.82}>
              <Text style={styles.submitBtnText}>Kirim untuk Verifikasi</Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.submitArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <Text style={styles.disclaimerText}>
              Dengan menekan tombol di atas, Anda menyatakan bahwa data yang
              diisi adalah benar dan dapat dipertanggungjawabkan.
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {/* Dropdown Pilihan Jenis Badan Usaha */}
      {showJenisDropdown && (
        <TouchableOpacity
          style={styles.dropdownOverlay}
          activeOpacity={1}
          onPress={() => setShowJenisDropdown(false)}>
          <TouchableOpacity
            style={styles.dropdownCard}
            activeOpacity={1}
            onPress={() => {}}>
            <Text style={styles.dropdownTitle}>Pilih Jenis Badan Usaha</Text>
            {JENIS_BADAN_USAHA.map((item, idx) => {
              const selected = jenisPerusahaan === item;
              const isLast = idx === JENIS_BADAN_USAHA.length - 1;
              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.dropdownItem,
                    selected && styles.dropdownItemSelected,
                    isLast && styles.dropdownItemLast,
                  ]}
                  activeOpacity={0.75}
                  onPress={() => {
                    setJenisPerusahaan(item);
                    setShowJenisDropdown(false);
                  }}>
                  <Text
                    style={[
                      styles.dropdownItemText,
                      selected && styles.dropdownItemTextSelected,
                    ]}>
                    {item}
                  </Text>
                  {selected && (
                    <Image
                      source={ASSETS.iconCheck}
                      style={styles.dropdownCheckIcon}
                      resizeMode="contain"
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </TouchableOpacity>
        </TouchableOpacity>
      )}

      {/* Fullscreen Verification Pending Overlay */}
      {showModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.hourglassWrapper}>
              <View style={styles.hourglassCircleMain}>
                <Image
                  source={ASSETS.iconHourglass}
                  style={styles.hourglassIconImg}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Text style={styles.modalTitle}>Pengajuan Sedang Diverifikasi</Text>
            <Text style={styles.modalSubtitle}>
              Data profil dan berkas perusahaan Anda sedang ditinjau oleh Admin
              POLAR Polinela.
            </Text>

            <View style={styles.modalEmailCard}>
              <Text style={styles.modalEmailLabel}>
                Hasil verifikasi (Disetujui / Ditolak) akan dikirimkan melalui
                email:
              </Text>
              <Text style={styles.modalEmailValue}>{emailTerdaftar}</Text>
              <Text style={styles.modalEstimation}>
                Estimasi peninjauan: 1-2 hari kerja
              </Text>
            </View>

            <TouchableOpacity
              style={styles.selesaiButton}
              activeOpacity={0.85}
              onPress={() => {
                setShowModal(false);
                navigation.navigate('RoleSelection');
              }}>
              <Text style={styles.selesaiButtonText}>Selesai</Text>
              <Image
                source={ASSETS.iconArrowRight}
                style={styles.selesaiArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboard: {
    flex: 1,
  },
  scrollContent: {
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

  pageIntro: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 14,
  },
  pageTitle: {
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '900',
    color: COLORS.navy,
    marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },

  card: {
    marginHorizontal: 16,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13.5,
    lineHeight: 19,
    color: COLORS.textSecondary,
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 8,
  },
  labelNoMargin: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },
  required: {
    color: COLORS.danger,
    fontWeight: '800',
  },
  placeholderText: {
    color: COLORS.textMuted,
  },

  inputBox: {
    height: 50,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginBottom: 14,
  },
  inputBoxLast: {
    height: 50,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
    marginTop: 8,
  },
  input: {
    height: 48,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.navy,
    paddingVertical: 0,
  },

  selectBox: {
    height: 50,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  selectText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.navy,
  },
  chevronIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.textSecondary,
    marginLeft: 8,
  },

  textAreaBox: {
    minHeight: 96,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
  },
  textAreaInput: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    color: COLORS.navy,
    textAlignVertical: 'top',
    paddingVertical: 0,
  },

  phoneBox: {
    height: 50,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  countryCode: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
    marginRight: 10,
  },
  phoneInput: {
    flex: 1,
    height: 48,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.navy,
    paddingVertical: 0,
  },

  emailHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  verifiedBadge: {
    backgroundColor: COLORS.badgeBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    color: COLORS.badgeText,
    fontSize: 11.5,
    fontWeight: '700',
  },
  emailDisplayBox: {
    height: 50,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  emailText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  lockIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.textSecondary,
  },
  emailHelper: {
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textSecondary,
    marginTop: 6,
    marginBottom: 14,
  },

  optionalLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  optionalText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  docLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 4,
    marginBottom: 10,
    gap: 10,
  },
  labelSmall: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },
  docExample: {
    fontSize: 12.5,
    color: COLORS.badgeText,
    fontWeight: '700',
    textAlign: 'right',
  },
  docExampleRight: {
    fontSize: 12.5,
    color: COLORS.badgeText,
    fontWeight: '700',
    textAlign: 'right',
    lineHeight: 18,
  },

  uploadBox: {
    minHeight: 156,
    backgroundColor: COLORS.inputBg,
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  uploadBoxActive: {
    backgroundColor: COLORS.badgeBg,
    borderColor: COLORS.badgeText,
    borderStyle: 'solid',
  },
  uploadIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.badgeBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  uploadIconImg: {
    width: 22,
    height: 22,
    tintColor: COLORS.badgeText,
  },
  uploadTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
  },
  uploadSubTitle: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },

  uploadBoxSmall: {
    minHeight: 74,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 12,
  },
  uploadIconCircleSmall: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadIconSmallImg: {
    width: 18,
    height: 18,
    tintColor: COLORS.badgeText,
  },
  uploadSmallTextCol: {
    flex: 1,
  },
  uploadTitleSmall: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },
  uploadSubTitleSmall: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  noteBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    padding: 14,
    borderRadius: 14,
    marginTop: 14,
    gap: 10,
  },
  noteIconImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.badgeText,
    marginTop: 1,
  },
  noteText: {
    flex: 1,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  verifInfoBox: {
    marginHorizontal: 16,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    padding: 16,
    borderRadius: 16,
    marginBottom: 18,
  },
  verifInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  verifInfoIconImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.badgeText,
  },
  verifInfoTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  verifInfoText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19.5,
    paddingLeft: 25,
  },

  submitBtn: {
    marginHorizontal: 16,
    height: 52,
    backgroundColor: COLORS.navyDeep,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  submitBtnText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  submitArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
  disclaimerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginHorizontal: 24,
    lineHeight: 18,
  },

  dropdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 998,
    elevation: 998,
    backgroundColor: 'rgba(8, 42, 66, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  dropdownCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 18,
  },
  dropdownTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    paddingHorizontal: 6,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 4,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBg,
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  dropdownItemSelected: {
    backgroundColor: COLORS.inputBg,
  },
  dropdownItemText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.navy,
  },
  dropdownItemTextSelected: {
    fontWeight: '800',
    color: COLORS.navyDeep,
  },
  dropdownCheckIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.success,
    marginLeft: 8,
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  modalContent: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 20,
  },
  hourglassWrapper: {
    marginBottom: 18,
  },
  hourglassCircleMain: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hourglassIconImg: {
    width: 34,
    height: 34,
    tintColor: COLORS.navyDeep,
  },
  modalTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    color: COLORS.navy,
    textAlign: 'center',
    marginBottom: 10,
  },
  modalSubtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  modalEmailCard: {
    width: '100%',
    backgroundColor: COLORS.inputBg,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 22,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  modalEmailLabel: {
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalEmailValue: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 8,
  },
  modalEstimation: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  selesaiButton: {
    width: '100%',
    height: 52,
    backgroundColor: COLORS.navyDeep,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  selesaiButtonText: {
    color: COLORS.white,
    fontSize: 15.5,
    fontWeight: '800',
  },
  selesaiArrowIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
});

export default LengkapiProfilPerusahaan;