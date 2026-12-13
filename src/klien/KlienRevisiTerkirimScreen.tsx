import React, { useEffect, useState } from 'react';
import { ordersApi } from '../services/orders.api';
import {
  Alert,
  Clipboard,
  Image,
  ImageSourcePropType,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/review/iconBackArrow.png'),
  checkCircle: require('../assets/klien/review/iconCheckCircle.png'),
  verifiedBadge: require('../assets/klien/review/iconVerifiedBadge.png'),
  graduationCap: require('../assets/klien/review/iconGraduationCap.png'),
  folderDetail: require('../assets/klien/review/iconFolderDetail.png'),
  notesEdit: require('../assets/klien/review/iconNotesEdit.png'),
  chatBubble: require('../assets/klien/review/iconChatBubble.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#092A40',
  blueAccent: '#1B689B',
  blueStar: '#2B5B78',
  softBlueBg: '#EEF5FB',
  softBluePill: '#DDF0FC',
  softBlueText: '#17527A',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  border: '#E5ECF1',
};

type RevisionPointItem = {
  id: string;
  title: string;
  description: string;
  iconKey: string;
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      projectTitle?: string;
      milestoneLabel?: string;
      freelancerName?: string;
      ticketNumber?: string;
      submittedAt?: string;
      remainingQuotaLabel?: string;
      deadlineLabel?: string;
      attachmentsCountLabel?: string;
      attachments?: string[];
      revisionPoints?: RevisionPointItem[];
    };
  };
};

const DEFAULT_REVISION_POINTS: RevisionPointItem[] = [
  {
    id: 'rev-1',
    title: 'Alur Checkout & Keranjang Belanja',
    description:
      'Perbaikan langkah konfirmasi pesanan, kejelasan rincian diskon ongkir, dan penataan ulang tombol bayar agar lebih intuitif.',
    iconKey: 'folderDetail',
  },
  {
    id: 'rev-2',
    title: 'Skema Warna & Identitas Brand',
    description:
      'Penyesuaian konsistensi palet Earthy Robusta Brown pada modul kartu menu kopi dan status pesanan.',
    iconKey: 'notesEdit',
  },
];

const DEFAULT_ATTACHMENTS = [
  'mockup_checkout_feedback.png',
  'catatan_palet_warna.pdf',
];

