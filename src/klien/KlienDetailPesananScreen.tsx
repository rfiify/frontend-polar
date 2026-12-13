import React, { useEffect, useState } from 'react';
import { ordersApi } from '../services/orders.api';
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
  TouchableOpacity,
  View,
} from 'react-native';

const ASSETS: Record<string, ImageSourcePropType> = {
  back: require('../assets/klien/negosiasi/iconBack.png'),
  clockStatus: require('../assets/klien/dashboardKlien/iconClock.png'),
  verifiedBadge: require('../assets/klien/detailPesanan/iconVerified.png'),
  chatBubble: require('../assets/klien/detailPesanan/iconChat.png'),
  calendar: require('../assets/klien/detailPesanan/iconCalendar.png'),
  clockSmall: require('../assets/klien/dashboardKlien/iconClock.png'),
  shieldCheck: require('../assets/klien/pembayaran/iconShield.png'),
  docFile: require('../assets/klien/detailPesanan/iconDoc.png'),
  pdfFile: require('../assets/klien/detailPesanan/iconPdf.png'),
  eye: require('../assets/klien/detailPesanan/iconEye.png'),
  download: require('../assets/klien/pembayaran/iconDownload.png'),
  supportHeadset: require('../assets/klien/detailPesanan/iconSupport.png'),
};

const COLORS = {
  navyDeep: '#0E2941',
  navy: '#123447',
  blue: '#1E6495',
  blueBadgeBg: '#D8ECFC',
  blueBadgeText: '#1E6495',
  statusCardBg: '#EFF6FC',
  statusCardBorder: '#DCEBFA',
  statusIconBoxBg: '#CFE6FA',
  percentPillBg: '#B8F2E6',
  percentPillText: '#0B5D4E',
  progressTrackBg: '#D8E5F2',
  progressFillColor: '#1E5B8A',
  activePhaseBg: '#F0F7FE',
  activePhaseBorder: '#D3E6F8',
  activePhasePillBg: '#D8ECFC',
  activePhasePillText: '#1E6495',
  waitingPhasePillBg: '#EDF2F7',
  waitingPhasePillText: '#64748B',
  escrowBannerBg: '#DDF7F2',
  escrowBannerBorder: '#BCEEE4',
  escrowBannerText: '#0F4C44',
  docTileBg: '#EBF2FA',
  background: '#F7FAFC',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  border: '#E2E8F0',
  greenText: '#0F766E',
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      orderId?: string;
      projectTitle?: string;
      freelancerName?: string;
      amount?: number | string;
      methodLabel?: string;
      status?: string;
    };
  };
};

