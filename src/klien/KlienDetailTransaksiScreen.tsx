import React, { useEffect, useState } from 'react';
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
import { paymentsApi } from '../services/payments.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/pesanan/iconBack.png'),
  successCheck: require('../assets/klien/pesanan/iconCheck.png'),
  clockSmall: require('../assets/klien/pesanan/iconClockRed.png'),
  verifiedCheck: require('../assets/klien/pesanan/iconVerifiedCheck.png'),
  chatBubble: require('../assets/klien/pesanan/iconChat.png'),
  copyIcon: require('../assets/klien/detailPesanan/iconCopy.png'),
  shieldEscrow: require('../assets/klien/pesanan/iconShieldEscrow.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0F2E43',
  blue: '#1E6E9E',
  blueSoft: '#EEF6FC',
  blueBadgeBg: '#C6E6FA',
  blueBadgeText: '#175E88',
  mintCircleBg: '#CCF5EE',
  mintBadgeBg: '#D4F7F1',
  mintBoxBg: '#DCF8F3',
  mintBoxBorder: '#B9EFE6',
  tealDark: '#0D5C50',
  tealText: '#116B5D',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5A6B77',
  textMuted: '#8494A0',
  border: '#E4EBF1',
  pillTimeBg: '#F1F5F8',
};

const DEFAULT_TRANSACTION = {
  orderId: '#ESC-2024-7712',
  statusBadge: 'Selesai • Dana Dicairkan',
  headline: 'Transaksi Selesai',
  amountText: 'Rp 1.250.000',
  descriptionPrefix: 'Dana sebesar ',
  descriptionSuffix:
    ' telah berhasil dicairkan ke mahasiswa setelah deliverable disetujui.',
  timestamp: '12 Okt 2024, 15:20 WIB',
  categoryLabel: 'UI/UX Design',
  projectTitle: 'Redesain Landing Page',
  freelancerName: 'Siti Rahmawati',
  freelancerInitials: 'SR',
  freelancerMajor: 'D3 Manajemen Informatika Smt 6',
  transactionDate: '12 Okt 2024',
  paymentMethod: 'BCA Virtual Account\n(Midtrans)',
  projectValue: 'Rp 1.250.000',
  campusFee: 'Rp 0 (Subsidi BLU)',
  totalPayment: 'Rp 1.250.000',
  escrowNote: 'Dana telah diteruskan dari Escrow Polinela ke rekening mahasiswa',
};

