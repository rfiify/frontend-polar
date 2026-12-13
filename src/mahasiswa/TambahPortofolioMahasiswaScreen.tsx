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
} from 'react-native';
import { gigsApi } from '../services/gigs.api';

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

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = async () => {
    if (isSubmitting) return;
    if (!projectTitle.trim()) {
      Alert.alert('Validasi', 'Judul karya wajib diisi.');
      return;
    }
    try {
      setIsSubmitting(true);
      const res = await gigsApi.create({
        title: projectTitle.trim(),
        description: description.trim() || projectTitle.trim(),
        category: category.trim(),
        price: 500000,
      });
      navigation?.navigate('StatusPengajuanPortofolioMahasiswa', {
        mode: 'add',
        gigId: res?.data?.id,
        title: projectTitle,
        role: roleTitle,
        category: category.toUpperCase(),
        charCount: description.length,
      });
    } catch (err: any) {
      Alert.alert('Gagal Menyimpan', err?.message || 'Tidak dapat menyimpan portofolio.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Tambah Portofolio</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.sectionBlock}>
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
                  source={require('../assets/Mahasiswa/portfolio-smart-farming.png')}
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
                  source={require('../assets/Mahasiswa/portfolio-uiux-tani.png')}
                  style={styles.mediaThumbImg}
                  resizeMode="cover"
                />
                <View style={styles.coverBadgeTeal}>
                  <Text style={styles.coverBadgeText}>Sistem UI</Text>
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
                <Image
                  source={require('../assets/Mahasiswa/image-gallery.png')}
                  style={styles.addThumbAsset}
                  resizeMode="contain"
                />
                <Text style={styles.addThumbText}>+ Tambah</Text>
              </TouchableOpacity>
              <Text style={styles.mediaThumbCaption}>Video / Foto</Text>
            </View>
          </View>

          <View style={styles.uploadDropzone}>
            <View style={styles.dropzoneCircle}>
              <Image
                source={require('../assets/Mahasiswa/image-gallery.png')}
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
                source={require('../assets/Mahasiswa/upload.png')}
                style={styles.pickMediaAsset}
                resizeMode="contain"
              />
              <Text style={styles.pickMediaText}>Pilih Berkas Media</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inlineLabelRow}>
            <Image
              source={require('../assets/Mahasiswa/link.png')}
              style={styles.miniLabelAsset}
              resizeMode="contain"
            />
            <Text style={styles.fieldLabel}>
              Atau Tautan Video Demo (YouTube / Google Drive)
            </Text>
          </View>

          <View style={styles.inputBox}>
            <Image
              source={require('../assets/Mahasiswa/vidio.png')}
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

        <View style={styles.sectionDivider} />

        <View style={styles.sectionBlock}>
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
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.verifiedCheckAsset}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedGreenText}>Terverifikasi</Text>
              </View>
            </View>

            <View style={styles.radioBodyIndent}>
              <View style={styles.pdfInlineRow}>
                <Image
                  source={require('../assets/Mahasiswa/document.png')}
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
                    source={require('../assets/Mahasiswa/eye-open.png')}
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
                  style={styles.pickPdfDarkBtn}
                  activeOpacity={0.8}
                  onPress={() => {
                    setCvMode('custom');
                    setCustomCvName('CV_Khusus_Proyek.pdf');
                  }}>
                  <Image
                    source={require('../assets/Mahasiswa/upload.png')}
                    style={styles.pickPdfDarkAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.pickPdfDarkText}>Pilih File PDF</Text>
                </TouchableOpacity>

                <Text style={styles.noFileText} numberOfLines={1}>
                  {customCvName || 'Belum ada file dipilih'}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionDivider} />

        <View style={styles.sectionBlock}>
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
              source={require('../assets/Mahasiswa/link.png')}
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

          <View style={[styles.fieldHeaderSplit, { marginTop: 14 }]}>
            <View style={styles.inlineLabelRow}>
              <Image
                source={require('../assets/Mahasiswa/external-link.png')}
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
              source={require('../assets/Mahasiswa/external-link.png')}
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

          <View style={[styles.fieldHeaderSplit, { marginTop: 14 }]}>
            <View style={styles.inlineLabelRow}>
              <Image
                source={require('../assets/Mahasiswa/document.png')}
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
                source={require('../assets/Mahasiswa/document.png')}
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
                source={require('../assets/Mahasiswa/upload.png')}
                style={styles.pickDocAsset}
                resizeMode="contain"
              />
              <Text style={styles.pickDocText}>Pilih Dokumen</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionDivider} />

        <View style={styles.sectionBlock}>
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

          <View style={[styles.fieldHeaderSplit, { marginTop: 14 }]}>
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

          <View style={[styles.fieldHeaderSplit, { marginTop: 14 }]}>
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

          <View style={[styles.fieldHeaderSplit, { marginTop: 14 }]}>
            <Text style={styles.fieldLabel}>
              Deskripsi Lengkap Karya <Text style={styles.requiredStar}>*</Text>
            </Text>
            <Text style={styles.optionalTag}>Min. 50 Karakter</Text>
          </View>
          <View style={styles.textAreaBox}>
            <TextInput
              style={styles.textAreaInput}
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
              placeholder="Tuliskan latar belakang dan hasil karya..."
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>
      </ScrollView>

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
            source={require('../assets/Mahasiswa/shield-check.png')}
            style={styles.saveButtonAsset}
            resizeMode="contain"
          />
          <Text style={styles.saveButtonText}>Simpan Portofolio</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 14,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },

  sectionBlock: {
    marginBottom: 4,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 14,
  },
  numberBadge: {
    width: 24,
    height: 24,
    borderRadius: 7,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  numberBadgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  sectionSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 16,
    marginTop: 2,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 20,
  },

  mediaThumbRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  mediaThumbCol: {
    flex: 1,
    alignItems: 'center',
  },
  mediaThumbCard: {
    width: '100%',
    height: 82,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    position: 'relative',
  },
  mediaThumbImg: {
    width: '100%',
    height: '100%',
  },
  coverBadgeDark: {
    position: 'absolute',
    top: 5,
    left: 5,
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  coverBadgeTeal: {
    position: 'absolute',
    top: 5,
    left: 5,
    backgroundColor: '#1E5B7A',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  coverBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 8.5,
    color: '#FFFFFF',
  },
  addThumbCard: {
    width: '100%',
    height: 82,
    borderRadius: 12,
    backgroundColor: '#F4F8FC',
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addThumbAsset: {
    width: 18,
    height: 18,
    tintColor: '#286184',
  },
  addThumbText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#286184',
  },
  mediaThumbCaption: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#475569',
    marginTop: 5,
  },

  uploadDropzone: {
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  dropzoneCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  dropzoneCircleAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  dropzoneTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
    marginBottom: 3,
  },
  dropzoneSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginBottom: 12,
  },
  pickMediaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 9,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
  },
  pickMediaAsset: {
    width: 13,
    height: 13,
    tintColor: '#0A2942',
  },
  pickMediaText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0A2942',
  },

  inlineLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
    flex: 1,
  },
  miniLabelAsset: {
    width: 12,
    height: 12,
    tintColor: '#286184',
  },
  codeBracketIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#286184',
  },
  fieldLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0F172A',
  },
  requiredStar: {
    color: '#DC2626',
  },
  fieldHeaderSplit: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 6,
  },
  optionalTag: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#94A3B8',
  },
  formatHintText: {
    fontFamily: 'Inter-Regular',
    fontSize: 9.5,
    color: '#94A3B8',
    textAlign: 'right',
    lineHeight: 12.5,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  inputLeadAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#0F172A',
    paddingVertical: 0,
  },

  radioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    marginBottom: 12,
  },
  radioCardActive: {
    backgroundColor: '#F4F8FC',
    borderColor: '#BFD8EE',
  },
  radioTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  radioOuterActive: {
    borderColor: '#0A2942',
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#0A2942',
  },
  radioTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    flex: 1,
    lineHeight: 17,
  },
  verifiedGreenPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  verifiedCheckAsset: {
    width: 9,
    height: 9,
    tintColor: '#FFFFFF',
  },
  verifiedGreenText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#FFFFFF',
  },
  radioBodyIndent: {
    paddingLeft: 27,
    marginTop: 6,
  },
  pdfInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  pdfSmallRedAsset: {
    width: 13,
    height: 13,
    tintColor: '#DC2626',
  },
  pdfInlineName: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#334155',
    flex: 1,
  },
  previewMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  previewCvBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 4,
    gap: 5,
  },
  previewCvAsset: {
    width: 11,
    height: 11,
    tintColor: '#0A2942',
  },
  previewCvText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0A2942',
  },
  syncDateText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
  radioDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    lineHeight: 15.5,
    marginBottom: 10,
  },
  pickPdfRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pickPdfDarkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 5,
  },
  pickPdfDarkAsset: {
    width: 12,
    height: 12,
    tintColor: '#FFFFFF',
  },
  pickPdfDarkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#FFFFFF',
  },
  noFileText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#94A3B8',
    fontStyle: 'italic',
    flex: 1,
  },

  archiveFileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 11,
    gap: 10,
  },
  archiveSquareIcon: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  archiveSquareAsset: {
    width: 17,
    height: 17,
    tintColor: '#286184',
  },
  archiveFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0F172A',
  },
  archiveFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    lineHeight: 13.5,
    marginTop: 2,
  },
  pickDocBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 5,
  },
  pickDocAsset: {
    width: 12,
    height: 12,
    tintColor: '#0A2942',
  },
  pickDocText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0A2942',
  },

  dropdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F8FC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 44,
  },
  dropdownText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#0F172A',
  },
  dropdownChevron: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#64748B',
  },
  textAreaBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    minHeight: 104,
  },
  textAreaInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#0F172A',
    lineHeight: 18,
    padding: 0,
  },

  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 10,
  },
  cancelButton: {
    flex: 0.36,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: '#475569',
  },
  saveButton: {
    flex: 0.64,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#0A2942',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  saveButtonAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  saveButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#FFFFFF',
  },
});