const parseAmount = (raw?: number | string): number => {
  if (typeof raw === 'number' && !Number.isNaN(raw)) {
    return raw;
  }
  if (typeof raw === 'string') {
    const digitsOnly = raw.replace(/[^\d]/g, '');
    const parsed = parseInt(digitsOnly, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return 1350000;
};

const formatRupiah = (value: number): string => {
  const formatted = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${formatted}`;
};

const getInitials = (name: string): string => {
  const cleaned = name.replace(/\(.*?\)/g, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'BP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const KlienDetailPesananScreen = ({ navigation, route }: Props) => {
  const params = route?.params || {};
  const [orderDetail, setOrderDetail] = useState<any>(null);

  const rawOrderId = params.orderId;
  useEffect(() => {
    if (!rawOrderId || String(rawOrderId).startsWith('#')) return;
    let mounted = true;
    ordersApi
      .detail(rawOrderId)
      .then(res => {
        if (mounted && res?.data) setOrderDetail(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [rawOrderId]);

  const orderId = orderDetail?.id ? `#ORD-${orderDetail.id}` : rawOrderId || '#ORD';
  const projectTitle =
    orderDetail?.title ||
    params.projectTitle ||
    'Pesanan Proyek POLAR';
  const rawFreelancer = (orderDetail?.student_name || params.freelancerName || '').trim();
  const isDefaultTeamLabel =
    !rawFreelancer || rawFreelancer.toLowerCase().includes('tim lab rpl');
  const freelancerName = isDefaultTeamLabel
    ? 'Mahasiswa POLAR'
    : rawFreelancer.replace(/\(.*?\)/g, '').trim();
  const projectAmount = orderDetail?.total_amount
    ? Number(orderDetail.total_amount)
    : parseAmount(params.amount);
  const phaseAmount = Math.round(projectAmount / 2);
  const methodLabel = params.methodLabel || 'Escrow POLAR';

  const handleOpenChat = () => {
    navigation.navigate('KlienChat', {
      freelancerName,
      projectTitle,
      orderId,
    });
  };

  const handleMediation = () => {
    Alert.alert(
      'Bantuan & Mediasi',
      `Ajukan bantuan atau mediasi untuk pesanan ${orderId} bersama tim POLAR Polinela.`,
    );
  };

  const handlePreviewDoc = (docName: string) => {
    Alert.alert('Pratinjau Dokumen', `Membuka pratinjau ${docName}.`);
  };

  const handleDownloadDoc = (docName: string) => {
    Alert.alert('Unduh Dokumen', `Mengunduh ${docName}...`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Header */}
      <View style={styles.headerWrapper}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backBtn}
            activeOpacity={0.75}
            onPress={() => navigation.goBack()}>
            <Image
              source={ASSETS.back}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Detail Pesanan</Text>

          <View style={styles.orderChip}>
            <Text style={styles.orderChipText}>{orderId}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Status Sedang Dikerjakan Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusTopRow}>
            <View style={styles.statusIconBox}>
              <Image
                source={ASSETS.clockStatus}
                style={styles.statusIcon}
                resizeMode="contain"
              />
            </View>

            <View style={styles.statusTextCol}>
              <View style={styles.statusTitleRow}>
                <Text style={styles.statusTitle}>Sedang Dikerjakan</Text>
                <View style={styles.percentPill}>
                  <Text style={styles.percentPillText}>15%</Text>
                </View>
              </View>

              <Text style={styles.statusDesc}>
                Freelancer sedang mengerjakan Fase 1. Dana tetap aman di Escrow
                Polinela.
              </Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '18%' }]} />
          </View>

          <View style={styles.progressMetaRow}>
            <Text style={styles.progressMetaLeft}>Progres Keseluruhan</Text>
            <Text style={styles.progressMetaRight}>Baru Dimulai</Text>
          </View>
        </View>

        {/* Proyek Aktif & Freelancer Card */}
        <View style={styles.projectCard}>
          <Text style={styles.activeLabel}>Proyek Aktif</Text>
          <Text style={styles.projectTitle}>{projectTitle}</Text>

          <View style={styles.sectionDivider} />

          <View style={styles.freelancerRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>
                {getInitials(freelancerName)}
              </Text>
            </View>

            <View style={styles.freelancerInfoCol}>
              <View style={styles.freelancerNameRow}>
                <Text style={styles.freelancerName}>{freelancerName}</Text>
                <Image
                  source={ASSETS.verifiedBadge}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />
              </View>
              <Text
                style={styles.freelancerSub}
                numberOfLines={1}
                ellipsizeMode="tail">
                D4 TRPL Polinela • Smt 7 • Terverifikasi
              </Text>
            </View>

            <TouchableOpacity
              style={styles.chatChipBtn}
              activeOpacity={0.8}
              onPress={handleOpenChat}>
              <Image
                source={ASSETS.chatBubble}
                style={styles.chatChipIcon}
                resizeMode="contain"
              />
              <Text style={styles.chatChipText}>Chat</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionDivider} />

          <View style={styles.estimateRow}>
            <View style={styles.estimateLeft}>
              <Image
                source={ASSETS.calendar}
                style={styles.calendarIcon}
                resizeMode="contain"
              />
              <Text style={styles.estimateLabel}>Estimasi Selesai</Text>
            </View>

            <Text style={styles.estimateValue}>
              18 April 2025 (14 Hari Kerja)
            </Text>
          </View>
        </View>

        {/* Progres Milestone Card */}
        <View style={styles.milestoneCard}>
          <View style={styles.milestoneHeaderRow}>
            <Text style={styles.cardHeadingNoMargin}>Progres Milestone</Text>
            <View style={styles.tefaBadge}>
              <Text style={styles.tefaBadgeText}>Skema 2 Fase TEFA</Text>
            </View>
          </View>

          {/* Fase 1 */}
          <View style={styles.phaseActiveBox}>
            <View style={styles.phaseTopRow}>
              <Text style={styles.phaseActiveMeta}>
                Fase 1 (50% • {formatRupiah(phaseAmount)})
              </Text>
              <View style={styles.phaseActivePill}>
                <View style={styles.phaseActiveDot} />
                <Text style={styles.phaseActivePillText}>Sedang Dikerjakan</Text>
              </View>
            </View>

            <Text style={styles.phaseTitle}>Wireframe & API Setup</Text>

            <View style={styles.phaseEstRow}>
              <Image
                source={ASSETS.clockSmall}
                style={styles.phaseEstIcon}
                resizeMode="contain"
              />
              <Text style={styles.phaseEstText}>Estimasi 7 hari</Text>
            </View>
          </View>

          {/* Fase 2 */}
          <View style={styles.phaseWaitingBox}>
            <View style={styles.phaseTopRow}>
              <Text style={styles.phaseWaitingMeta}>
                Fase 2 (50% • {formatRupiah(phaseAmount)})
              </Text>
              <View style={styles.phaseWaitingPill}>
                <Text style={styles.phaseWaitingPillText}>Menunggu Fase 1</Text>
              </View>
            </View>

            <Text style={styles.phaseTitle}>Integrasi Midtrans & QA</Text>

            <View style={styles.phaseEstRow}>
              <Image
                source={ASSETS.clockSmall}
                style={styles.phaseEstIcon}
                resizeMode="contain"
              />
              <Text style={styles.phaseEstText}>Estimasi 7 hari</Text>
            </View>
          </View>
        </View>

        {/* Rincian Pembayaran & Escrow Card */}
        <View style={styles.sectionCard}>
          <Text style={styles.cardHeading}>Rincian Pembayaran & Escrow</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Nilai Proyek Disepakati</Text>
            <Text style={styles.detailValueBold}>
              {formatRupiah(projectAmount)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Biaya Tata Kelola Kampus</Text>
            <Text style={styles.detailSubsidy}>Rp 0 (Subsidi BLU)</Text>
          </View>

          <View style={styles.detailRowTop}>
            <Text style={styles.detailLabel}>{'Metode\nPembayaran'}</Text>
            <Text style={styles.detailMethodRight}>
              {methodLabel + ' (Lunas •\nMidtrans)'}
            </Text>
          </View>

          <View style={styles.escrowLockedBanner}>
            <Image
              source={ASSETS.shieldCheck}
              style={styles.escrowLockedIcon}
              resizeMode="contain"
            />
            <Text style={styles.escrowLockedText}>
              Terkunci Aman di Escrow Polinela
            </Text>
          </View>
        </View>

        {/* Dokumen & Kontrak Card */}
        <View style={styles.sectionCard}>
          <Text style={styles.cardHeading}>Dokumen & Kontrak</Text>

          {/* Doc 1 */}
          <View style={styles.docRowCard}>
            <View style={styles.docLeftIconBox}>
              <Image
                source={ASSETS.docFile}
                style={styles.docTypeIcon}
                resizeMode="contain"
              />
            </View>

            <View style={styles.docTextCol}>
              <Text
                style={styles.docTitle}
                numberOfLines={1}
                ellipsizeMode="tail">
                SPK Digital Resmi (#SPK-2048)
              </Text>
              <Text style={styles.docSubtitle}>Kontrak Kerja Sama</Text>
            </View>

            <TouchableOpacity
              style={styles.docActionBtn}
              activeOpacity={0.75}
              onPress={() => handleDownloadDoc('SPK_Digital_Resmi_#SPK-2048.pdf')}>
              <Image
                source={ASSETS.download}
                style={styles.docActionIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* Doc 2 */}
          <View style={styles.docRowCardLast}>
            <View style={styles.docLeftIconBox}>
              <Image
                source={ASSETS.pdfFile}
                style={styles.docTypeIcon}
                resizeMode="contain"
              />
            </View>

            <View style={styles.docTextCol}>
              <Text
                style={styles.docTitle}
                numberOfLines={1}
                ellipsizeMode="tail">
                SRS_Payment_Flow_v1.pdf
              </Text>
              <Text style={styles.docSubtitle}>Spesifikasi Teknis</Text>
            </View>

            <TouchableOpacity
              style={styles.docActionBtn}
              activeOpacity={0.75}
              onPress={() => handlePreviewDoc('SRS_Payment_Flow_v1.pdf')}>
              <Image
                source={ASSETS.eye}
                style={styles.docActionIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.docActionBtn}
              activeOpacity={0.75}
              onPress={() => handleDownloadDoc('SRS_Payment_Flow_v1.pdf')}>
              <Image
                source={ASSETS.download}
                style={styles.docActionIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.primaryChatBtn}
          activeOpacity={0.88}
          onPress={handleOpenChat}>
          <Image
            source={ASSETS.chatBubble}
            style={styles.primaryChatIcon}
            resizeMode="contain"
          />
          <Text style={styles.primaryChatText}>
            Chat dengan {freelancerName}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.mediationBtn}
          activeOpacity={0.75}
          onPress={handleMediation}>
          <Image
            source={ASSETS.supportHeadset}
            style={styles.mediationIcon}
            resizeMode="contain"
          />
          <Text style={styles.mediationText}>Butuh Bantuan / Ajukan Mediasi</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default KlienDetailPesananScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  headerWrapper: {
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 6 : 8,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerBar: {
    height: 56,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  backBtn: {
    width: 32,
    height: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backIcon: {
    width: 21,
    height: 21,
    tintColor: COLORS.textPrimary,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  orderChip: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  orderChipText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },

  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 14,
    paddingBottom: 20,
  },

  statusCard: {
    backgroundColor: COLORS.statusCardBg,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.statusCardBorder,
    padding: 15,
    marginBottom: 14,
  },
  statusTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  statusIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.statusIconBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.navyDeep,
  },
  statusTextCol: {
    flex: 1,
  },
  statusTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  statusTitle: {
    fontSize: 16.5,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  percentPill: {
    backgroundColor: COLORS.percentPillBg,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  percentPillText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.percentPillText,
  },
  statusDesc: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.progressTrackBg,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: COLORS.progressFillColor,
  },
  progressMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressMetaLeft: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  progressMetaRight: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.blue,
  },

  projectCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 14,
  },
  activeLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '600',
    marginBottom: 4,
  },
  projectTitle: {
    fontSize: 16.5,
    fontWeight: '900',
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#EDF2F7',
    marginVertical: 14,
  },
  freelancerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
  },
  freelancerInfoCol: {
    flex: 1,
  },
  freelancerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  freelancerName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  verifiedIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.blue,
  },
  freelancerSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  chatChipBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 5,
    backgroundColor: COLORS.white,
  },
  chatChipIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.navyDeep,
  },
  chatChipText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navyDeep,
  },
  estimateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  estimateLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  calendarIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.textMuted,
  },
  estimateLabel: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  estimateValue: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  milestoneCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 14,
  },
  milestoneHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 14,
  },
  cardHeadingNoMargin: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  cardHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  tefaBadge: {
    backgroundColor: '#F1F5F9',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tefaBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  phaseActiveBox: {
    backgroundColor: COLORS.activePhaseBg,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.activePhaseBorder,
    padding: 14,
    marginBottom: 11,
  },
  phaseWaitingBox: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  phaseTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 5,
  },
  phaseActiveMeta: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.blue,
  },
  phaseWaitingMeta: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  phaseActivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.activePhasePillBg,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3,
    gap: 5,
  },
  phaseActiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.activePhasePillText,
  },
  phaseActivePillText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.activePhasePillText,
  },
  phaseWaitingPill: {
    backgroundColor: COLORS.waitingPhasePillBg,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  phaseWaitingPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.waitingPhasePillText,
  },
  phaseTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 7,
  },
  phaseEstRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  phaseEstIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.textMuted,
  },
  phaseEstText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 14,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 11,
  },
  detailRowTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 14,
  },
  detailLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
    lineHeight: 18,
  },
  detailValueBold: {
    fontSize: 14.5,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  detailSubsidy: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.greenText,
  },
  detailMethodRight: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'right',
    lineHeight: 18,
  },
  escrowLockedBanner: {
    backgroundColor: COLORS.escrowBannerBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.escrowBannerBorder,
    paddingVertical: 11,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  escrowLockedIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.escrowBannerText,
  },
  escrowLockedText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.escrowBannerText,
  },

  docRowCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 10,
  },
  docRowCardLast: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  docLeftIconBox: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: COLORS.docTileBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docTypeIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.blue,
  },
  docTextCol: {
    flex: 1,
  },
  docTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  docSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  docActionBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docActionIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navyDeep,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 22 : 24,
    marginBottom: 4,
  },
  primaryChatBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginBottom: 8,
  },
  primaryChatIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.white,
  },
  primaryChatText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  mediationBtn: {
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  mediationIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.textSecondary,
  },
  mediationText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
});