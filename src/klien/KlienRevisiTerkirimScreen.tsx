import React from 'react';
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
  backArrow: require('../assets/klien/revisi/iconBackArrow.png'),
  heroRevisionSync: require('../assets/klien/revisi/iconRevisionSync.png'),
  heroBadgeCheck: require('../assets/klien/revisi/iconCheckCircleWhite.png'),
  copyTicketIcon: require('../assets/klien/revisi/iconCopy.png'),
  quotaNoteIcon: require('../assets/klien/revisi/iconQuotaNote.png'),
  pointsClipboardIcon: require('../assets/klien/revisi/iconClipboardList.png'),
  pointCartIcon: require('../assets/klien/revisi/iconCart.png'),
  pointPaletteIcon: require('../assets/klien/revisi/iconPalette.png'),
  clockDeadlineIcon: require('../assets/klien/revisi/iconClock.png'),
  paperclipIcon: require('../assets/klien/revisi/iconPaperclip.png'),
  fileImageChipIcon: require('../assets/klien/revisi/iconImageChip.png'),
  filePdfChipIcon: require('../assets/klien/revisi/iconPdfFile.png'),
  graduationCapIcon: require('../assets/klien/revisi/iconGraduationCap.png'),
  stepDoneCheckIcon: require('../assets/klien/revisi/iconCheckk.png'),
  stepActiveUserIcon: require('../assets/klien/revisi/iconUserEdit.png'),
  stepPendingDocIcon: require('../assets/klien/revisi/iconDocReview.png'),
};

const COLORS = {
  navyDeep: '#09273B',
  navy: '#0B2B3F',
  blue: '#1E6E9E',
  blueAccent: '#1D6FA3',
  blueSoft: '#EEF6FC',
  blueBoxBorder: '#D6E8F6',
  blueBadgeBg: '#C8E6FB',
  blueBadgeText: '#1A5E8A',
  cyanPillBg: '#DDF1FC',
  cyanPillText: '#134D73',
  heroCircleBg: '#D8ECFC',
  tealText: '#12537A',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#4B5E6B',
  textMuted: '#64748B',
  border: '#E5ECF2',
};

type RevisionPointItem = {
  id: string;
  title: string;
  description: string;
  iconType: 'cart' | 'palette';
};

type RevisionAttachmentChip = {
  id: string;
  fileName: string;
  type: 'image' | 'pdf';
};

const DEFAULT_REVISION_DATA = {
  projectTitle: 'Desain UI/UX Mobile App Kopi Krakatau',
  milestoneLabel: 'Milestone 2',
  freelancerName: 'Bagus Pratama',
  dplLabel: 'Dosen Pembimbing (DPL)',
  statusBadge: 'Terkirim ke Mahasiswa • Menunggu Pengerjaan Revisi',
  ticketNumber: '#REV-2024-\nKRAKATAU-02',
  submitTime: 'Hari ini, 14:35\nWIB',
  remainingQuotaText: '1 dari 2 kali tersisa',
  points: [
    {
      id: 'pt-1',
      title: 'Alur Checkout & Keranjang Belanja',
      description:
        'Perbaikan langkah konfirmasi pesanan, kejelasan rincian diskon ongkir, dan penataan ulang tombol',
      iconType: 'cart',
    },
    {
      id: 'pt-2',
      title: 'Skema Warna & Identitas Brand',
      description:
        'Penyesuaian konsistensi palet Earthy Robusta Brown pada modul kartu menu kopi dan status...',
      iconType: 'palette',
    },
  ] as RevisionPointItem[],
  deadlineText: 'Maks. 2×24 Jam',
  deadlineEtaText: '(Lusa, 14:35 WIB)',
  attachmentsSummary: '2 Dokumen Pendukung',
  attachments: [
    {
      id: 'att-1',
      fileName: 'mockup_checkout_feedback.pn',
      type: 'image',
    },
    {
      id: 'att-2',
      fileName: 'catatan_palet_warna.pdf',
      type: 'pdf',
    },
  ] as RevisionAttachmentChip[],
  stepOneTime: '14:35 WIB',
  stepOneTitle: 'Catatan Revisi Diterima',
  stepOneDesc:
    'Notifikasi push dan instruksi lembar revisi otomatis terkirim ke dashboard mahasiswa dan DPL.',
  stepTwoTitle: 'Pengerjaan Revisi oleh\nMahasiswa',
  stepTwoStatus: 'Sedang\nBerlangsung',
  stepTwoDesc:
    'Bagus Pratama sedang memperbarui wireframe Figma dengan pendampingan teknis DPL TRPL.',
  stepThreeTitle: 'Unggah Ulang & Deliverable Review v2',
  stepThreeDesc:
    'Anda akan menerima notifikasi instan saat berkas v2 siap untuk ditinjau dan divalidasi kembali.',
};