export default function KlienDetailTransaksiScreen({ navigation, route }: any) {
  const params = route?.params || {};
  const [copied, setCopied] = useState(false);

  const orderId = params.orderId || DEFAULT_TRANSACTION.orderId;
  const [projectTitle, setProjectTitle] = useState(
    params.projectTitle || DEFAULT_TRANSACTION.projectTitle,
  );
  const categoryLabel = params.categoryLabel || DEFAULT_TRANSACTION.categoryLabel;
  const [freelancerName, setFreelancerName] = useState(
    params.freelancerName || DEFAULT_TRANSACTION.freelancerName,
  );
  const freelancerInitials =
    params.freelancerInitials || DEFAULT_TRANSACTION.freelancerInitials;
  const freelancerMajor =
    params.freelancerMajor || DEFAULT_TRANSACTION.freelancerMajor;
  const [transactionDate, setTransactionDate] = useState(
    params.date || DEFAULT_TRANSACTION.transactionDate,
  );
  const [amountText, setAmountText] = useState(
    params.amount || DEFAULT_TRANSACTION.amountText,
  );
  const totalPayment = amountText;

  useEffect(() => {
    const paymentId = params.paymentId;
    if (!paymentId) {
      return;
    }

    let mounted = true;
    const loadPayment = async () => {
      try {
        const res = await paymentsApi.detail(paymentId);
        if (!mounted || !res?.data) {
          return;
        }
        const payment: any = res.data;
        if (payment.amount !== undefined && payment.amount !== null) {
          setAmountText(`Rp ${Number(payment.amount).toLocaleString('id-ID')}`);
        }
        if (payment.item_name || payment.gig_title) {
          setProjectTitle(String(payment.item_name || payment.gig_title));
        }
        if (payment.student_name) {
          setFreelancerName(String(payment.student_name));
        }
        if (payment.created_at) {
          setTransactionDate(String(payment.created_at).slice(0, 10));
        }
      } catch {
        // Pertahankan data dari params / default
      }
    };

    loadPayment();
    return () => {
      mounted = false;
    };
  }, [params.paymentId]);

  const handleCopyId = () => {
    try {
      Clipboard.setString(orderId);
    } catch (_) {
      // Abaikan jika Clipboard tidak tersedia di environment
    }
    setCopied(true);
    Alert.alert('Tersalin', `ID Transaksi ${orderId} berhasil disalin.`);
  };

  const handleOpenChat = () => {
    navigation?.navigate?.('KlienChat', {
      orderId,
      freelancerName,
      projectTitle,
    });
  };

  const handleOrderAgain = () => {
    navigation?.navigate?.('TawarkanProyek', {
      freelancerName,
      projectTitle,
    });
  };

  const handleHelp = () => {
    navigation?.navigate?.('KlienProfil', {
      orderId,
      section: 'bantuan',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.backBtn}
          onPress={() => navigation?.goBack?.()}>
          <Image
            source={ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Detail Transaksi</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Card 1: Status Completed */}
        <View style={styles.card}>
          <View style={styles.successIconOuter}>
            <View style={styles.successIconInner}>
              <Image
                source={ASSETS.successCheck}
                style={styles.successCheckIcon}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.statusPillWrap}>
            <View style={styles.statusPill}>
              <View style={styles.statusPillDot} />
              <Text style={styles.statusPillText}>
                {DEFAULT_TRANSACTION.statusBadge}
              </Text>
            </View>
          </View>

          <Text style={styles.headlineText}>{DEFAULT_TRANSACTION.headline}</Text>

          <Text style={styles.descriptionText}>
            {DEFAULT_TRANSACTION.descriptionPrefix}
            <Text style={styles.amountBoldText}>{amountText}</Text>
            {DEFAULT_TRANSACTION.descriptionSuffix}
          </Text>

          <View style={styles.timestampPillWrap}>
            <View style={styles.timestampPill}>
              <Image
                source={ASSETS.clockSmall}
                style={styles.timestampIcon}
                resizeMode="contain"
              />
              <Text style={styles.timestampText}>
                {DEFAULT_TRANSACTION.timestamp}
              </Text>
            </View>
          </View>
        </View>

        {/* Card 2: Project & Freelancer Info */}
        <View style={styles.card}>
          <View style={styles.projectTopRow}>
            <View style={styles.projectLeftCol}>
              <Text style={styles.projectLabel}>Proyek</Text>
              <Text style={styles.projectTitleText}>{projectTitle}</Text>
            </View>

            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>{categoryLabel}</Text>
            </View>
          </View>

          <View style={styles.cardDivider} />

          <View style={styles.assigneeRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>{freelancerInitials}</Text>
            </View>

            <View style={styles.assigneeInfo}>
              <View style={styles.assigneeNameRow}>
                <Text numberOfLines={1} style={styles.assigneeNameText}>
                  {freelancerName}
                </Text>
                <Image
                  source={ASSETS.verifiedCheck}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />
              </View>
              <Text numberOfLines={1} style={styles.assigneeMajorText}>
                {freelancerMajor}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.smallChatBtn}
              onPress={handleOpenChat}>
              <Image
                source={ASSETS.chatBubble}
                style={styles.smallChatIcon}
                resizeMode="contain"
              />
              <Text style={styles.smallChatText}>Chat</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Card 3: Rincian Pembayaran */}
        <View style={styles.card}>
          <Text style={styles.sectionCardTitle}>Rincian Pembayaran</Text>

          <View style={styles.detailRowsWrap}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>ID Transaksi</Text>
              <TouchableOpacity
                activeOpacity={0.75}
                style={styles.copyIdBtn}
                onPress={handleCopyId}>
                <Text style={styles.detailValueBold}>{orderId}</Text>
                <Image
                  source={ASSETS.copyIcon}
                  style={[
                    styles.copyIconImg,
                    copied && styles.copyIconCopied,
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Tanggal Transaksi</Text>
              <Text style={styles.detailValueMedium}>{transactionDate}</Text>
            </View>

            <View style={styles.detailRowTop}>
              <Text style={styles.detailLabel}>
                {'Metode\nPembayaran'}
              </Text>
              <Text style={styles.detailValueRightMultiline}>
                {DEFAULT_TRANSACTION.paymentMethod}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Nilai Proyek</Text>
              <Text style={styles.detailValueMedium}>{amountText}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Biaya Layanan Kampus</Text>
              <Text style={styles.subsidyText}>
                {DEFAULT_TRANSACTION.campusFee}
              </Text>
            </View>
          </View>

          <View style={styles.totalDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Pembayaran</Text>
            <Text style={styles.totalAmountText}>{totalPayment}</Text>
          </View>

          <View style={styles.escrowSuccessBox}>
            <Image
              source={ASSETS.shieldEscrow}
              style={styles.escrowBoxIcon}
              resizeMode="contain"
            />
            <Text style={styles.escrowBoxText}>
              {DEFAULT_TRANSACTION.escrowNote}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Area */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.backPrimaryButton}
          onPress={() => navigation?.goBack?.()}>
          <Text style={styles.backPrimaryText}>Kembali</Text>
        </TouchableOpacity>

        <View style={styles.bottomLinksRow}>
          <TouchableOpacity activeOpacity={0.75} onPress={handleOrderAgain}>
            <Text style={styles.orderAgainText}>Pesan Jasa Lagi</Text>
          </TouchableOpacity>

          <Text style={styles.linkDot}>•</Text>

          <TouchableOpacity activeOpacity={0.75} onPress={handleHelp}>
            <Text style={styles.helpLinkText}>Butuh Bantuan?</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },

  topBar: {
    paddingTop: Platform.OS === 'android' ? 38 : 10,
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
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textPrimary,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 22,
    gap: 14,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    shadowColor: COLORS.navy,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },

  successIconOuter: {
    alignItems: 'center',
    marginTop: 4,
  },
  successIconInner: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: COLORS.mintCircleBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCheckIcon: {
    width: 30,
    height: 30,
    tintColor: COLORS.tealDark,
  },

  statusPillWrap: {
    alignItems: 'center',
    marginTop: 14,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.mintBadgeBg,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
    gap: 6,
  },
  statusPillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.tealText,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.tealText,
  },

  headlineText: {
    marginTop: 12,
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  descriptionText: {
    marginTop: 8,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 6,
  },
  amountBoldText: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  timestampPillWrap: {
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 2,
  },
  timestampPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.pillTimeBg,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  timestampIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.textSecondary,
  },
  timestampText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  projectTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  projectLeftCol: {
    flex: 1,
  },
  projectLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  projectTitleText: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },
  categoryBadge: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  categoryBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },

  cardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  assigneeRow: {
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
  avatarInitials: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.4,
  },
  assigneeInfo: {
    flex: 1,
  },
  assigneeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  assigneeNameText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    flexShrink: 1,
  },
  verifiedIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.blue,
  },
  assigneeMajorText: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  smallChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueSoft,
    borderWidth: 1,
    borderColor: '#C9E1F4',
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  smallChatIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.navyDeep,
  },
  smallChatText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },

  sectionCardTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  detailRowsWrap: {
    gap: 13,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailRowTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailLabel: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  copyIdBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailValueBold: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  copyIconImg: {
    width: 15,
    height: 15,
    tintColor: COLORS.textSecondary,
  },
  copyIconCopied: {
    tintColor: COLORS.tealText,
  },
  detailValueMedium: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'right',
  },
  detailValueRightMultiline: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'right',
    lineHeight: 19,
  },
  subsidyText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.tealText,
    textAlign: 'right',
  },

  totalDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  totalLabel: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  totalAmountText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },

  escrowSuccessBox: {
    marginTop: 14,
    backgroundColor: COLORS.mintBoxBg,
    borderWidth: 1,
    borderColor: COLORS.mintBoxBorder,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  escrowBoxIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.tealDark,
  },
  escrowBoxText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.tealDark,
    lineHeight: 18,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 20 : 14,
  },
  backPrimaryButton: {
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backPrimaryText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  bottomLinksRow: {
    marginTop: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  orderAgainText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
  linkDot: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  helpLinkText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});