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
  avatarBagus: require('../assets/klien/review/avatarBagusPratama.png'),
  graduationCap: require('../assets/klien/review/iconGraduationCap.png'),
  folderDetail: require('../assets/klien/review/iconFolderDetail.png'),
  notesEdit: require('../assets/klien/review/iconNotesEdit.png'),
  chatBubble: require('../assets/klien/review/iconChatBubble.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#092A40',
  blueAccent: '#1B689B',
  blueSoft: '#EBF4FB',
  blueBadgeBg: '#D6ECFC',
  blueBadgeText: '#175D8B',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  border: '#E5ECF1',
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      orderId?: number | string;
      projectCode?: string;
      projectTitle?: string;
      milestoneLabel?: string;
      amountLabel?: string;
      escrowTxId?: string;
      completionTime?: string;
      escrowSource?: string;
      recipientAccount?: string;
      freelancerName?: string;
      freelancerMajor?: string;
      freelancerBadge?: string;
      freelancerRating?: string;
      dplName?: string;
      approvedFileName?: string;
      bastNumber?: string;
    };
  };
};

export default function KlienDanaDirilisScreen({ navigation, route }: Props) {
  const [copied, setCopied] = useState(false);
  const [orderDetail, setOrderDetail] = useState<any>(null);

  const params = route?.params || {};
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
  const milestoneLabel = params.milestoneLabel || 'Penyelesaian Proyek';
  const amountLabel = orderDetail?.total_amount
    ? `Rp ${Number(orderDetail.total_amount).toLocaleString('id-ID')}`
    : params.amountLabel || 'Rp 0';
  const escrowTxId =
    params.escrowTxId || (orderId ? `#ESC-${orderId}` : '#ESC');
  const completionTime = orderDetail?.completed_at
    ? String(orderDetail.completed_at).slice(0, 16).replace('T', ' ')
    : params.completionTime || 'Baru saja';
  const escrowSource =
    params.escrowSource || 'Rekening Escrow POLAR';
  const recipientAccount =
    params.recipientAccount || 'Rekening Mahasiswa Terdaftar';
  const freelancerName = orderDetail?.student_name || params.freelancerName || 'Mahasiswa POLAR';
  const freelancerMajor =
    params.freelancerMajor || 'Talenta POLAR';
  const freelancerBadge = params.freelancerBadge || 'Talenta Terverifikasi';
  const freelancerRating = params.freelancerRating || '5.0';
  const dplName = params.dplName || 'Admin / Supervisi POLAR';
  const approvedFileName =
    params.approvedFileName || 'Deliverable_Final';
  const bastNumber = params.bastNumber || (orderId ? `BAST/POLAR/${orderId}` : 'BAST/POLAR');

  const handleBack = () => {
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('DashboardKlien');
    }
  };

  const handleCopyTxId = () => {
    try {
      Clipboard.setString(escrowTxId);
    } catch {
      // Abaikan jika Clipboard tidak tersedia di environment tertentu
    }
    setCopied(true);
    Alert.alert('Tersalin', `ID Transaksi ${escrowTxId} berhasil disalin.`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDone = () => {
    if (navigation?.navigate) {
      navigation.navigate('DashboardKlien');
    }
  };

  const handleReview = () => {
    if (navigation?.navigate) {
      navigation.navigate('KlienBeriUlasan', {
        orderId: params.orderId,
        projectTitle,
        milestoneLabel,
        amountLabel,
        freelancerName,
        freelancerMajor,
      });
    } else {
      Alert.alert(
        'Beri Ulasan',
        `Membuka form ulasan untuk ${freelancerName}.`,
      );
    }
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
        {/* Hero Status Card */}
        <View style={s.heroCard}>
          <View style={s.checkOuterRing}>
            <View style={s.checkInnerCircle}>
              <Image
                source={ASSETS.checkCircle}
                style={s.checkIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.checkSubBadge}>
              <Image
                source={ASSETS.verifiedBadge}
                style={s.checkSubIcon}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={s.releasedPill}>
            <View style={s.releasedDot} />
            <Text style={s.releasedPillText}>
              Dana Berhasil Dicairkan ke Mahasiswa
            </Text>
          </View>

          <Text style={s.heroTitle}>{'Persetujuan Selesai &\nDana Dirilis!'}</Text>

          <Text style={s.heroBody}>
            {milestoneLabel} (
            <Text style={s.heroBodyBold}>{projectTitle}</Text>) telah
            disetujui. Dana komitmen sebesar{' '}
            <Text style={s.heroBodyBold}>{amountLabel}</Text> otomatis dialihkan
            dari Escrow Kampus ke dompet mahasiswa.
          </Text>

          <View style={s.nominalBox}>
            <Text style={s.nominalLabel}>Nominal Dicairkan</Text>
            <Text style={s.nominalValue}>{amountLabel}</Text>
          </View>
        </View>

        {/* Bukti Rilis Escrow Card */}
        <View style={s.card}>
          <View style={s.escrowHeaderRow}>
            <View style={s.escrowIconBox}>
              <Image
                source={ASSETS.notesEdit}
                style={s.escrowIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.escrowTitleCol}>
              <Text style={s.escrowTitle}>Bukti Rilis Escrow POLAR</Text>
              <Text style={s.escrowSubtitle}>
                Protokol Penjaminan BLU Polinela
              </Text>
            </View>
            <View style={s.lunasPill}>
              <Text style={s.lunasPillText}>Lunas</Text>
            </View>
          </View>

          <View style={s.txIdBox}>
            <View style={s.txIdLeftCol}>
              <Text style={s.txIdLabel}>{'ID Transaksi\nEscrow'}</Text>
              <Text style={s.txIdValue}>{escrowTxId}</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleCopyTxId}
              style={s.copyBtn}>
              <Text style={s.copyBtnText}>{copied ? '✓' : '❐'}</Text>
            </TouchableOpacity>
          </View>

          <View style={s.metaRowBetween}>
            <Text style={s.metaKey}>Waktu Penyelesaian</Text>
            <Text style={s.metaValRight}>{completionTime}</Text>
          </View>

          <View style={s.metaRowBetween}>
            <Text style={s.metaKey}>Penampung Asal</Text>
            <Text style={s.metaValRight}>{escrowSource}</Text>
          </View>

          <View style={s.metaRowBetween}>
            <Text style={s.metaKey}>{'Rekening\nPenerima'}</Text>
            <Text style={s.metaValRecipient}>{recipientAccount}</Text>
          </View>

          <View style={s.metaRowBetween}>
            <Text style={s.metaKey}>Status Proteksi</Text>
            <View style={s.protectionRightRow}>
              <Image
                source={ASSETS.verifiedBadge}
                style={s.protectionIcon}
                resizeMode="contain"
              />
              <Text style={s.protectionText}>100% Terverifikasi DPL</Text>
            </View>
          </View>
        </View>

        {/* Freelancer Card */}
        <View style={s.card}>
          <View style={s.freelancerRow}>
            <View style={s.avatarWrap}>
              <Image
                source={ASSETS.avatarBagus}
                style={s.avatarImg}
                resizeMode="cover"
              />
              <View style={s.capBadge}>
                <Image
                  source={ASSETS.graduationCap}
                  style={s.capBadgeIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={s.freelancerCol}>
              <View style={s.nameCheckRow}>
                <Text style={s.freelancerName}>{freelancerName}</Text>
                <View style={s.smallCheckCircle}>
                  <Image
                    source={ASSETS.checkCircle}
                    style={s.smallCheckIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              <Text style={s.freelancerMajor}>{freelancerMajor}</Text>

              <View style={s.badgeRatingRow}>
                <View style={s.vokasiBadge}>
                  <Text style={s.vokasiBadgeText}>{freelancerBadge}</Text>
                </View>
                <Text style={s.ratingText}>★ {freelancerRating}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Rangkaian Otomasi Terproses Card */}
        <View style={s.card}>
          <View style={s.automationHeaderRow}>
            <Image
              source={ASSETS.chatBubble}
              style={s.automationHeaderIcon}
              resizeMode="contain"
            />
            <Text style={s.automationHeaderTitle}>
              Rangkaian Otomasi Terproses
            </Text>
          </View>

          <View style={s.automationItemBox}>
            <View style={s.automationItemIconCircle}>
              <Image
                source={ASSETS.checkCircle}
                style={s.automationItemIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.automationItemTextCol}>
              <Text style={s.automationItemTitle}>
                Notifikasi Terkirim ke Dosen Pembimbing
              </Text>
              <Text style={s.automationItemDesc}>
                Laporan kelulusan milestone telah diarsipkan untuk portofolio
                akademik {freelancerName} dan disupervisi {dplName}.
              </Text>
            </View>
          </View>

          <View style={s.automationItemBox}>
            <View style={s.automationItemIconCircle}>
              <Image
                source={ASSETS.folderDetail}
                style={s.automationItemIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.automationItemTextCol}>
              <Text style={s.automationItemTitle}>
                Pengalihan Hak Cipta & Lisensi Desain
              </Text>
              <Text style={s.automationItemDesc}>
                Arsip aset{' '}
                <Text style={s.automationBold}>{approvedFileName}</Text> telah
                dipindahkan ke repositori kepemilikan penuh brand Anda.
              </Text>
            </View>
          </View>

          <View style={s.automationItemBox}>
            <View style={s.automationItemIconCircle}>
              <Image
                source={ASSETS.notesEdit}
                style={s.automationItemIcon}
                resizeMode="contain"
              />
            </View>
            <View style={s.automationItemTextCol}>
              <Text style={s.automationItemTitle}>
                BAST Digital Berstempel Elektronik
              </Text>
              <Text style={s.automationItemDesc}>
                Berita Acara Serah Terima nomor {bastNumber} sudah terbit dan
                berkekuatan hukum perdata kemitraan vokasi.
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Action Buttons */}
        <View style={s.actionsStack}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleDone}
            style={s.primaryBtn}>
            <Text style={s.primaryBtnText}>Oke</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleReview}
            style={s.secondaryBtn}>
            <Image
              source={ASSETS.chatBubble}
              style={s.secondaryBtnIcon}
              resizeMode="contain"
            />
            <Text style={s.secondaryBtnText}>Beri Ulasan</Text>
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
    paddingTop: Platform.OS === 'android' ? 42 : 12,
    paddingBottom: 12,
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
    fontSize: 17,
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
    paddingBottom: 28,
    gap: 14,
  },

  heroCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 18,
    paddingVertical: 24,
    alignItems: 'center',
  },
  checkOuterRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#EAF3FA',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  checkInnerCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#2B5B78',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    width: 30,
    height: 30,
    tintColor: COLORS.white,
  },
  checkSubBadge: {
    position: 'absolute',
    right: 4,
    bottom: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSubIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.white,
  },

  releasedPill: {
    marginTop: 16,
    backgroundColor: '#DDF0FC',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  releasedDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#1E5B8A',
  },
  releasedPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#17527A',
  },

  heroTitle: {
    marginTop: 14,
    fontSize: 25,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    lineHeight: 32,
  },
  heroBody: {
    marginTop: 10,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
  },
  heroBodyBold: {
    fontWeight: '800',
    color: COLORS.navy,
  },

  nominalBox: {
    marginTop: 18,
    width: '100%',
    backgroundColor: '#EEF5FB',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  nominalLabel: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  nominalValue: {
    marginTop: 4,
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 12,
  },

  escrowHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  escrowIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EBF4FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  escrowIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navyDeep,
  },
  escrowTitleCol: {
    flex: 1,
  },
  escrowTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  escrowSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  lunasPill: {
    backgroundColor: '#D6ECFC',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  lunasPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },

  txIdBox: {
    backgroundColor: '#EEF5FB',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  txIdLeftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  txIdLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  txIdValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
    flex: 1,
  },
  copyBtn: {
    padding: 4,
  },
  copyBtnText: {
    fontSize: 16,
    color: COLORS.blueAccent,
    fontWeight: '700',
  },

  metaRowBetween: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  metaKey: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  metaValRight: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'right',
    flex: 1,
  },
  metaValRecipient: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'left',
    flex: 1.3,
    lineHeight: 19,
  },
  protectionRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  protectionIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  protectionText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.blueAccent,
  },

  freelancerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  capBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.navyDeep,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  capBadgeIcon: {
    width: 11,
    height: 11,
    tintColor: COLORS.white,
  },
  freelancerCol: {
    flex: 1,
  },
  nameCheckRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  freelancerName: {
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  smallCheckCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#2B5B78',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallCheckIcon: {
    width: 10,
    height: 10,
    tintColor: COLORS.white,
  },
  freelancerMajor: {
    marginTop: 2,
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },
  badgeRatingRow: {
    marginTop: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  vokasiBadge: {
    backgroundColor: '#DDF0FC',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  vokasiBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.blueAccent,
  },

  automationHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  automationHeaderIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.navyDeep,
  },
  automationHeaderTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  automationItemBox: {
    backgroundColor: '#EEF5FB',
    borderRadius: 14,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  automationItemIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#D6ECFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  automationItemIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.blueAccent,
  },
  automationItemTextCol: {
    flex: 1,
  },
  automationItemTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  automationItemDesc: {
    marginTop: 3,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  automationBold: {
    fontWeight: '800',
    color: COLORS.navy,
  },

  actionsStack: {
    marginTop: 4,
    gap: 10,
  },
  primaryBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
  secondaryBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: '#EBF4FB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryBtnIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navyDeep,
  },
  secondaryBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
});