export default function KlienRevisiTerkirimScreen({
  navigation,
  route,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [orderDetail, setOrderDetail] = useState<any>(null);

  const params: any = route?.params || {};
  const orderId = params.orderId;

  useEffect(() => {
    if (!orderId) return;
    let mounted = true;
    ordersApi
      .detail(orderId)
      .then(res => {
        if (mounted && res?.data) setOrderDetail(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [orderId]);

  const projectTitle =
    orderDetail?.title || params.projectTitle || 'Proyek POLAR';
  const milestoneLabel = params.milestoneLabel || 'Revisi Proyek';
  const freelancerName = orderDetail?.student_name || params.freelancerName || 'Mahasiswa POLAR';
  const ticketNumber =
    params.ticketNumber || (orderId ? `#REV-${orderId}` : '#REV');
  const submittedAt = params.submittedAt || 'Hari ini, 14:35 WIB';
  const remainingQuotaLabel =
    params.remainingQuotaLabel || '1 dari 2 kali tersisa';
  const deadlineLabel =
    params.deadlineLabel || 'Maks. 2×24 Jam (Lusa, 14:35 WIB)';
  const attachmentsCountLabel =
    params.attachmentsCountLabel || '2 Dokumen Pendukung';
  const attachments =
    params.attachments && params.attachments.length > 0
      ? params.attachments
      : DEFAULT_ATTACHMENTS;
  const revisionPoints =
    params.revisionPoints && params.revisionPoints.length > 0
      ? params.revisionPoints
      : DEFAULT_REVISION_POINTS;

  const handleBack = () => {
    if (navigation?.navigate) {
      navigation.navigate('KlienReviewHasilAkhir');
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const handleCopyTicket = () => {
    try {
      Clipboard.setString(ticketNumber);
    } catch {
      // Abaikan jika Clipboard tidak tersedia di environment tertentu
    }
    setCopied(true);
    Alert.alert('Tersalin', `Nomor tiket ${ticketNumber} berhasil disalin.`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDone = () => {
    if (navigation?.navigate) {
      navigation.navigate('DashboardKlien');
    }
  };

  const handleReturn = () => {
    if (navigation?.navigate) {
      navigation.navigate('KlienReviewHasilAkhir');
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const renderPointIcon = (iconKey: string) => {
    if (iconKey === 'notesEdit') {
      return (
        <Image
          source={ASSETS.notesEdit}
          style={s.itemIconImg}
          resizeMode="contain"
        />
      );
    }
    return (
      <Image
        source={ASSETS.folderDetail}
        style={s.itemIconImg}
        resizeMode="contain"
      />
    );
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
          <Text style={s.topBarTitle}>Review Deliverable</Text>
          <Text numberOfLines={1} style={s.topBarSubtitle}>
            {milestoneLabel} • {projectTitle}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}>
        {/* Hero Status & Ticket Card */}
        <View style={s.card}>
          <View style={s.heroCenter}>
            <View style={s.heroCircleOuter}>
              <Text style={s.heroSyncGlyph}>↻</Text>
              <View style={s.heroCheckBadge}>
                <Image
                  source={ASSETS.checkCircle}
                  style={s.heroCheckIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={s.statusPill}>
              <View style={s.statusDot} />
              <Text style={s.statusPillText}>
                Terkirim ke Mahasiswa • Menunggu Pengerjaan Revisi
              </Text>
            </View>

            <Text style={s.heroTitle}>
              {'Permintaan Revisi Berhasil\nTerkirim!'}
            </Text>

            <Text style={s.heroBody}>
              Catatan perbaikan deliverable {milestoneLabel} untuk proyek{' '}
              <Text style={s.heroBold}>{projectTitle}</Text> telah diteruskan
              secara resmi kepada{' '}
              <Text style={s.heroBold}>{freelancerName}</Text> dan dimonitor
              Dosen Pembimbing (DPL).
            </Text>
          </View>

          {/* Ticket & Quota Box */}
          <View style={s.ticketBox}>
            <View style={s.ticketTopRow}>
              <View style={s.ticketLeftCol}>
                <Text style={s.ticketMetaLabel}>NOMOR TIKET REVISI</Text>
                <Text style={s.ticketNumberText}>{ticketNumber}</Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handleCopyTicket}
                style={s.copyBtn}>
                <Text style={s.copyBtnText}>{copied ? '✓' : '❐'}</Text>
              </TouchableOpacity>

              <View style={s.ticketRightCol}>
                <Text style={s.ticketMetaLabelRight}>WAKTU SUBMIT</Text>
                <Text style={s.submittedAtText}>{submittedAt}</Text>
              </View>
            </View>

            <View style={s.quotaDivider} />

            <View style={s.quotaBottomRow}>
              <View style={s.quotaLeftRow}>
                <Image
                  source={ASSETS.notesEdit}
                  style={s.quotaIcon}
                  resizeMode="contain"
                />
                <Text style={s.quotaCaption}>Sisa Kuota Revisi Proyek:</Text>
              </View>

              <View style={s.quotaBadge}>
                <Text style={s.quotaBadgeText}>{remainingQuotaLabel}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Rincian Poin & Target Revisi Card */}
        <View style={s.card}>
          <View style={s.sectionTitleRow}>
            <View style={s.sectionHeaderIconBox}>
              <Image
                source={ASSETS.notesEdit}
                style={s.sectionHeaderIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={s.sectionTitleText}>
              Rincian Poin & Target Revisi
            </Text>
            <View style={s.pointCountPill}>
              <Text style={s.pointCountText}>
                {revisionPoints.length} Poin Catatan
              </Text>
            </View>
          </View>

          {revisionPoints.map((item: any) => (
            <View key={item.id} style={s.revisionPointBox}>
              <View style={s.pointIconCircle}>
                {renderPointIcon(item.iconKey)}
              </View>
              <View style={s.pointTextCol}>
                <Text style={s.pointTitle}>{item.title}</Text>
                <Text style={s.pointDesc}>{item.description}</Text>
              </View>
            </View>
          ))}

          {/* Tenggat Serah Revisi */}
          <View style={s.infoStripBox}>
            <Text style={s.stripGlyph}>⏱</Text>
            <View style={s.stripTextCol}>
              <Text style={s.stripSmallLabel}>Tenggat Serah Revisi</Text>
              <Text style={s.stripBoldValue}>{deadlineLabel}</Text>
            </View>
          </View>

          {/* Lampiran Berkas Acuan */}
          <View style={s.infoStripBox}>
            <Text style={s.stripGlyph}>📎</Text>
            <View style={s.stripTextCol}>
              <Text style={s.stripSmallLabel}>Lampiran Berkas Acuan</Text>
              <Text style={s.stripBoldValue}>{attachmentsCountLabel}</Text>
            </View>
          </View>

          {/* Attachment Pills */}
          <View style={s.attachmentsStack}>
            {attachments.map((file: any) => (
              <View key={file} style={s.attachmentPill}>
                <Text style={s.attachmentIcon}>📄</Text>
                <Text numberOfLines={1} style={s.attachmentName}>
                  {file}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Alur Supervisi Akademik Card */}
        <View style={s.card}>
          <View style={s.supervisionHeaderRow}>
            <View style={s.sectionHeaderIconBox}>
              <Image
                source={ASSETS.graduationCap}
                style={s.sectionHeaderIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.supervisionTitleCol}>
              <Text style={s.sectionTitleText}>Alur Supervisi Akademik</Text>
              <Text style={s.supervisionSubText}>
                Protokol Penjaminan Mutu Polinela
              </Text>
            </View>
            <View style={s.dplActivePill}>
              <Text style={s.dplActiveText}>DPL Aktif</Text>
            </View>
          </View>

          {/* Step 1 */}
          <View style={s.timelineStepRow}>
            <View style={s.stepDotDark}>
              <Image
                source={ASSETS.checkCircle}
                style={s.stepDotIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.stepBodyCol}>
              <View style={s.stepTitleRow}>
                <Text style={s.stepTitle}>Catatan Revisi Diterima</Text>
                <Text style={s.stepTimeText}>14:35 WIB</Text>
              </View>
              <Text style={s.stepDesc}>
                Notifikasi push dan instruksi lembar revisi otomatis terkirim
                ke dashboard mahasiswa dan DPL.
              </Text>
            </View>
          </View>

          {/* Step 2 */}
          <View style={s.timelineStepRow}>
            <View style={s.stepDotBlue}>
              <Image
                source={ASSETS.verifiedBadge}
                style={s.stepDotIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.stepBodyCol}>
              <View style={s.stepTitleRow}>
                <Text style={s.stepTitle}>
                  {'Pengerjaan Revisi oleh\nMahasiswa'}
                </Text>
                <View style={s.ongoingTagRow}>
                  <View style={s.ongoingDot} />
                  <Text style={s.ongoingTagText}>{'Sedang\nBerlangsung'}</Text>
                </View>
              </View>
              <Text style={s.stepDesc}>
                {freelancerName} sedang memperbarui wireframe Figma dengan
                pendampingan teknis DPL TRPL.
              </Text>
            </View>
          </View>

          {/* Step 3 */}
          <View style={s.timelineStepRow}>
            <View style={s.stepDotSoft}>
              <Image
                source={ASSETS.folderDetail}
                style={s.stepDotSoftIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.stepBodyCol}>
              <Text style={s.stepTitle}>
                Unggah Ulang & Deliverable Review v2
              </Text>
              <Text style={s.stepDesc}>
                Anda akan menerima notifikasi instan saat berkas v2 siap untuk
                ditinjau dan divalidasi kembali.
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Buttons */}
        <View style={s.actionsStack}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleDone}
            style={s.primaryBtn}>
            <Text style={s.primaryBtnText}>Oke</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleReturn}
            style={s.secondaryBtn}>
            <Text style={s.secondaryBtnText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  topBar: {
    paddingTop: Platform.OS === 'android' ? 44 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.textPrimary,
  },
  headerTitleCol: {
    flex: 1,
  },
  topBarTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  topBarSubtitle: {
    marginTop: 2,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 32,
    gap: 16,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    gap: 15,
  },

  heroCenter: {
    alignItems: 'center',
  },
  heroCircleOuter: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#DDF0FC',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroSyncGlyph: {
    fontSize: 42,
    color: COLORS.blueStar,
    fontWeight: '700',
  },
  heroCheckBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 2.5,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCheckIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.white,
  },

  statusPill: {
    marginTop: 16,
    backgroundColor: '#EBF4FB',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1E5B8A',
  },
  statusPillText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.softBlueText,
  },

  heroTitle: {
    marginTop: 16,
    fontSize: 27,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    lineHeight: 35,
  },
  heroBody: {
    marginTop: 12,
    fontSize: 15.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 23.5,
  },
  heroBold: {
    fontWeight: '800',
    color: COLORS.navy,
  },

  ticketBox: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 16,
    padding: 15,
    gap: 12,
  },
  ticketTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ticketLeftCol: {
    flex: 1.25,
  },
  ticketMetaLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.4,
  },
  ticketNumberText: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 21,
  },
  copyBtn: {
    padding: 8,
  },
  copyBtnText: {
    fontSize: 18,
    color: COLORS.blueAccent,
    fontWeight: '700',
  },
  ticketRightCol: {
    flex: 1,
    alignItems: 'flex-end',
  },
  ticketMetaLabelRight: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.4,
    textAlign: 'right',
  },
  submittedAtText: {
    marginTop: 4,
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'right',
    lineHeight: 21,
  },
  quotaDivider: {
    height: 1,
    backgroundColor: '#D8E6F1',
  },
  quotaBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  quotaLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  quotaIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.blueAccent,
  },
  quotaCaption: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  quotaBadge: {
    backgroundColor: '#CFE9FC',
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  quotaBadgeText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.softBlueText,
  },

  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionHeaderIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.softBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navyDeep,
  },
  sectionTitleText: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.navy,
    flex: 1,
  },
  pointCountPill: {
    backgroundColor: '#DDF0FC',
    borderRadius: 13,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  pointCountText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.softBlueText,
  },

  revisionPointBox: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  pointIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#C7E5FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  itemIconImg: {
    width: 18,
    height: 18,
    tintColor: COLORS.blueAccent,
  },
  pointTextCol: {
    flex: 1,
  },
  pointTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  pointDesc: {
    marginTop: 5,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20.5,
  },

  infoStripBox: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  stripGlyph: {
    fontSize: 22,
  },
  stripTextCol: {
    flex: 1,
  },
  stripSmallLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  stripBoldValue: {
    marginTop: 3,
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },

  attachmentsStack: {
    gap: 9,
  },
  attachmentPill: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    backgroundColor: '#DDF0FC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  attachmentIcon: {
    fontSize: 15,
  },
  attachmentName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.softBlueText,
    flexShrink: 1,
  },

  supervisionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  supervisionTitleCol: {
    flex: 1,
  },
  supervisionSubText: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  dplActivePill: {
    backgroundColor: '#C7E5FC',
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  dplActiveText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.softBlueText,
  },

  timelineStepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
  },
  stepDotDark: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepDotBlue: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#5B9BD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepDotSoft: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DDF0FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepDotIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
  stepDotSoftIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.blueAccent,
  },
  stepBodyCol: {
    flex: 1,
  },
  stepTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  stepTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    flex: 1,
    lineHeight: 22,
  },
  stepTimeText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  ongoingTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ongoingDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: COLORS.blueAccent,
  },
  ongoingTagText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueAccent,
    textAlign: 'left',
    lineHeight: 17,
  },
  stepDesc: {
    marginTop: 5,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20.5,
  },

  actionsStack: {
    marginTop: 4,
    gap: 11,
  },
  primaryBtn: {
    height: 54,
    borderRadius: 15,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 16.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  secondaryBtn: {
    height: 50,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
});