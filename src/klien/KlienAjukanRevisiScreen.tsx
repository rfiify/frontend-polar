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
import {
  errorCodes,
  isErrorWithCode,
  keepLocalCopy,
  pick,
  types,
} from '@react-native-documents/picker';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/revisi/iconBackArrow.png'),
  avatarBagus: require('../assets/klien/revisi/avatarBagusPratama.png'),
  verifiedBadge: require('../assets/klien/revisi/iconVerifiedBadge.png'),
  paletteIcon: require('../assets/klien/revisi/iconPalette.png'),
  bulbSparkle: require('../assets/klien/revisi/iconSparkleBulb.png'),
  cloudUpload: require('../assets/klien/revisi/iconCloudUpload.png'),
  filePdfIcon: require('../assets/klien/revisi/iconPdfFile.png'),
  eyePreview: require('../assets/klien/revisi/iconEye.png'),
  trashDelete: require('../assets/klien/revisi/iconTrash.png'),
  checkInline: require('../assets/klien/revisi/iconCheck.png'),
  sendPaperPlane: require('../assets/klien/revisi/iconSend.png'),
  shieldEscrow: require('../assets/klien/revisi/iconShieldEscrow.png'),
};

const COLORS = {
  navyDeep: '#09273B',
  navy: '#0B2B3F',
  blue: '#1E6E9E',
  blueBright: '#6EC3F8',
  blueSoft: '#EEF6FC',
  bluePillBg: '#CEE9FC',
  bluePillText: '#195E8B',
  cyanTagBg: '#DDF1FC',
  cyanTagText: '#144D72',
  tealEscrow: '#2B5B78',
  redText: '#DC2626',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#4B5E6B',
  textMuted: '#7B8C98',
  border: '#E5ECF2',
};

export type AttachmentItem = {
  id: string;
  uri: string;
  fileName: string;
  mimeType: string;
  sizeBytes?: number;
  metaText: string;
  type: 'image' | 'pdf';
  thumbSource?: ImageSourcePropType;
};

type TurnaroundOptionKey = '2x24' | '3x24' | 'custom';