export default function KlienRevisiTerkirimScreen({ navigation, route }: any) {
  const params = route?.params || {};
  const payload = params.revisionPayload || {};

  const projectTitle =
    params.projectTitle || DEFAULT_REVISION_DATA.projectTitle;
  const milestoneLabel =
    params.milestoneLabel || DEFAULT_REVISION_DATA.milestoneLabel;
  const freelancerName =
    params.freelancerName || DEFAULT_REVISION_DATA.freelancerName;
  const statusBadge = params.statusBadge || DEFAULT_REVISION_DATA.statusBadge;
  const ticketNumber =
    params.ticketNumber || DEFAULT_REVISION_DATA.ticketNumber;
  const submitTime = params.submitTime || DEFAULT_REVISION_DATA.submitTime;
  const remainingQuotaText =
    params.remainingQuotaText || DEFAULT_REVISION_DATA.remainingQuotaText;

  const points: RevisionPointItem[] =
    payload.points && payload.points.length > 0
      ? payload.points
      : payload.description
        ? [
            {
              id: 'pt-custom',
              title: 'Catatan Perbaikan Deliverable',
              description: payload.description,
              iconType: 'palette',
            },
          ]
        : DEFAULT_REVISION_DATA.points;

  const deadlineText =
    payload.turnaround === '3x24'
      ? 'Maks. 3×24 Jam'
      : payload.turnaround === 'custom'
        ? 'Kesepakatan Khusus'
        : params.deadlineText || DEFAULT_REVISION_DATA.deadlineText;

  const deadlineEtaText =
    params.deadlineEtaText || DEFAULT_REVISION_DATA.deadlineEtaText;

  const attachments: RevisionAttachmentChip[] =
    payload.attachments && payload.attachments.length > 0
      ? payload.attachments.map((att: any, idx: number) => ({
          id: att.id || `att-${idx}`,
          fileName: att.fileName || `lampiran_${idx + 1}`,
          type: att.type === 'pdf' ? 'pdf' : 'image',
        }))
      : DEFAULT_REVISION_DATA.attachments;

  const attachmentsSummary =
    payload.attachments && payload.attachments.length > 0
      ? `${attachments.length} Dokumen Pendukung`
      : params.attachmentsSummary || DEFAULT_REVISION_DATA.attachmentsSummary;

  const handleCopyTicket = () => {
    const cleanTicket = ticketNumber.replace(/\n+/g, '');
    if (Clipboard?.setString) {
      Clipboard.setString(cleanTicket);
    }
    Alert.alert('Nomor Tiket Disalin', cleanTicket);
  };

  const handleOk = () => {
    const cleanTicket = ticketNumber.replace(/\n+/g, '');
    const newNotification = {
      id: `notif-rev-${Date.now()}`,
      type: 'revision_sent',
      title: 'Permintaan Revisi Berhasil Terkirim',
      message: `Catatan revisi (${cleanTicket}) untuk ${projectTitle} telah dikirim ke ${freelancerName}.`,
      time: 'Baru saja',
      orderId: params.orderId,
      projectTitle,
      freelancerName,
      unread: true,
    };

    if (navigation?.navigate) {
      navigation.navigate('KlienNotifikasi', {
        orderId: params.orderId,
        projectTitle,
        newNotification,
      });
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const handleHeaderBack = () => {
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienAjukanRevisiScreen', {
        orderId: params.orderId,
        projectTitle,
        freelancerName,
        freelancerMajor: params.freelancerMajor,
      });
    }
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.bgPage}
        translucent={false}
      />

      {/* Top Header */}
      <View style={s.topBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleHeaderBack}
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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}>
        {/* Hero Confirmation Block */}
        <View style={s.heroSection}>
          <View style={s.heroBadgeWrap}>
            <View style={s.heroCircle}>
              <Image
                source={ASSETS.heroRevisionSync}
                style={s.heroSyncImg}
                resizeMode="contain"
              />
            </View>
            <View style={s.heroCheckBubble}>
              <Image
                source={ASSETS.heroBadgeCheck}
                style={s.heroCheckImg}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={s.statusPill}>
            <View style={s.statusDot} />
            <Text style={s.statusPillText}>{statusBadge}</Text>
          </View>

          <Text style={s.heroTitle}>
            {'Permintaan Revisi Berhasil\nTerkirim!'}
          </Text>

          <Text style={s.heroSubtitle}>
            {'Catatan perbaikan deliverable '}
            <Text style={s.heroBold}>{milestoneLabel}</Text>
            {' untuk\nproyek '}
            <Text style={s.heroBold}>{projectTitle}</Text>
            {' telah\nditeruskan secara resmi kepada '}
            <Text style={s.heroBold}>{freelancerName}</Text>
            {' dan\ndimonitor '}
            <Text style={s.heroBold}>{DEFAULT_REVISION_DATA.dplLabel}</Text>
            {'.'}
          </Text>
        </View>

        {/* Ticket & Quota Summary Card */}
        <View style={s.card}>
          <View style={s.ticketTopRow}>
            <View style={s.ticketLeftCol}>
              <Text style={s.metaUpperLabel}>NOMOR TIKET REVISI</Text>
              <Text style={s.ticketNumberText}>{ticketNumber}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleCopyTicket}
              style={s.copyBtn}>
              <Image
                source={ASSETS.copyTicketIcon}
                style={s.copyIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <View style={s.ticketRightCol}>
              <Text style={s.metaUpperLabelRight}>WAKTU SUBMIT</Text>
              <Text style={s.submitTimeText}>{submitTime}</Text>
            </View>
          </View>

          <View style={s.cardDivider} />

          <View style={s.quotaRow}>
            <View style={s.quotaLeftRow}>
              <Image
                source={ASSETS.quotaNoteIcon}
                style={s.quotaIcon}
                resizeMode="contain"
              />
              <Text style={s.quotaLabelText}>Sisa Kuota Revisi Proyek:</Text>
            </View>

            <View style={s.quotaBadge}>
              <Text style={s.quotaBadgeText}>{remainingQuotaText}</Text>
            </View>
          </View>
        </View>

        {/* Rincian Poin & Target Revisi Card */}
        <View style={s.card}>
          <View style={s.pointsHeaderRow}>
            <View style={s.pointsTitleLeft}>
              <View style={s.pointsHeaderIconBox}>
                <Image
                  source={ASSETS.pointsClipboardIcon}
                  style={s.pointsHeaderIcon}
                  resizeMode="contain"
                />
              </View>
              <Text numberOfLines={1} style={s.cardHeadingFlex}>
                Rincian Poin & Target Revisi
              </Text>
            </View>

            <View style={s.countPill}>
              <Text style={s.countPillText}>
                {`${points.length} Poin Catatan`}
              </Text>
            </View>
          </View>

          <View style={s.pointsListStack}>
            {points.map(pt => (
              <View key={pt.id} style={s.pointSubCard}>
                <View style={s.pointIconCircle}>
                  <Image
                    source={
                      pt.iconType === 'cart'
                        ? ASSETS.pointCartIcon
                        : ASSETS.pointPaletteIcon
                    }
                    style={s.pointIconImg}
                    resizeMode="contain"
                  />
                </View>

                <View style={s.pointTextCol}>
                  <Text style={s.pointTitleText}>{pt.title}</Text>
                  <Text style={s.pointDescText}>{pt.description}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Tenggat Serah Revisi */}
          <View style={s.infoRowBox}>
            <Image
              source={ASSETS.clockDeadlineIcon}
              style={s.infoRowIcon}
              resizeMode="contain"
            />
            <View style={s.infoRowTextCol}>
              <Text style={s.infoRowSmallLabel}>Tenggat Serah Revisi</Text>
              <Text style={s.infoRowBoldLine}>
                <Text style={s.infoRowBoldValue}>{`${deadlineText} `}</Text>
                <Text style={s.infoRowEtaText}>{deadlineEtaText}</Text>
              </Text>
            </View>
          </View>

          {/* Lampiran Berkas Acuan */}
          <View style={s.infoRowBoxLast}>
            <Image
              source={ASSETS.paperclipIcon}
              style={s.infoRowIcon}
              resizeMode="contain"
            />
            <View style={s.infoRowTextCol}>
              <Text style={s.infoRowSmallLabel}>Lampiran Berkas Acuan</Text>
              <Text style={s.infoRowBoldValue}>{attachmentsSummary}</Text>
            </View>
          </View>

          {/* Attachment Chips */}
          {attachments.length > 0 && (
            <View style={s.chipsStack}>
              {attachments.map(att => (
                <View key={att.id} style={s.fileChip}>
                  <Image
                    source={
                      att.type === 'pdf'
                        ? ASSETS.filePdfChipIcon
                        : ASSETS.fileImageChipIcon
                    }
                    style={[
                      s.fileChipIcon,
                      att.type === 'pdf' && s.fileChipIconPdf,
                    ]}
                    resizeMode="contain"
                  />
                  <Text numberOfLines={1} style={s.fileChipText}>
                    {att.fileName}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Alur Supervisi Akademik Card */}
        <View style={s.card}>
          <View style={s.supervisionHeaderRow}>
            <View style={s.supervisionLeftRow}>
              <View style={s.supervisionIconBox}>
                <Image
                  source={ASSETS.graduationCapIcon}
                  style={s.supervisionIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={s.supervisionTitleCol}>
                <Text style={s.cardHeading}>Alur Supervisi Akademik</Text>
                <Text style={s.supervisionSubtitle}>
                  Protokol Penjaminan Mutu Polinela
                </Text>
              </View>
            </View>

            <View style={s.dplActivePill}>
              <Text style={s.dplActiveText}>DPL Aktif</Text>
            </View>
          </View>

          <View style={s.timelineStack}>
            {/* Step 1 */}
            <View style={s.timelineRow}>
              <View style={s.stepDoneCircle}>
                <Image
                  source={ASSETS.stepDoneCheckIcon}
                  style={s.stepDoneCheckImg}
                  resizeMode="contain"
                />
              </View>

              <View style={s.timelineContentCol}>
                <View style={s.timelineTopLine}>
                  <Text style={s.stepTitleDone}>
                    {DEFAULT_REVISION_DATA.stepOneTitle}
                  </Text>
                  <Text style={s.stepTimeText}>
                    {DEFAULT_REVISION_DATA.stepOneTime}
                  </Text>
                </View>
                <Text style={s.stepDescText}>
                  {DEFAULT_REVISION_DATA.stepOneDesc}
                </Text>
              </View>
            </View>

            {/* Step 2 */}
            <View style={s.timelineRow}>
              <View style={s.stepActiveCircle}>
                <Image
                  source={ASSETS.stepActiveUserIcon}
                  style={s.stepActiveUserImg}
                  resizeMode="contain"
                />
              </View>

              <View style={s.timelineContentCol}>
                <View style={s.timelineTopLine}>
                  <Text style={s.stepTitleActive}>
                    {DEFAULT_REVISION_DATA.stepTwoTitle}
                  </Text>
                  <View style={s.ongoingInlineRow}>
                    <View style={s.ongoingDot} />
                    <Text style={s.ongoingText}>
                      {DEFAULT_REVISION_DATA.stepTwoStatus}
                    </Text>
                  </View>
                </View>
                <Text style={s.stepDescText}>
                  {DEFAULT_REVISION_DATA.stepTwoDesc}
                </Text>
              </View>
            </View>

            {/* Step 3 */}
            <View style={s.timelineRow}>
              <View style={s.stepPendingCircle}>
                <Image
                  source={ASSETS.stepPendingDocIcon}
                  style={s.stepPendingDocImg}
                  resizeMode="contain"
                />
              </View>

              <View style={s.timelineContentCol}>
                <Text style={s.stepTitlePending}>
                  {DEFAULT_REVISION_DATA.stepThreeTitle}
                </Text>
                <Text style={s.stepDescText}>
                  {DEFAULT_REVISION_DATA.stepThreeDesc}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Bottom Action */}
        <View style={s.bottomActionsWrap}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleOk}
            style={s.okBtn}>
            <Text style={s.okBtnText}>Oke</Text>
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
    paddingTop: Platform.OS === 'android' ? 56 : 32,
    paddingBottom: 14,
    paddingHorizontal: 14,
    backgroundColor: COLORS.bgPage,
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
    fontSize: 18,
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
    paddingTop: 8,
    paddingBottom: 28,
    gap: 14,
  },

  heroSection: {
    alignItems: 'center',
    paddingTop: 6,
    paddingBottom: 4,
  },
  heroBadgeWrap: {
    width: 108,
    height: 108,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroCircle: {
    width: 98,
    height: 98,
    borderRadius: 49,
    backgroundColor: COLORS.heroCircleBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroSyncImg: {
    width: 48,
    height: 48,
    tintColor: COLORS.blueAccent,
  },
  heroCheckBubble: {
    position: 'absolute',
    right: 2,
    bottom: 4,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCheckImg: {
    width: 16,
    height: 16,
    tintColor: COLORS.white,
  },

  statusPill: {
    marginTop: 14,
    backgroundColor: COLORS.cyanPillBg,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.tealText,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.tealText,
  },

  heroTitle: {
    marginTop: 14,
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    lineHeight: 30,
  },
  heroSubtitle: {
    marginTop: 10,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20.5,
    paddingHorizontal: 6,
  },
  heroBold: {
    fontWeight: '800',
    color: COLORS.navy,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  ticketTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ticketLeftCol: {
    flex: 1,
  },
  metaUpperLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 0.4,
  },
  ticketNumberText: {
    marginTop: 4,
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 20,
  },
  copyBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  copyIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.textMuted,
  },
  ticketRightCol: {
    alignItems: 'flex-end',
  },
  metaUpperLabelRight: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 0.4,
    textAlign: 'right',
  },
  submitTimeText: {
    marginTop: 4,
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 19,
    textAlign: 'right',
  },
  cardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 13,
  },
  quotaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  quotaLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flexShrink: 1,
  },
  quotaIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.blueAccent,
  },
  quotaLabelText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  quotaBadge: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  quotaBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.blueBadgeText,
  },

  pointsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  pointsTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flex: 1,
  },
  pointsHeaderIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointsHeaderIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.blueAccent,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },
  cardHeadingFlex: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  countPill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  countPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },

  pointsListStack: {
    marginTop: 13,
    gap: 10,
  },
  pointSubCard: {
    backgroundColor: COLORS.blueSoft,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  pointIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.blueBadgeBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  pointIconImg: {
    width: 17,
    height: 17,
    tintColor: COLORS.blueAccent,
  },
  pointTextCol: {
    flex: 1,
  },
  pointTitleText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  pointDescText: {
    marginTop: 3,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17.5,
  },

  infoRowBox: {
    marginTop: 11,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  infoRowBoxLast: {
    marginTop: 9,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  infoRowIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.blueAccent,
  },
  infoRowTextCol: {
    flex: 1,
  },
  infoRowSmallLabel: {
    fontSize: 11.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  infoRowBoldLine: {
    marginTop: 2,
  },
  infoRowBoldValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  infoRowEtaText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.blueAccent,
  },

  chipsStack: {
    marginTop: 11,
    gap: 8,
    alignItems: 'flex-start',
  },
  fileChip: {
    backgroundColor: '#DCEEFB',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    maxWidth: '100%',
  },
  fileChipIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  fileChipIconPdf: {
    tintColor: '#DC2626',
  },
  fileChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.tealText,
    flexShrink: 1,
  },

  supervisionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  supervisionLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  supervisionIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  supervisionIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.blueAccent,
  },
  supervisionTitleCol: {
    flex: 1,
  },
  supervisionSubtitle: {
    marginTop: 1,
    fontSize: 11.5,
    color: COLORS.textSecondary,
  },
  dplActivePill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  dplActiveText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.blueBadgeText,
  },

  timelineStack: {
    marginTop: 16,
    gap: 16,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepDoneCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepDoneCheckImg: {
    width: 14,
    height: 14,
    tintColor: COLORS.white,
  },
  stepActiveCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.blueBadgeBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepActiveUserImg: {
    width: 16,
    height: 16,
    tintColor: COLORS.blueAccent,
  },
  stepPendingCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepPendingDocImg: {
    width: 15,
    height: 15,
    tintColor: COLORS.textMuted,
  },
  timelineContentCol: {
    flex: 1,
  },
  timelineTopLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  stepTitleDone: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  stepTitleActive: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 19,
  },
  stepTitlePending: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  stepTimeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  ongoingInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ongoingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.tealText,
  },
  ongoingText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.tealText,
    lineHeight: 15,
  },
  stepDescText: {
    marginTop: 3,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17.5,
  },

  bottomActionsWrap: {
    marginTop: 4,
    alignItems: 'center',
  },
  okBtn: {
    width: '100%',
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },
});