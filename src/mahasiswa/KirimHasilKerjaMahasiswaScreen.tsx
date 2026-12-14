import React, { useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { profileApi } from '../services/profile.api';

export const KIRIM_HASIL_KERJA_ASSETS = {
  checkboxAura: require('../assets/Mahasiswa/kirimhasilkerja/checkboxaura.png'),
  checkbox: require('../assets/Mahasiswa/kirimhasilkerja/checkbox.png'),
  document: require('../assets/Mahasiswa/kirimhasilkerja/document.png'),
  clock: require('../assets/Mahasiswa/kirimhasilkerja/clock.png'),
  pdf: require('../assets/Mahasiswa/kirimhasilkerja/pdf.png'),
  folder: require('../assets/Mahasiswa/kirimhasilkerja/folder.png'),
  chat: require('../assets/Mahasiswa/kirimhasilkerja/chat.png'),
  fileUpload: require('../assets/Mahasiswa/kirimhasilkerja/file-upload.png'),
  upload: require('../assets/Mahasiswa/kirimhasilkerja/upload.png'),
  send: require('../assets/Mahasiswa/kirimhasilkerja/send.png'),
  notification: require('../assets/Mahasiswa/kirimhasilkerja/notification.png'),
} satisfies Record<string, ImageSourcePropType>;

const MITRA_AVATAR_ASSET: ImageSourcePropType = require('../assets/kandidat/profile-rayhan.png');

type Props = {
  navigation?: any;
  route?: any;
};

type AttachedFile = {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'zip';
};

export default function KirimHasilKerjaMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const isRevision = route?.params?.isRevision === true;
  const orderId = route?.params?.orderId || route?.params?.order?.id_marketplace_order;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [files, setFiles] = useState<AttachedFile[]>([]);
  const [catatan, setCatatan] = useState('');

  const handleBrowseFile = () => {
    const newId = String(Date.now());
    setFiles(prev => [
      ...prev,
      {
        id: newId,
        name: `Hasil_Kerja_Milestone_${prev.length + 1}.zip`,
        size: 'Berkas Terlampir',
        type: 'zip',
      },
    ]);
  };

  const handleRemoveFile = (id: string) => {
    setFiles(prev => prev.filter(item => item.id !== id));
  };

  const handleSubmitReview = async () => {
    if (!catatan.trim()) {
      Alert.alert('Catatan Wajib Diisi', 'Harap tuliskan ringkasan hasil kerja.');
      return;
    }
    if (!orderId || isNaN(Number(orderId))) {
      Alert.alert('Proyek Tidak Valid', 'ID proyek tidak ditemukan.');
      return;
    }
    try {
      setSubmitting(true);
      await profileApi.deliverStudentOrder(orderId, {
        submission_note: catatan.trim(),
        submission_file_name: files[0]?.name,
      });
      setIsSubmitted(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Mengirim Hasil Kerja',
        err?.message || 'Tidak dapat mengirim hasil kerja ke server.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackToDetail = () => {
    navigation?.navigate('DetailProyekMahasiswa', {
      orderId,
      hasSubmittedWork: true,
    });
  };

  if (isSubmitted) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

        {/* Top Bar Submission Success */}
        <View style={styles.successTopBar}>
          <TouchableOpacity
            style={styles.closeBtn}
            activeOpacity={0.75}
            onPress={handleBackToDetail}>
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.successTopBarTitle}>Submission Success</Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.successScrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Hero Icon Centang dengan Aura */}
          <View style={styles.heroIconWrapper}>
            <View style={styles.outerRing}>
              <View style={styles.middleRing}>
                <View style={styles.innerNavyCircle}>
                  <View style={styles.mintCheckRing}>
                    <Image
                      source={KIRIM_HASIL_KERJA_ASSETS.checkboxAura}
                      style={styles.mintCheckAsset}
                      resizeMode="contain"
                    />
                  </View>
                </View>
              </View>
              <View style={styles.floatingMintDot} />
            </View>
          </View>

          {/* Pill Status: Berhasi Terkirim & Ditinjau */}
          <View style={styles.statusBluePill}>
            <View style={styles.statusBlueDot} />
            <Text style={styles.statusBluePillText}>
              Berhasi Terkirim & Ditinjau
            </Text>
          </View>

          {/* Judul & Subjudul Sukses */}
          <Text style={styles.successHeading}>Hasil Kerja Berhasil Dikirim!</Text>
          <Text style={styles.successSubheading}>
            Berkas dan dokumentasi Anda telah diteruskan{'\n'}Dan akan di
            tindak lanjuti
          </Text>

          {/* Card Mitra: CV Agro Lampung Mandiri */}
          <View style={styles.mitraCard}>
            <View style={styles.mitraLogoBox}>
              <Image
                source={MITRA_AVATAR_ASSET}
                style={styles.mitraLogoImg}
                resizeMode="cover"
              />
            </View>
            <View style={styles.mitraMeta}>
              <View style={styles.mitraNameRow}>
                <Text style={styles.mitraName} numberOfLines={1}>
                  CV Agro Lampung Mandi
                </Text>
                <View style={styles.verifiedBadge}>
                  <Image
                    source={KIRIM_HASIL_KERJA_ASSETS.checkbox}
                    style={styles.verifiedBadgeAsset}
                    resizeMode="contain"
                  />
                </View>
              </View>
              <Text style={styles.mitraSub}>
                Mitra Industri Politeknik Negeri{'\n'}Lampung
              </Text>
            </View>
            <View style={styles.uatPill}>
              <Text style={styles.uatPillText}>UAT Aktif</Text>
            </View>
          </View>

          {/* Card Ringkasan Pengiriman */}
          <View style={styles.summaryCard}>
            {/* Header Bar Ringkasan */}
            <View style={styles.summaryHeaderBar}>
              <View style={styles.summaryHeaderLeft}>
                <Image
                  source={KIRIM_HASIL_KERJA_ASSETS.document}
                  style={styles.summaryHeaderAssetIcon}
                  resizeMode="contain"
                />
                <Text style={styles.summaryHeaderTitle}>
                  Ringkasan Pengiriman
                </Text>
              </View>
              <Text style={styles.summaryIdText}>ID: #MS-AGR-084</Text>
            </View>

            {/* Row Nama Proyek */}
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Nama Proyek</Text>
              <Text style={styles.summaryValueBold}>
                Web Katalog & Pemesanan
              </Text>
            </View>

            {/* Row Waktu Kirim */}
            <View style={styles.summaryRowTop}>
              <Text style={styles.summaryLabel}>Waktu Kirim</Text>
              <View style={styles.timeRightCol}>
                <View style={styles.timeInlineRow}>
                  <Image
                    source={KIRIM_HASIL_KERJA_ASSETS.clock}
                    style={styles.timeClockAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.summaryValueBold}>
                    Hari ini, 28 Okt 2024 •
                  </Text>
                </View>
                <Text style={styles.summaryValueBold}>20:15 WIB</Text>
              </View>
            </View>

            {/* Divider */}
            <View style={styles.summaryDivider} />

            {/* Berkas Terlampir */}
            <View style={styles.summaryFileHeader}>
              <Text style={styles.summaryLabel}>Berkas Terlampir</Text>
              <Text style={styles.fileCountBlue}>2 File (18.0 MB)</Text>
            </View>

            <View style={styles.fileBadgePill}>
              <Image
                source={KIRIM_HASIL_KERJA_ASSETS.pdf}
                style={styles.fileBadgeAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.fileBadgeName}>Laporan_Milestone_3.pd</Text>
              <Text style={styles.fileBadgeSize}> (3.2 MB)</Text>
            </View>

            <View style={[styles.fileBadgePill, { marginBottom: 0 }]}>
              <Image
                source={KIRIM_HASIL_KERJA_ASSETS.folder}
                style={styles.fileBadgeAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.fileBadgeName}>Preview_Responsif.zip</Text>
              <Text style={styles.fileBadgeSize}> (14.8 MB)</Text>
            </View>
          </View>

          {/* Card Batas Waktu Peninjauan Klien */}
          <View style={styles.reviewWindowCard}>
            <View style={styles.hourglassCircle}>
              <Image
                source={KIRIM_HASIL_KERJA_ASSETS.clock}
                style={styles.hourglassAssetIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.reviewWindowContent}>
              <View style={styles.reviewWindowTitleRow}>
                <Text style={styles.reviewWindowTitle}>
                  Batas Waktu Peninjauan Klien
                </Text>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationBadgeText}>2×24 Jam</Text>
                </View>
              </View>
              <Text style={styles.reviewWindowDesc}>
                Klien memiliki waktu hingga{' '}
                <Text style={styles.reviewWindowBold}>
                  31 Okt 2024, 20:15 WIB
                </Text>{' '}
                untuk meninjau hasil kerja. Dana milestone akan cair otomatis
                jika tidak terdapat revisi lanjutan.
              </Text>
            </View>
          </View>

          {/* Tombol Utama: Kembali ke Detail Proyek */}
          <TouchableOpacity
            style={styles.primaryBackDetailBtn}
            activeOpacity={0.85}
            onPress={handleBackToDetail}>
            <Text style={styles.primaryBackDetailText}>
             Oke
            </Text>
          </TouchableOpacity>

          {/* Tombol Sekunder: Buka Ruang Obrolan Klien */}
          <TouchableOpacity
            style={styles.secondaryChatBtn}
            activeOpacity={0.85}
            onPress={() => navigation?.navigate('ChatProyekMahasiswa')}>
            <Image
              source={KIRIM_HASIL_KERJA_ASSETS.chat}
              style={styles.secondaryChatAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.secondaryChatText}>
              Buka Ruang Obrolan Klien
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>
          {isRevision ? 'Revisi' : 'Kirim Hasil Kerja'}
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* ==================== CARD 1: UNGGAH BERKAS & DOKUMEN ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.cardHeaderRow}>
            <Image
              source={KIRIM_HASIL_KERJA_ASSETS.fileUpload}
              style={styles.cardHeaderAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.cardHeaderTitle}>Unggah Berkas & Dokumen</Text>
          </View>

          {/* Dropzone Area */}
          <TouchableOpacity
            style={styles.uploadDropzone}
            activeOpacity={0.85}
            onPress={handleBrowseFile}>
            <View style={styles.cloudCircle}>
              <Image
                source={KIRIM_HASIL_KERJA_ASSETS.upload}
                style={styles.cloudAssetIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.dropzoneTitle}>
              Ketuk untuk Mengunggah Berkas
            </Text>
            <Text style={styles.dropzoneSub}>
              Mendukung format ZIP, RAR, PDF, PNG, atau MP4
            </Text>
            <View style={styles.browsePill}>
              <Text style={styles.browsePillText}>Jelajahi File Lokal</Text>
            </View>
          </TouchableOpacity>

          {/* Label Berkas Terlampir */}
          <Text style={styles.attachedLabel}>
            Berkas Terlampir ({files.length}):
          </Text>

          {/* Daftar Berkas Terlampir */}
          {files.map((file, idx) => (
            <View
              key={file.id}
              style={[
                styles.attachedFileRow,
                idx === files.length - 1 && { marginBottom: 0 },
              ]}>
              <View
                style={
                  file.type === 'pdf' ? styles.fileIconPdf : styles.fileIconZip
                }>
                <Image
                  source={
                    file.type === 'pdf'
                      ? KIRIM_HASIL_KERJA_ASSETS.pdf
                      : KIRIM_HASIL_KERJA_ASSETS.folder
                  }
                  style={
                    file.type === 'pdf'
                      ? styles.fileAssetPdf
                      : styles.fileAssetZip
                  }
                  resizeMode="contain"
                />
              </View>

              <View style={styles.fileMeta}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {file.name}
                </Text>
                <Text style={styles.fileSubRow}>
                  {file.size} •{' '}
                  <Text style={styles.readyText}>Siap Dikirim</Text>
                </Text>
              </View>

              <TouchableOpacity
                style={styles.removeBtn}
                activeOpacity={0.7}
                onPress={() => handleRemoveFile(file.id)}>
                <Text style={styles.removeIcon}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* ==================== CARD 2: CATATAN UNTUK KLIEN ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.cardHeaderRow}>
            <Image
              source={KIRIM_HASIL_KERJA_ASSETS.document}
              style={styles.cardHeaderAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.cardHeaderTitle}>Catatan untuk Klien</Text>
          </View>

          <View style={styles.noteInputBox}>
            <TextInput
              style={styles.noteTextInput}
              multiline
              value={catatan}
              onChangeText={setCatatan}
              placeholder="Tulis catatan pengerjaan untuk klien..."
              placeholderTextColor="#64748B"
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>

      {/* ==================== BOTTOM BAR ==================== */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.submitButton}
          activeOpacity={0.85}
          onPress={handleSubmitReview}>
          <Image
            source={KIRIM_HASIL_KERJA_ASSETS.send}
            style={styles.submitButtonAssetIcon}
            resizeMode="contain"
          />
          <Text style={styles.submitButtonText}>Kirim untuk Ditinjau</Text>
        </TouchableOpacity>

        <View style={styles.bottomHelperRow}>
          <Image
            source={KIRIM_HASIL_KERJA_ASSETS.notification}
            style={styles.bottomHelperBellAsset}
            resizeMode="contain"
          />
          <Text style={styles.bottomHelperText}>
            Klien akan menerima notifikasi instan via POLAR Chat & Email
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // TOP BAR FORM
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 22 : 24,
    paddingBottom: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EFF6',
    gap: 14,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: '#0F172A',
  },
  topBarTitle: {
    fontSize: 19.5,
    fontWeight: '800',
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  // CARD SECTION FORM
  cardSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 15,
  },
  cardHeaderAssetIcon: {
    width: 21,
    height: 21,
    tintColor: '#1D4E6E',
  },
  cardHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 17.5,
    color: '#0F172A',
  },

  // DROPZONE
  uploadDropzone: {
    backgroundColor: '#EDF5FC',
    borderRadius: 15,
    paddingVertical: 26,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  cloudCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#9ED2F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
  },
  cloudAssetIcon: {
    width: 26,
    height: 26,
    tintColor: '#0F2942',
  },
  dropzoneTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
    marginBottom: 5,
  },
  dropzoneSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 14,
  },
  browsePill: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#DCE9F5',
  },
  browsePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#0F2942',
  },

  // BERKAS TERLAMPIR
  attachedLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: '#475569',
    marginBottom: 11,
  },
  attachedFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF5FC',
    borderRadius: 13,
    padding: 14,
    marginBottom: 11,
    gap: 12,
  },
  fileIconPdf: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileAssetPdf: {
    width: 21,
    height: 21,
    tintColor: '#DC2626',
  },
  fileIconZip: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileAssetZip: {
    width: 21,
    height: 21,
    tintColor: '#1D4ED8',
  },
  fileMeta: {
    flex: 1,
  },
  fileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
  },
  fileSubRow: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#64748B',
    marginTop: 3,
  },
  readyText: {
    fontFamily: 'Inter-SemiBold',
    color: '#286184',
  },
  removeBtn: {
    padding: 7,
  },
  removeIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#64748B',
  },

  // CATATAN UNTUK KLIEN
  noteInputBox: {
    backgroundColor: '#EDF5FC',
    borderRadius: 13,
    padding: 14,
    minHeight: 132,
  },
  noteTextInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 15.5,
    color: '#1E293B',
    lineHeight: 23,
    padding: 0,
  },

  // BOTTOM BAR FORM
  bottomBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 13,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#05263B',
    borderRadius: 13,
    paddingVertical: 16,
    gap: 9,
  },
  submitButtonAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#FFFFFF',
  },
  submitButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 17,
    color: '#FFFFFF',
  },
  bottomHelperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 9,
  },
  bottomHelperBellAsset: {
    width: 14,
    height: 14,
    tintColor: '#286184',
  },
  bottomHelperText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
  },

  // ==================== SUBMISSION SUCCESS STYLES ====================
  successTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 22 : 24,
    paddingBottom: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EFF6',
    gap: 14,
  },
  closeBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    color: '#0F172A',
  },
  successTopBarTitle: {
    fontSize: 19.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  successScrollContent: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 36,
    alignItems: 'center',
  },

  // HERO CHECK ICON
  heroIconWrapper: {
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    width: 106,
    height: 106,
    borderRadius: 53,
    backgroundColor: '#EEF6FC',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  middleRing: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerNavyCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#05263B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mintCheckRing: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#99F6E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mintCheckAsset: {
    width: 14,
    height: 14,
    tintColor: '#99F6E4',
  },
  floatingMintDot: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: '#81E6D9',
  },

  // STATUS BLUE PILL
  statusBluePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2EDF7',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 7,
    marginBottom: 13,
  },
  statusBlueDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#286184',
  },
  statusBluePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#1D4E6E',
  },

  successHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 8,
  },
  successSubheading: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 22,
  },

  // MITRA CARD
  mitraCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
    gap: 11,
  },
  mitraLogoBox: {
    width: 50,
    height: 50,
    borderRadius: 11,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  mitraLogoImg: {
    width: '100%',
    height: '100%',
  },
  mitraMeta: {
    flex: 1,
  },
  mitraNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  mitraName: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
    flexShrink: 1,
  },
  verifiedBadge: {
    width: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: '#286184',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBadgeAsset: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  mitraSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 18,
  },
  uatPill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  uatPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: '#1D4E6E',
  },

  // SUMMARY CARD
  summaryCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
  },
  summaryHeaderBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EDF5FC',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 11,
    marginBottom: 15,
  },
  summaryHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  summaryHeaderAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#0F2942',
  },
  summaryHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
  },
  summaryIdText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    color: '#286184',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  summaryRowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 13,
  },
  summaryLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14.5,
    color: '#64748B',
  },
  summaryValueBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
    textAlign: 'right',
  },
  timeRightCol: {
    alignItems: 'flex-end',
  },
  timeInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  timeClockAsset: {
    width: 14,
    height: 14,
    tintColor: '#0F2942',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 13,
  },
  summaryFileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },
  fileCountBlue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#286184',
  },
  fileBadgePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF5FC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
    marginBottom: 9,
  },
  fileBadgeAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#286184',
    marginRight: 7,
  },
  fileBadgeName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#0F172A',
  },
  fileBadgeSize: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#64748B',
  },

  // REVIEW WINDOW CARD
  reviewWindowCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E8F2FC',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#D4E6F7',
    marginBottom: 22,
    gap: 12,
  },
  hourglassCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D6E8F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  hourglassAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#286184',
  },
  reviewWindowContent: {
    flex: 1,
  },
  reviewWindowTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 7,
  },
  reviewWindowTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
    flexShrink: 1,
  },
  durationBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 7,
  },
  durationBadgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#286184',
  },
  reviewWindowDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#334155',
    lineHeight: 21,
  },
  reviewWindowBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },

  // ACTION BUTTONS
  primaryBackDetailBtn: {
    width: '100%',
    backgroundColor: '#05263B',
    borderRadius: 13,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
  },
  primaryBackDetailText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16.5,
    color: '#FFFFFF',
  },
  secondaryChatBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDF5FC',
    borderRadius: 13,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: '#D6E6F4',
    gap: 9,
  },
  secondaryChatAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#0F2942',
  },
  secondaryChatText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F2942',
  },
});