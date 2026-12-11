import { pick, types } from '@react-native-documents/picker';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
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

const ASSETS: Record<string, ImageSourcePropType> = {
  briefcase: require('../assets/klien/laporan/iconBriefcase.png'),
  alertTriangle: require('../assets/klien/laporan/iconAlertTriangle.png'),
  docChip: require('../assets/klien/laporan/iconDoc.png'),
  imageChip: require('../assets/klien/laporan/iconImage.png'),
  uploadCloud: require('../assets/klien/laporan/iconUploadCloud.png'),
  closeX: require('../assets/klien/laporan/iconClose.png'),
  sendPlane: require('../assets/klien/laporan/iconSend.png'),
  headsetDark: require('../assets/klien/laporan/iconHeadset.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0D2C42',
  blueAccent: '#1B689B',
  blueSoft: '#EEF6FC',
  blueBadgeBg: '#C7E7FC',
  blueBadgeText: '#175D8B',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  textMuted: '#8696A2',
  border: '#E5ECF1',
  blueBorder: '#97C8EC',
};

export type IssueCategory = {
  id: string;
  title: string;
  desc: string;
};

export const ISSUE_CATEGORIES: IssueCategory[] = [
  {
    id: 'deadline',
    title: 'Keterlambatan Pengerjaan & Deadlock',
    desc: 'Mahasiswa tidak menyerahkan deliverable melewati deadline SPK tanpa kejelasan.',
  },
  {
    id: 'quality',
    title: 'Kualitas Tidak Sesuai Brief / SPK',
    desc: 'Revisi berulang tanpa perbaikan nyata atau melanggar kesepakatan spesifikasi teknis.',
  },
  {
    id: 'communication',
    title: 'Kendala Komunikasi / Tidak Responsif',
    desc: 'Freelancer tidak merespons saluran komunikasi resmi > 3 hari kerja berturut-turut.',
  },
  {
    id: 'refund',
    title: 'Permintaan Pembatalan & Pengembalian Dana',
    desc: 'Penghentian kontrak sepihak atau kegagalan penyelesaian total seluruh tonggak capaian.',
  },
  {
    id: 'other',
    title: 'Lainnya',
    desc: 'Masalah etika, orisinalitas/plagiarisme karya, atau kendala non-teknis lainnya.',
  },
];

export type AttachmentItem = {
  id: string;
  name: string;
  meta: string;
  uri?: string;
};

const formatFileMeta = (bytes?: number | null) => {
  if (!bytes || bytes <= 0) {
    return 'Siap dilampirkan';
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1)} MB • Siap dilampirkan`;
  }
  const kb = Math.max(1, Math.round(bytes / 1024));
  return `${kb} KB • Siap dilampirkan`;
};

export default function KlienBuatLaporanScreen({ navigation, route }: any) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    route?.params?.initialCategory ?? 'deadline',
  );
  const [chronology, setChronology] = useState<string>(
    route?.params?.initialChronology ?? '',
  );
  const [attachments, setAttachments] = useState<AttachmentItem[]>(
    route?.params?.initialAttachments ?? [
      {
        id: '1',
        name: 'chat_screenshot_milestone2.png',
        meta: '1.8 MB • Siap dilampirkan',
      },
      {
        id: '2',
        name: 'spk_kesepakatan_krakatau.pdf',
        meta: '2.4 MB • Siap dilampirkan',
      },
    ],
  );

  const handleBack = () => {
    if (navigation?.canGoBack && navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation?.navigate?.('KlienLaporan');
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(item => item.id !== id));
  };

  const handlePickFile = async () => {
    if (attachments.length >= 5) {
      Alert.alert('Batas Lampiran', 'Maksimal 5 lampiran bukti dokumen.');
      return;
    }

    try {
      const pickedFiles = await pick({
        type: [types.pdf, types.images, types.zip],
        allowMultiSelection: true,
      });

      if (!pickedFiles || pickedFiles.length === 0) {
        return;
      }

      const remaining = 5 - attachments.length;
      const newItems: AttachmentItem[] = pickedFiles
        .slice(0, remaining)
        .map((file, index) => ({
          id: `${Date.now()}_${index}`,
          name: file.name || `bukti_lampiran_${attachments.length + index + 1}`,
          meta: formatFileMeta(file.size),
          uri: file.uri,
        }));

      setAttachments(prev => [...prev, ...newItems]);

      if (pickedFiles.length > remaining) {
        Alert.alert(
          'Batas Maksimal 5 File',
          `Hanya ${remaining} berkas yang ditambahkan.`,
        );
      }
    } catch (err: any) {
      if (
        err?.code === 'OPERATION_CANCELED' ||
        err?.message?.toLowerCase?.().includes('cancel')
      ) {
        return;
      }
      Alert.alert(
        'Gagal Memilih Berkas',
        'Tidak dapat membuka pemilih berkas di perangkat ini.',
      );
    }
  };

  const handleSubmitReport = () => {
    const chosenTitle =
      ISSUE_CATEGORIES.find(c => c.id === selectedCategory)?.title ||
      'Keterlambatan Pengerjaan & Deadlock';

    navigation?.navigate?.('KlienStatusLaporan', {
      categoryTitle: chosenTitle,
      chronology: chronology.trim(),
      attachments,
    });
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      <View style={s.plainTopBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBack}
          style={s.plainActionBtn}>
          <Text style={s.backChevronText}>{'‹'}</Text>
        </TouchableOpacity>
        <Text style={s.plainTopBarTitle}>Buat Laporan</Text>
        <View style={s.plainActionSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.createScroll}>
        <Text style={s.createMainTitle}>Buat Laporan & Mediasi</Text>
        <Text style={s.createMainSubtitle}>
          Layanan resolusi sengketa akademik terintegrasi Polinela untuk
          memastikan perlindungan hak klien dan mahasiswa.
        </Text>

        <View style={s.blockCard}>
          <View style={s.blockHeaderBetween}>
            <View style={s.rowCenter}>
              <Image
                source={ASSETS.briefcase}
                style={s.smallHeaderIcon}
                resizeMode="contain"
              />
              <Text style={s.blockLabelWithIcon}>
                Proyek Terkait Masalah *
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation?.navigate?.('KlienPesanan')}>
              <Text style={s.linkSmall}>Ganti Proyek</Text>
            </TouchableOpacity>
          </View>

          <View style={s.selectedProjectBox}>
            <View style={s.projectCodeRow}>
              <Text style={s.projectCode}>ID: #PLN-2026-8841</Text>
              <View style={s.milestoneMiniPill}>
                <Text style={s.milestoneMiniText}>Milestone 2</Text>
              </View>
            </View>

            <Text style={s.selectedProjectTitle}>
              {'Desain UI/UX\nMobile App\nKopi Krakatau'}
            </Text>

            <View style={s.freelancerMiniRow}>
              <View style={s.freelancerAvatarMini}>
                <Text style={s.freelancerAvatarMiniText}>BP</Text>
              </View>
              <Text style={s.freelancerMiniText}>
                Freelancer: <Text style={s.boldDark}>Bagus Pratama</Text>{' '}
                (D4 TRPL Smt 7)
              </Text>
            </View>
          </View>
        </View>

        <View style={s.blockCard}>
          <View style={s.rowCenter}>
            <Image
              source={ASSETS.alertTriangle}
              style={s.smallHeaderIcon}
              resizeMode="contain"
            />
            <Text style={s.blockLabelWithIcon}>
              Jenis Kendala / Pelanggaran *
            </Text>
          </View>
          <Text style={s.blockHint}>
            Pilih kategori utama yang paling sesuai dengan kejadian
          </Text>

          <View style={s.radioList}>
            {ISSUE_CATEGORIES.map(cat => {
              const active = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  activeOpacity={0.85}
                  onPress={() => setSelectedCategory(cat.id)}
                  style={[s.radioCard, active && s.radioCardActive]}>
                  <View style={[s.radioOuter, active && s.radioOuterActive]}>
                    {active && <View style={s.radioInner} />}
                  </View>
                  <View style={s.radioTextCol}>
                    <Text style={s.radioTitle}>{cat.title}</Text>
                    <Text style={s.radioDesc}>{cat.desc}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={s.blockCard}>
          <View style={s.blockHeaderBetween}>
            <View style={s.rowCenter}>
              <Image
                source={ASSETS.docChip}
                style={s.smallHeaderIcon}
                resizeMode="contain"
              />
              <Text style={s.blockLabelWithIcon}>
                Deskripsi Kronologi Kendala *
              </Text>
            </View>
            <Text style={s.charCounter}>{chronology.length} / 1000</Text>
          </View>

          <TextInput
            multiline
            value={chronology}
            onChangeText={setChronology}
            maxLength={1000}
            style={s.chronologyBox}
            placeholder="Jelaskan kronologi kendala secara objektif..."
            placeholderTextColor={COLORS.textMuted}
            textAlignVertical="top"
          />

          <Text style={s.chronologyFootnote}>
            {
              'Sertakan detail tanggal dan konteks pekerjaan secara objektif.\nMinimum 50 karakter.'
            }
          </Text>
        </View>

        <View style={s.blockCard}>
          <View style={s.rowCenter}>
            <Image
              source={ASSETS.docChip}
              style={s.smallHeaderIcon}
              resizeMode="contain"
            />
            <Text style={s.blockLabelWithIcon}>
              Unggah Bukti Masalah & Dokumen Pendukung
            </Text>
          </View>
          <Text style={s.blockHint}>
            {
              'Tangkapan layar obrolan, draf mockup cacat, invoice, atau\nSPK (.PDF, .PNG, .JPG hingga 15MB)'
            }
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handlePickFile}
            style={s.dropzoneBox}>
            <View style={s.uploadIconCircle}>
              <Image
                source={ASSETS.uploadCloud}
                style={s.uploadCloudIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={s.dropzoneTitle}>Pilih Berkas atau Tarik ke Sini</Text>
            <Text style={s.dropzoneSub}>
              Maksimal 5 lampiran, format .pdf, .png, .jpg, .zip
            </Text>
            <View style={s.addFileOutlineBtn}>
              <Text style={s.addFileOutlineText}>+ Tambah Bukti Dokumen</Text>
            </View>
          </TouchableOpacity>

          <View style={s.fileStack}>
            {attachments.map(file => (
              <View key={file.id} style={s.attachmentRow}>
                <View style={s.attachmentIconBox}>
                  <Image
                    source={
                      /\.(png|jpg|jpeg|webp)$/i.test(file.name)
                        ? ASSETS.imageChip
                        : ASSETS.docChip
                    }
                    style={s.attachmentIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={s.attachmentInfo}>
                  <Text numberOfLines={1} style={s.attachmentName}>
                    {file.name}
                  </Text>
                  <Text style={s.attachmentMeta}>{file.meta}</Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.75}
                  onPress={() => removeAttachment(file.id)}
                  style={s.removeFileBtn}>
                  <Image
                    source={ASSETS.closeX}
                    style={s.closeIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleSubmitReport}
          style={s.submitDarkBtn}>
          <Image
            source={ASSETS.sendPlane}
            style={s.sendIcon}
            resizeMode="contain"
          />
          <Text style={s.submitDarkBtnText}>Kirim Laporan Mediasi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleBack}
          style={s.cancelSoftBtn}>
          <Text style={s.cancelSoftBtnText}>Batal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert('Bantuan CS', 'Menghubungkan ke CS Mediasi POLAR.')
          }
          style={s.helpCenterLink}>
          <Text style={s.helpCenterText}>
            Butuh klarifikasi atau penanganan mendesak?
          </Text>
          <View style={s.rowCenter}>
            <Image
              source={ASSETS.headsetDark}
              style={s.helpIcon}
              resizeMode="contain"
            />
            <Text style={s.helpCenterBlue}>Hubungi CS Kami</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  plainTopBar: {
    paddingTop: Platform.OS === 'android' ? 68 : 34,
    paddingBottom: 14,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  plainActionBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plainActionSpacer: {
    width: 36,
    height: 36,
  },
  backChevronText: {
    fontSize: 28,
    lineHeight: 30,
    fontWeight: '400',
    color: COLORS.textPrimary,
    marginTop: -2,
  },
  plainTopBarTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginLeft: 6,
  },
  createScroll: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 34,
    gap: 15,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  boldDark: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  linkSmall: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  createMainTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navy,
  },
  createMainSubtitle: {
    marginTop: 5,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20.5,
  },
  blockCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  blockHeaderBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  smallHeaderIcon: {
    width: 15.5,
    height: 15.5,
    tintColor: COLORS.navy,
  },
  blockLabelWithIcon: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  blockHint: {
    marginTop: 5,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18.5,
  },
  selectedProjectBox: {
    marginTop: 12,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 13,
    padding: 14,
  },
  projectCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  projectCode: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  milestoneMiniPill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
  },
  milestoneMiniText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  selectedProjectTitle: {
    marginTop: 6,
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 23,
  },
  freelancerMiniRow: {
    marginTop: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  freelancerAvatarMini: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  freelancerAvatarMiniText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.white,
  },
  freelancerMiniText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  radioList: {
    marginTop: 12,
    gap: 10,
  },
  radioCard: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  radioCardActive: {
    borderColor: COLORS.blueBorder,
    backgroundColor: COLORS.blueSoft,
  },
  radioOuter: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.8,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  radioOuterActive: {
    borderColor: COLORS.blueAccent,
  },
  radioInner: {
    width: 9.5,
    height: 9.5,
    borderRadius: 5,
    backgroundColor: COLORS.blueAccent,
  },
  radioTextCol: {
    flex: 1,
  },
  radioTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  radioDesc: {
    marginTop: 3,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18.5,
  },
  charCounter: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  chronologyBox: {
    marginTop: 10,
    minHeight: 128,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#FAFBFD',
    padding: 13,
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 20.5,
  },
  chronologyFootnote: {
    marginTop: 8,
    fontSize: 12.5,
    color: COLORS.textMuted,
    lineHeight: 17.5,
  },
  dropzoneBox: {
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: '#B8D4EA',
    backgroundColor: '#F8FBFE',
    padding: 17,
    alignItems: 'center',
  },
  uploadIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadCloudIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.blueAccent,
  },
  dropzoneTitle: {
    marginTop: 9,
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navy,
  },
  dropzoneSub: {
    marginTop: 3,
    fontSize: 12.5,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  addFileOutlineBtn: {
    marginTop: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  addFileOutlineText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },
  fileStack: {
    marginTop: 12,
    gap: 9,
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 11,
    gap: 10,
  },
  attachmentIconBox: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.blueAccent,
  },
  attachmentInfo: {
    flex: 1,
  },
  attachmentName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  attachmentMeta: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textMuted,
  },
  removeFileBtn: {
    padding: 5,
  },
  closeIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.textSecondary,
  },
  submitDarkBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  sendIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.white,
  },
  submitDarkBtnText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  cancelSoftBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EBF2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelSoftBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  helpCenterLink: {
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  helpCenterText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  helpIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  helpCenterBlue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
});