const MIN_CHARS = 30;
const MAX_CHARS = 1000;
const MAX_FILES = 3;
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return 'File Terpilih';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function KlienAjukanRevisiScreen({ navigation, route }: any) {
  const params = route?.params || {};
  const projectTitle =
    params.projectTitle || 'Desain UI/UX Mobile App Kopi Krakatau';
  const freelancerName = params.freelancerName || 'Bagus Pratama';
  const freelancerMajor = params.freelancerMajor || 'D4 TRPL Polinela';
  const freelancerSubMeta =
    params.freelancerSubMeta || 'Smt 7 • Talenta Terverifikasi BLU';
  const deliverableScope =
    params.deliverableScope || 'Desain UI/UX Checkout Flow';
  const revisionQuotaUsed = params.revisionQuotaUsed ?? 1;

  const [revisionDescription, setRevisionDescription] = useState<string>('');
  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);
  const [selectedTurnaround, setSelectedTurnaround] =
    useState<TurnaroundOptionKey | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleBack = () => {
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienStatusPesanan');
    }
  };

  const handleCancelToReviewMilestone = () => {
    if (navigation?.navigate) {
      navigation.navigate('KlienReviewMilestone', {
        orderId: params.orderId,
        projectTitle,
        freelancerName,
        freelancerMajor,
        deliverableScope,
      });
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const handleAddAttachment = async () => {
    if (attachments.length >= MAX_FILES) {
      Alert.alert(
        'Batas Berkas Tercapai',
        `Maksimal ${MAX_FILES} berkas acuan yang dapat dilampirkan.`,
      );
      return;
    }

    try {
      const [file] = await pick({
        type: [types.images, types.pdf],
        allowMultiSelection: false,
        mode: 'import',
      });

      if (!file?.uri) return;

      const fileName = file.name || `lampiran_${Date.now()}`;
      const mimeType = file.type || 'application/octet-stream';
      const sizeBytes = file.size ?? undefined;

      if (sizeBytes && sizeBytes > MAX_FILE_SIZE_BYTES) {
        Alert.alert(
          'Ukuran Berkas Terlalu Besar',
          'Ukuran maksimal setiap berkas adalah 10 MB.',
        );
        return;
      }

      const lowerName = fileName.toLowerCase();
      const isPdf = mimeType.includes('pdf') || lowerName.endsWith('.pdf');
      const isImage =
        mimeType.startsWith('image/') ||
        lowerName.endsWith('.png') ||
        lowerName.endsWith('.jpg') ||
        lowerName.endsWith('.jpeg');

      if (!isPdf && !isImage) {
        Alert.alert(
          'Format Tidak Didukung',
          'Silakan pilih berkas berformat PNG, JPG, atau PDF.',
        );
        return;
      }

      let finalUri = file.uri;
      try {
        const [copied] = await keepLocalCopy({
          files: [{ uri: file.uri, fileName }],
          destination: 'cachesDirectory',
        });
        if (copied?.localUri) {
          finalUri = copied.localUri;
        }
      } catch {
        // Pakai file.uri langsung jika keepLocalCopy tidak diperlukan/gagal
      }

      const itemType: 'image' | 'pdf' = isPdf ? 'pdf' : 'image';
      const sizeLabel = formatFileSize(sizeBytes);

      setAttachments(prev => [
        ...prev,
        {
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          uri: finalUri,
          fileName,
          mimeType,
          sizeBytes,
          metaText: `${sizeLabel} • Siap Diunggah`,
          type: itemType,
          thumbSource: itemType === 'image' ? { uri: finalUri } : undefined,
        },
      ]);
    } catch (err) {
      if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
        return;
      }
      Alert.alert(
        'Gagal Memilih Berkas',
        'Terjadi kendala saat membuka penyimpanan perangkat.',
      );
    }
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments(prev => prev.filter(item => item.id !== id));
  };

  const handlePreviewAttachment = (item: AttachmentItem) => {
    Alert.alert(
      'Pratinjau Lampiran',
      `${item.fileName}\n${item.metaText}\nTipe: ${item.mimeType}`,
    );
  };

  const handleSubmitRevision = () => {
    if (submitting) return;
    const trimmed = revisionDescription.trim();

    if (trimmed.length < MIN_CHARS) {
      Alert.alert(
        'Deskripsi Belum Lengkap',
        `Mohon isi detail revisi minimal ${MIN_CHARS} karakter.`,
      );
      return;
    }

    if (!selectedTurnaround) {
      Alert.alert(
        'Pilih Target Waktu',
        'Silakan pilih target waktu pengajuan kembali terlebih dahulu.',
      );
      return;
    }

    setSubmitting(true);
    setSubmitting(false);

    navigation?.navigate?.('KlienRevisiTerkirim', {
      orderId: params.orderId,
      projectTitle,
      freelancerName,
      freelancerMajor,
      revisionSubmitted: true,
      revisionPayload: {
        description: trimmed,
        turnaround: selectedTurnaround,
        attachments,
      },
    });
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top Header */}
      <View style={s.topBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBack}
          style={s.backBtn}>
          <Image
            source={ASSETS.backArrow}
            style={s.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={s.headerTitleCol}>
          <Text numberOfLines={1} style={s.topBarTitle}>
            Review Deliverable
          </Text>
          <Text numberOfLines={1} style={s.topBarSubtitle}>
            {`• ${projectTitle}`}
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={s.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.scrollContent}>
          {/* Card 1: Assignee & Deliverable Scope */}
          <View style={s.card}>
            <View style={s.profileRow}>
              <View style={s.avatarWrap}>
                <Image
                  source={ASSETS.avatarBagus}
                  style={s.avatarImg}
                  resizeMode="cover"
                />
                <View style={s.verifiedBadge}>
                  <Image
                    source={ASSETS.verifiedBadge}
                    style={s.verifiedIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              <View style={s.profileTextCol}>
                <Text numberOfLines={1} style={s.freelancerName}>
                  {freelancerName}
                </Text>

                <View style={s.majorPill}>
                  <Text numberOfLines={1} style={s.majorPillText}>
                    {freelancerMajor}
                  </Text>
                </View>

                <Text numberOfLines={1} style={s.subMetaText}>
                  {freelancerSubMeta}
                </Text>
              </View>
            </View>

            <View style={s.scopeChip}>
              <Image
                source={ASSETS.paletteIcon}
                style={s.scopeChipIcon}
                resizeMode="contain"
              />
              <Text numberOfLines={1} style={s.scopeChipText}>
                {deliverableScope}
              </Text>
            </View>
          </View>

          {/* Card 2: Deskripsi Detail Revisi */}
          <View style={s.card}>
            <View style={s.labelHeaderRow}>
              <Text style={s.sectionTitle}>
                Deskripsi Detail Revisi{' '}
                <Text style={s.requiredStar}>*</Text>
              </Text>
              <Text style={s.minHintText}>{`Min. ${MIN_CHARS} Karakter`}</Text>
            </View>

            <Text style={s.sectionHelperText}>
              Sampaikan masukan yang jelas dan konstruktif. Bagikan nomor frame
              atau titik interaksi Figma yang dimaksud.
            </Text>

            <TextInput
              multiline
              maxLength={MAX_CHARS}
              value={revisionDescription}
              onChangeText={setRevisionDescription}
              placeholder="Tuliskan poin revisi, nomor frame, atau detail interaksi yang perlu diperbaiki..."
              placeholderTextColor={COLORS.textMuted}
              textAlignVertical="top"
              style={s.revisionTextArea}
            />

            <View style={s.descriptionFooterRow}>
              <View style={s.tipRow}>
                <Image
                  source={ASSETS.bulbSparkle}
                  style={s.tipIcon}
                  resizeMode="contain"
                />
                <Text style={s.tipText}>Gunakan bahasa akademis & jelas</Text>
              </View>

              <Text style={s.counterText}>
                <Text style={s.counterBold}>{revisionDescription.length}</Text>
                {` / ${MAX_CHARS} karakter`}
              </Text>
            </View>
          </View>

          {/* Card 3: Unggah Berkas / Dokumen Acuan */}
          <View style={s.card}>
            <View style={s.uploadHeaderRow}>
              <Text style={s.sectionTitleFlex}>
                {'Unggah Berkas / Dokumen\nAcuan'}
              </Text>
              <Text style={s.optionalRightText}>
                {`Opsional (Maks. ${MAX_FILES}\nberkas)`}
              </Text>
            </View>

            <Text style={s.sectionHelperText}>
              Lampirkan tangkapan layar beranotasi atau panduan warna agar
              mahasiswa mudah memahami ekspektasi Anda.
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleAddAttachment}
              style={s.dropzoneBox}>
              <View style={s.uploadCircleIcon}>
                <Image
                  source={ASSETS.cloudUpload}
                  style={s.uploadCloudImg}
                  resizeMode="contain"
                />
              </View>

              <Text style={s.dropzoneTitle}>Ketuk untuk Memilih Berkas</Text>
              <Text style={s.dropzoneSubtitle}>
                {'Format didukung: PNG, JPG, PDF (Maksimal 10 MB\nper file)'}
              </Text>
            </TouchableOpacity>

            {attachments.length > 0 && (
              <View style={s.attachmentsSection}>
                <Text style={s.attachmentsHeading}>
                  {`Lampiran Terpasang (${attachments.length}):`}
                </Text>

                {attachments.map(item => (
                  <View key={item.id} style={s.attachmentItemCard}>
                    {item.type === 'image' && item.thumbSource ? (
                      <Image
                        source={item.thumbSource}
                        style={s.attachmentThumbImg}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={s.pdfThumbBox}>
                        <Image
                          source={ASSETS.filePdfIcon}
                          style={s.pdfThumbIcon}
                          resizeMode="contain"
                        />
                      </View>
                    )}

                    <View style={s.attachmentTextCol}>
                      <Text numberOfLines={1} style={s.attachmentFileName}>
                        {item.fileName}
                      </Text>
                      <View style={s.attachmentMetaRow}>
                        <Text numberOfLines={1} style={s.attachmentMetaText}>
                          {item.metaText}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      activeOpacity={0.75}
                      onPress={() => handlePreviewAttachment(item)}
                      style={s.attachmentActionBtn}>
                      <Image
                        source={ASSETS.eyePreview}
                        style={s.eyeIcon}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      activeOpacity={0.75}
                      onPress={() => handleRemoveAttachment(item.id)}
                      style={s.attachmentActionBtn}>
                      <Image
                        source={ASSETS.trashDelete}
                        style={s.trashIcon}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Card 4: Target Waktu Pengajuan Kembali */}
          <View style={s.card}>
            <Text style={s.sectionTitle}>
              Target Waktu Pengajuan Kembali{' '}
              <Text style={s.requiredStar}>*</Text>
            </Text>

            <Text style={s.sectionHelperText}>
              Tentukan ekspektasi waktu wajar mahasiswa untuk menyelesaikan poin
              revisi di atas.
            </Text>

            <View style={s.optionsStack}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setSelectedTurnaround('2x24')}
                style={[
                  s.optionCard,
                  selectedTurnaround === '2x24' && s.optionCardSelected,
                ]}>
                <View
                  style={[
                    s.radioOuter,
                    selectedTurnaround === '2x24'
                      ? s.radioOuterActive
                      : s.radioOuterInactive,
                  ]}>
                  {selectedTurnaround === '2x24' && (
                    <View style={s.radioInnerDot} />
                  )}
                </View>

                <View style={s.optionTextCol}>
                  <Text style={s.optionTitle}>2×24 Jam</Text>
                  <View style={s.recommendPill}>
                    <Text style={s.recommendPillText}>
                      Rekomendasi Polinela
                    </Text>
                  </View>
                  <Text style={s.optionDesc}>
                    Optimal untuk perbaikan minor warna, layout input, dan
                    perbaikan konektor prototyping.
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setSelectedTurnaround('3x24')}
                style={[
                  s.optionCard,
                  selectedTurnaround === '3x24' && s.optionCardSelected,
                ]}>
                <View
                  style={[
                    s.radioOuter,
                    selectedTurnaround === '3x24'
                      ? s.radioOuterActive
                      : s.radioOuterInactive,
                  ]}>
                  {selectedTurnaround === '3x24' && (
                    <View style={s.radioInnerDot} />
                  )}
                </View>

                <View style={s.optionTextCol}>
                  <Text style={s.optionTitle}>3×24 Jam (Revisi Sedang)</Text>
                  <Text style={s.optionDesc}>
                    Memberikan waktu luang apabila mahasiswa memiliki jadwal
                    praktikum lab kampus.
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setSelectedTurnaround('custom')}
                style={[
                  s.optionCard,
                  selectedTurnaround === 'custom' && s.optionCardSelected,
                ]}>
                <View
                  style={[
                    s.radioOuter,
                    selectedTurnaround === 'custom'
                      ? s.radioOuterActive
                      : s.radioOuterInactive,
                  ]}>
                  {selectedTurnaround === 'custom' && (
                    <View style={s.radioInnerDot} />
                  )}
                </View>

                <View style={s.optionTextCol}>
                  <Text style={s.optionTitle}>
                    Kustom / Kesepakatan Khusus
                  </Text>
                  <Text style={s.optionDesc}>
                    Tentukan tenggat fleksibel jika memerlukan koordinasi teknis
                    lebih lanjut.
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Sticky Action Area */}
      <View style={s.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.88}
          disabled={submitting}
          onPress={handleSubmitRevision}
          style={s.submitRevisionBtn}>
          <Image
            source={ASSETS.sendPaperPlane}
            style={s.submitSendIcon}
            resizeMode="contain"
          />
          <Text numberOfLines={1} style={s.submitRevisionBtnText}>
            {`Kirim Permintaan Revisi (Kuota ${revisionQuotaUsed} Terpakai)`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={submitting}
          onPress={handleCancelToReviewMilestone}
          style={s.cancelRevisionBtn}>
          <Text style={s.cancelRevisionBtnText}>
            Batalkan, Kembali ke Review Deliverable
          </Text>
        </TouchableOpacity>

        <View style={s.escrowFooterRow}>
          <Image
            source={ASSETS.shieldEscrow}
            style={s.escrowFooterIcon}
            resizeMode="contain"
          />
          <Text style={s.escrowFooterText}>
            Terproteksi Escrow Polinela • Hak Klien & Mahasiswa Dijamin
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  flexOne: {
    flex: 1,
  },

  topBar: {
    paddingTop: Platform.OS === 'android' ? 56 : 32,
    paddingBottom: 14,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.textPrimary,
  },
  headerTitleCol: {
    flex: 1,
  },
  topBarTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  topBarSubtitle: {
    marginTop: 1,
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 14,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  avatarWrap: {
    width: 58,
    height: 58,
    position: 'relative',
  },
  avatarImg: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  verifiedBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.tealEscrow,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedIcon: {
    width: 11,
    height: 11,
    tintColor: COLORS.white,
  },
  profileTextCol: {
    flex: 1,
  },
  freelancerName: {
    fontSize: 17.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  majorPill: {
    marginTop: 4,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.bluePillBg,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3.5,
  },
  majorPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.bluePillText,
  },
  subMetaText: {
    marginTop: 5,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  scopeChip: {
    marginTop: 13,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.cyanTagBg,
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  scopeChipIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.cyanTagText,
  },
  scopeChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.cyanTagText,
  },

  labelHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  uploadHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  sectionTitleFlex: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 21,
  },
  requiredStar: {
    color: COLORS.redText,
    fontWeight: '800',
  },
  minHintText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  optionalRightText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
    textAlign: 'right',
    lineHeight: 16,
  },
  sectionHelperText: {
    marginTop: 6,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },

  revisionTextArea: {
    marginTop: 12,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 14,
    padding: 14,
    minHeight: 168,
    fontSize: 13.5,
    lineHeight: 20.5,
    color: COLORS.textPrimary,
  },
  descriptionFooterRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 1,
  },
  tipIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blue,
  },
  tipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blue,
  },
  counterText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  counterBold: {
    fontWeight: '800',
    color: COLORS.navy,
  },

  dropzoneBox: {
    marginTop: 12,
    backgroundColor: '#F3F8FC',
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C5DAEC',
    paddingVertical: 22,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadCircleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DFEEF9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadCloudImg: {
    width: 24,
    height: 24,
    tintColor: COLORS.blue,
  },
  dropzoneTitle: {
    marginTop: 11,
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  dropzoneSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 17.5,
  },

  attachmentsSection: {
    marginTop: 14,
    gap: 9,
  },
  attachmentsHeading: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  attachmentItemCard: {
    backgroundColor: '#F3F8FC',
    borderRadius: 13,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  attachmentThumbImg: {
    width: 42,
    height: 42,
    borderRadius: 8,
  },
  pdfThumbBox: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: '#E1EFF9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdfThumbIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.blue,
  },
  attachmentTextCol: {
    flex: 1,
  },
  attachmentFileName: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  attachmentMetaRow: {
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  attachmentMetaText: {
    fontSize: 11.5,
    color: COLORS.blue,
    fontWeight: '600',
  },
  attachmentActionBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyeIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.textSecondary,
  },
  trashIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.redText,
  },

  optionsStack: {
    marginTop: 12,
    gap: 10,
  },
  optionCard: {
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  optionCardSelected: {
    backgroundColor: '#F1F8FD',
    borderColor: COLORS.blueBright,
  },
  radioOuter: {
    width: 19,
    height: 19,
    borderRadius: 10,
    marginTop: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderWidth: 2,
    borderColor: COLORS.blue,
    backgroundColor: COLORS.white,
  },
  radioOuterInactive: {
    borderWidth: 1.5,
    borderColor: '#94A3B8',
    backgroundColor: COLORS.white,
  },
  radioInnerDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.blue,
  },
  optionTextCol: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  recommendPill: {
    marginTop: 5,
    alignSelf: 'flex-start',
    backgroundColor: '#C5E6FC',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  recommendPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.bluePillText,
  },
  optionDesc: {
    marginTop: 6,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 18 : 12,
  },
  submitRevisionBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  submitSendIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.white,
  },
  submitRevisionBtnText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
    flexShrink: 1,
  },
  cancelRevisionBtn: {
    marginTop: 9,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelRevisionBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
  escrowFooterRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  escrowFooterIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.tealEscrow,
  },
  escrowFooterText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.tealEscrow,
  },
});