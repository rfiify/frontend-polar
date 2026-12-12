import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  StatusBar,
  Alert,
  ImageSourcePropType,
} from 'react-native';

export const TAMBAH_PORTOFOLIO_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  thumbSmartFarming: require('../assets/Mahasiswa/portfolio-smart-farming.png'),
  thumbUiuxTani: require('../assets/Mahasiswa/portfolio-uiux-tani.png'),
  camera: require('../assets/Mahasiswa/camera.png'),
  imageGallery: require('../assets/Mahasiswa/image-gallery.png'),
  upload: require('../assets/Mahasiswa/upload.png'),
  link: require('../assets/Mahasiswa/link.png'),
  vidio: require('../assets/Mahasiswa/vidio.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  document: require('../assets/Mahasiswa/document.png'),
  eyeOpen: require('../assets/Mahasiswa/eye-open.png'),
  externalLink: require('../assets/Mahasiswa/external-link.png'),
  checkCircle: require('../assets/Mahasiswa/checkb.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

export default function TambahPortofolioMahasiswaScreen({ navigation }: Props) {
  const [videoLink, setVideoLink] = useState('');
  const [cvMode, setCvMode] = useState<'siakad' | 'custom'>('siakad');
  const [customCvName, setCustomCvName] = useState<string | null>(null);
  const [repoLink, setRepoLink] = useState(
    'https://github.com/rayhan-pratama/iot-sm',
  );
  const [demoLink, setDemoLink] = useState(
    'https://greenhouse-polinela.web.id',
  );
  const [projectTitle, setProjectTitle] = useState(
    'Sistem Monitoring IoT Smart Greenhouse Poli',
  );
  const [category, setCategory] = useState('IoT & Hardware');
  const [roleTitle, setRoleTitle] = useState(
    'Lead Frontend Developer & IoT Integrator',
  );
  const [description, setDescription] = useState(
    'Sistem kendali otomatis mikroklimat rumah kaca hidroponik berbasis ESP32 dan dashboard Web Realtime. Menghemat konsumsi air hingga 35% dan teruji pada Teaching Factory Agribisnis Kampus Polinela.',
  );

  const handleSave = () => {
    if (!projectTitle.trim()) {
      Alert.alert('Validasi', 'Judul karya wajib diisi.');
      return;
    }
    navigation?.navigate('StatusPengajuanPortofolioMahasiswa', {
      mode: 'add',
      title: projectTitle,
      role: roleTitle,
      category: category.toUpperCase(),
      charCount: description.length,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={TAMBAH_PORTOFOLIO_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Tambah Portofolio</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Step 1: Foto / Video */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.numberBadge}>
              <Text style={styles.numberBadgeText}>1</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Foto / Video</Text>
              <Text style={styles.sectionSub}>
                Unggah dokumentasi visual, tangkapan layar, atau video demo
                hasil karya
              </Text>
            </View>
          </View>

          <View style={styles.mediaThumbRow}>
            <View style={styles.mediaThumbCol}>
              <View style={styles.mediaThumbCard}>
                <Image
                  source={TAMBAH_PORTOFOLIO_ASSETS.thumbSmartFarming}
                  style={styles.mediaThumbImg}
                  resizeMode="cover"
                />
                <View style={styles.coverBadgeDark}>
                  <Text style={styles.coverBadgeText}>Cover</Text>
                </View>
              </View>
              <Text style={styles.mediaThumbCaption}>Foto Utama</Text>
            </View>

            <View style={styles.mediaThumbCol}>
              <View style={styles.mediaThumbCard}>
                <Image
                  source={TAMBAH_PORTOFOLIO_ASSETS.thumbUiuxTani}
                  style={styles.mediaThumbImg}
                  resizeMode="cover"
                />
                <View style={styles.coverBadgeSlate}>
                  <Text style={styles.coverBadgeText}>Screen</Text>
                </View>
              </View>
              <Text style={styles.mediaThumbCaption}>Sistem UI</Text>
            </View>

            <View style={styles.mediaThumbCol}>
              <TouchableOpacity
                style={styles.addThumbCard}
                activeOpacity={0.8}
                onPress={() =>
                  Alert.alert('Tambah Media', 'Pilih foto atau video tambahan.')
                }>
                <View style={styles.addThumbIconCircle}>
                  <Image
                    source={TAMBAH_PORTOFOLIO_ASSETS.camera}
                    style={styles.addThumbAsset}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.addThumbText}>+ Tambah</Text>
              </TouchableOpacity>
              <Text style={styles.mediaThumbCaption}>Video / Foto</Text>
            </View>
          </View>

          <View style={styles.uploadDropzone}>
            <View style={styles.dropzoneCircle}>
              <Image
                source={TAMBAH_PORTOFOLIO_ASSETS.imageGallery}
                style={styles.dropzoneCircleAsset}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.dropzoneTitle}>
              + Unggah Foto atau Video Demo
            </Text>
            <Text style={styles.dropzoneSub}>
              Format JPG, PNG, atau MP4 (Maksimal 50 MB)
            </Text>

            <TouchableOpacity
              style={styles.pickMediaBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert('Pilih Berkas Media', 'Membuka galeri perangkat...')
              }>
              <Image
                source={TAMBAH_PORTOFOLIO_ASSETS.upload}
                style={styles.pickMediaAsset}
                resizeMode="contain"
              />
              <Text style={styles.pickMediaText}>Pilih Berkas Media</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inlineLabelRow}>
            <Image
              source={TAMBAH_PORTOFOLIO_ASSETS.link}
              style={styles.miniLabelAsset}
              resizeMode="contain"
            />
            <Text style={styles.fieldLabel}>
              Atau Tautan Video Demo (YouTube / Google Drive)
            </Text>
          </View>

          <View style={styles.inputBox}>
            <Image
              source={TAMBAH_PORTOFOLIO_ASSETS.vidio}
              style={styles.inputLeadAsset}
              resizeMode="contain"
            />
            <TextInput
              style={styles.textInput}
              placeholder="https://youtube.com/watch?v=... atau link"
              placeholderTextColor="#94A3B8"
              value={videoLink}
              onChangeText={setVideoLink}
            />
          </View>
        </View>

        {/* Step 2: Curriculum Vitae (CV) */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.numberBadge}>
              <Text style={styles.numberBadgeText}>2</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Curriculum Vitae (CV)</Text>
              <Text style={styles.sectionSub}>
                Sertakan CV terbaru untuk melengkapi portofolio
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.radioCard,
              cvMode === 'siakad' && styles.radioCardActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setCvMode('siakad')}>
            <View style={styles.radioTopRow}>
              <View
                style={[
                  styles.radioOuter,
                  cvMode === 'siakad' && styles.radioOuterActive,
                ]}>
                {cvMode === 'siakad' && <View style={styles.radioInner} />}
              </View>

              <Text style={styles.radioTitle} numberOfLines={1}>
                CV Terverifikasi SIAKAD
              </Text>

              <View style={styles.verifiedGreenPill}>
                <Image
                  source={TAMBAH_PORTOFOLIO_ASSETS.checkbox}
                  style={styles.verifiedCheckAsset}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedGreenText}>Terverifikasi</Text>
              </View>
            </View>

            <View style={styles.radioBodyIndent}>
              <View style={styles.pdfInlineRow}>
                <Image
                  source={TAMBAH_PORTOFOLIO_ASSETS.document}
                  style={styles.pdfSmallRedAsset}
                  resizeMode="contain"
                />
                <Text style={styles.pdfInlineName} numberOfLines={1}>
                  CV_Rayhan_Pratama_2025.pdf • 1.4 MB
                </Text>
              </View>

              <View style={styles.previewMetaRow}>
                <TouchableOpacity
                  style={styles.previewCvBtn}
                  activeOpacity={0.8}
                  onPress={() =>
                    Alert.alert(
                      'Preview CV',
                      'Menampilkan CV_Rayhan_Pratama_2025.pdf',
                    )
                  }>
                  <Image
                    source={TAMBAH_PORTOFOLIO_ASSETS.eyeOpen}
                    style={styles.previewCvAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.previewCvText}>Preview CV</Text>
                </TouchableOpacity>

                <Text style={styles.syncDateText}>
                  Sinkron per 12 Feb 2025
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.radioCard,
              cvMode === 'custom' && styles.radioCardActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setCvMode('custom')}>
            <View style={styles.radioTopRow}>
              <View
                style={[
                  styles.radioOuter,
                  cvMode === 'custom' && styles.radioOuterActive,
                ]}>
                {cvMode === 'custom' && <View style={styles.radioInner} />}
              </View>

              <Text style={styles.radioTitle}>
                Unggah Berkas CV Baru /{'\n'}Khusus Proyek Ini
              </Text>

              <Text style={styles.formatHintText}>Format{'\n'}PDF</Text>
            </View>

            <View style={styles.radioBodyIndent}>
              <Text style={styles.radioDesc}>
                Maksimal 10 MB, khusus untuk kebutuhan spesifikasi portofolio
                ini.
              </Text>

              <View style={styles.pickPdfRow}>
                <TouchableOpacity
                  style={styles.pickPdfBlueBtn}
                  activeOpacity={0.8}
                  onPress={() => {
                    setCvMode('custom');
                    setCustomCvName('CV_Khusus_Proyek.pdf');
                  }}>
                  <Image
                    source={TAMBAH_PORTOFOLIO_ASSETS.upload}
                    style={styles.pickPdfBlueAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.pickPdfBlueText}>Pilih File PDF</Text>
                </TouchableOpacity>

                <Text style={styles.noFileText} numberOfLines={1}>
                  {customCvName || 'Belum ada file dipilih'}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Step 3: Karya */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.numberBadge}>
              <Text style={styles.numberBadgeText}>3</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Karya</Text>
              <Text style={styles.sectionSub}>
                Lampirkan bukti luaran karya, tautan publik, atau arsip
                kode/prototipe
              </Text>
            </View>
          </View>

          <View style={styles.fieldHeaderSplit}>
            <View style={styles.inlineLabelRow}>
              <Text style={styles.codeBracketIcon}>{'<>'}</Text>
              <Text style={styles.fieldLabel}>
                Tautan Repositori (GitHub / GitLab)
              </Text>
            </View>
            <Text style={styles.optionalTag}>Opsional</Text>
          </View>

          <View style={styles.inputBox}>
            <Image
              source={TAMBAH_PORTOFOLIO_ASSETS.link}
              style={styles.inputLeadAsset}
              resizeMode="contain"
            />
            <TextInput
              style={styles.textInput}
              value={repoLink}
              onChangeText={setRepoLink}
              placeholder="https://github.com/..."
              placeholderTextColor="#94A3B8"
            />
          </View>

          <View style={[styles.fieldHeaderSplit, { marginTop: 16 }]}>
            <View style={styles.inlineLabelRow}>
              <Image
                source={TAMBAH_PORTOFOLIO_ASSETS.externalLink}
                style={styles.miniLabelAsset}
                resizeMode="contain"
              />
              <Text style={styles.fieldLabel}>
                Tautan Live Demo / Prototipe (Figma /{'\n'}Web Live)
              </Text>
            </View>
            <Text style={styles.optionalTag}>Opsional</Text>
          </View>

          <View style={styles.inputBox}>
            <Image
              source={TAMBAH_PORTOFOLIO_ASSETS.externalLink}
              style={styles.inputLeadAsset}
              resizeMode="contain"
            />
            <TextInput
              style={styles.textInput}
              value={demoLink}
              onChangeText={setDemoLink}
              placeholder="https://..."
              placeholderTextColor="#94A3B8"
            />
          </View>

          <View style={[styles.fieldHeaderSplit, { marginTop: 16 }]}>
            <View style={styles.inlineLabelRow}>
              <Image
                source={TAMBAH_PORTOFOLIO_ASSETS.document}
                style={styles.miniLabelAsset}
                resizeMode="contain"
              />
              <Text style={styles.fieldLabel}>
                Unggah Berkas Luaran / Laporan{'\n'}Proyek
              </Text>
            </View>
            <Text style={styles.formatHintText}>ZIP, PDF,{'\n'}APK</Text>
          </View>

          <View style={styles.archiveFileCard}>
            <View style={styles.archiveSquareIcon}>
              <Image
                source={TAMBAH_PORTOFOLIO_ASSETS.document}
                style={styles.archiveSquareAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.archiveFileName} numberOfLines={1}>
                Laporan_Akhir_TI...
              </Text>
              <Text style={styles.archiveFileMeta}>
                Arsip Laporan &{'\n'}Source Code •{'\n'}18.2 MB
              </Text>
            </View>

            <TouchableOpacity
              style={styles.pickDocBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Pilih Dokumen',
                  'Pilih file ZIP, PDF, atau APK luaran proyek.',
                )
              }>
              <Image
                source={TAMBAH_PORTOFOLIO_ASSETS.upload}
                style={styles.pickDocAsset}
                resizeMode="contain"
              />
              <Text style={styles.pickDocText}>Pilih Dokumen</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Step 4: Deskripsi */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.numberBadge}>
              <Text style={styles.numberBadgeText}>4</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Deskripsi</Text>
              <Text style={styles.sectionSub}>
                Jelaskan rincian dan latar belakang karya secara jelas
              </Text>
            </View>
          </View>

          <View style={styles.fieldHeaderSplit}>
            <Text style={styles.fieldLabel}>
              Judul Karya <Text style={styles.requiredStar}>*</Text>
            </Text>
            <Text style={styles.optionalTag}>Wajib</Text>
          </View>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.textInput}
              value={projectTitle}
              onChangeText={setProjectTitle}
              placeholder="Masukkan judul karya"
              placeholderTextColor="#94A3B8"
            />
          </View>

          <View style={[styles.fieldHeaderSplit, { marginTop: 16 }]}>
            <Text style={styles.fieldLabel}>
              Kategori Karya <Text style={styles.requiredStar}>*</Text>
            </Text>
          </View>
          <TouchableOpacity
            style={styles.dropdownBox}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert('Pilih Kategori Karya', 'Kategori dipilih', [
                {
                  text: 'IoT & Hardware',
                  onPress: () => setCategory('IoT & Hardware'),
                },
                {
                  text: 'Desain UI/UX',
                  onPress: () => setCategory('Desain UI/UX'),
                },
                {
                  text: 'Web & Mobile App',
                  onPress: () => setCategory('Web & Mobile App'),
                },
              ])
            }>
            <Text style={styles.dropdownText}>{category}</Text>
            <Text style={styles.dropdownChevron}>⌄</Text>
          </TouchableOpacity>

          <View style={[styles.fieldHeaderSplit, { marginTop: 16 }]}>
            <Text style={styles.fieldLabel}>
              Peran Anda dalam Karya <Text style={styles.requiredStar}>*</Text>
            </Text>
            <Text style={styles.optionalTag}>Wajib</Text>
          </View>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.textInput}
              value={roleTitle}
              onChangeText={setRoleTitle}
              placeholder="Contoh: Lead Frontend Developer"
              placeholderTextColor="#94A3B8"
            />
          </View>

          <View style={[styles.fieldHeaderSplit, { marginTop: 16 }]}>
            <Text style={styles.fieldLabel}>
              Deskripsi Lengkap Karya <Text style={styles.requiredStar}>*</Text>
            </Text>
            <Text style={styles.charCountText}>
              {description.length}/500 karakter
            </Text>
          </View>
          <View style={styles.textAreaBox}>
            <TextInput
              style={styles.textAreaInput}
              value={description}
              onChangeText={setDescription}
              maxLength={500}
              multiline
              textAlignVertical="top"
              placeholder="Tuliskan latar belakang dan hasil karya..."
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>

        {/* Bottom Action Bar (ikut di-scroll sampai paling bawah) */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.cancelButton}
            activeOpacity={0.8}
            onPress={() => navigation?.goBack()}>
            <Text style={styles.cancelButtonText}>Batal</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.saveButton}
            activeOpacity={0.85}
            onPress={handleSave}>
            <Image
              source={TAMBAH_PORTOFOLIO_ASSETS.checkCircle}
              style={styles.saveButtonAsset}
              resizeMode="contain"
            />
            <Text style={styles.saveButtonText}>Simpan Portofolio</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9FC',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 13 : 15,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 13,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 22,
    height: 22,
    tintColor: '#0F172A',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.25,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 17,
    marginBottom: 16,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  numberBadge: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  numberBadgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
  },
  sectionSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
    marginTop: 3,
  },

  mediaThumbRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  mediaThumbCol: {
    flex: 1,
    alignItems: 'center',
  },
  mediaThumbCard: {
    width: '100%',
    height: 100,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    position: 'relative',
  },
  mediaThumbImg: {
    width: '100%',
    height: '100%',
  },
  coverBadgeDark: {
    position: 'absolute',
    top: 7,
    left: 7,
    backgroundColor: 'rgba(15, 23, 42, 0.84)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  coverBadgeSlate: {
    position: 'absolute',
    top: 7,
    left: 7,
    backgroundColor: 'rgba(30, 58, 82, 0.88)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  coverBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  addThumbCard: {
    width: '100%',
    height: 100,
    borderRadius: 15,
    backgroundColor: '#F3F7FB',
    borderWidth: 1.4,
    borderColor: '#C5D5E6',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  addThumbIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addThumbAsset: {
    width: 16,
    height: 16,
    tintColor: '#06263D',
  },
  addThumbText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D4E6E',
  },
  mediaThumbCaption: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    marginTop: 6,
  },

  uploadDropzone: {
    backgroundColor: '#F3F7FB',
    borderRadius: 17,
    borderWidth: 1.4,
    borderColor: '#C5D5E6',
    borderStyle: 'dashed',
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  dropzoneCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
  },
  dropzoneCircleAsset: {
    width: 22,
    height: 22,
    tintColor: '#FFFFFF',
  },
  dropzoneTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  dropzoneSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    marginBottom: 14,
  },
  pickMediaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
    gap: 8,
  },
  pickMediaAsset: {
    width: 15,
    height: 15,
    tintColor: '#06263D',
  },
  pickMediaText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#06263D',
  },

  inlineLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flex: 1,
  },
  miniLabelAsset: {
    width: 15,
    height: 15,
    tintColor: '#1D70B8',
  },
  codeBracketIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#1D70B8',
  },
  fieldLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 20,
  },
  requiredStar: {
    color: '#DC2626',
  },
  fieldHeaderSplit: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  optionalTag: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#94A3B8',
  },
  charCountText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#94A3B8',
  },
  formatHintText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'right',
    lineHeight: 16,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    gap: 10,
    marginTop: 6,
  },
  inputLeadAsset: {
    width: 17,
    height: 17,
    tintColor: '#64748B',
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 14.5,
    color: '#0F172A',
    paddingVertical: 0,
  },

  radioCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 15,
    marginBottom: 12,
  },
  radioCardActive: {
    backgroundColor: '#F3F7FB',
    borderColor: '#DCE9F7',
  },
  radioTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  radioOuter: {
    width: 21,
    height: 21,
    borderRadius: 10.5,
    borderWidth: 1.6,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  radioOuterActive: {
    borderColor: '#06263D',
  },
  radioInner: {
    width: 10.5,
    height: 10.5,
    borderRadius: 5.25,
    backgroundColor: '#06263D',
  },
  radioTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    flex: 1,
    lineHeight: 20.5,
  },
  verifiedGreenPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#065F46',
    paddingHorizontal: 10,
    paddingVertical: 4.5,
    borderRadius: 12,
    gap: 5,
  },
  verifiedCheckAsset: {
    width: 11,
    height: 11,
    tintColor: '#FFFFFF',
  },
  verifiedGreenText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  radioBodyIndent: {
    paddingLeft: 31,
    marginTop: 8,
  },
  pdfInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 10,
  },
  pdfSmallRedAsset: {
    width: 15,
    height: 15,
    tintColor: '#DC2626',
  },
  pdfInlineName: {
    fontFamily: 'Inter-Medium',
    fontSize: 13.5,
    color: '#334155',
    flex: 1,
  },
  previewMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  previewCvBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 6,
  },
  previewCvAsset: {
    width: 14,
    height: 14,
    tintColor: '#06263D',
  },
  previewCvText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#06263D',
  },
  syncDateText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  radioDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18.5,
    marginBottom: 12,
  },
  pickPdfRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pickPdfBlueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0369A1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 9,
    gap: 7,
  },
  pickPdfBlueAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  pickPdfBlueText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  noFileText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#94A3B8',
    fontStyle: 'italic',
    flex: 1,
  },

  archiveFileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 15,
    padding: 13,
    gap: 11,
  },
  archiveSquareIcon: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  archiveSquareAsset: {
    width: 20,
    height: 20,
    tintColor: '#1D70B8',
  },
  archiveFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  archiveFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16.5,
    marginTop: 2,
  },
  pickDocBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 9,
    gap: 6,
  },
  pickDocAsset: {
    width: 14,
    height: 14,
    tintColor: '#06263D',
  },
  pickDocText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#06263D',
  },

  dropdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginTop: 6,
  },
  dropdownText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  dropdownChevron: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#64748B',
  },
  textAreaBox: {
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    padding: 15,
    minHeight: 140,
    marginTop: 6,
  },
  textAreaInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 14.5,
    color: '#0F172A',
    lineHeight: 21.5,
    padding: 0,
  },

  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginTop: 4,
    gap: 11,
  },
  cancelButton: {
    flex: 0.34,
    height: 54,
    borderRadius: 15,
    backgroundColor: '#EBF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
  },
  saveButton: {
    flex: 0.66,
    height: 54,
    borderRadius: 15,
    backgroundColor: '#06263D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  saveButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});