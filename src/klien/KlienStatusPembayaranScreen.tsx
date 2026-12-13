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
  back: require('../assets/klien/negosiasi/iconBack.png'),
  shieldLock: require('../assets/klien/pembayaran/iconShield.png'),
  checkCircle: require('../assets/klien/pembayaran/iconCheck.png'),
  lockEscrow: require('../assets/klien/pembayaran/iconLock.png'),
  copy: require('../assets/klien/pembayaran/iconCopy.png'),
  stepCheck: require('../assets/klien/pembayaran/iconStepCheck.png'),
};

const COLORS = {
  navyDeep: '#0E2941',
  navy: '#123447',
  blue: '#1E6495',
  blueBadgeBg: '#D8ECFC',
  blueBadgeText: '#1E6495',
  secureTealBg: '#B8F2E6',
  secureTealText: '#0B5D4E',
  successCircleBg: '#8DF2E6',
  successIconColor: '#0F4C4A',
  verifiedPillBg: '#B5F3EC',
  verifiedPillText: '#0D4A45',
  stepActiveOuter: '#D8ECFC',
  stepActiveInner: '#1E6495',
  stepInactiveBg: '#E6EFF8',
  stepInactiveText: '#334155',
  stepLineTeal: '#7CE8DC',
  stepLineGray: '#E2E8F0',
  background: '#F7FAFC',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  border: '#E2E8F0',
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      orderId?: string;
      rawOrderId?: number | string;
      paymentId?: number | string;
      paymentStatus?: string;
      paymentTime?: string;
      methodLabel?: string;
      projectTitle?: string;
      freelancerName?: string;
      amount?: number | string;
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

const KlienStatusPembayaranScreen = ({ navigation, route }: Props) => {
  const params = route?.params || {};

  const orderId = params.orderId || '#ESC-PRJ-2048';
  const [paymentTime, setPaymentTime] = useState(
    params.paymentTime || 'Hari ini, 14:32 WIB',
  );
  const [methodLabel, setMethodLabel] = useState(
    params.methodLabel || 'BCA Virtual Account',
  );
  const projectTitle =
    params.projectTitle || 'Pembuatan Fitur Checkout & Integrasi Midtrans';
  const freelancerName =
    params.freelancerName || 'Bagus Pratama (D4 TRPL Polinela)';
  const [totalDibayar, setTotalDibayar] = useState(parseAmount(params.amount));

  useEffect(() => {
    if (!params.paymentId) {
      return;
    }

    let mounted = true;
    const loadStatus = async () => {
      try {
        const res = await paymentsApi.checkStatus(params.paymentId!);
        if (!mounted || !res?.data) {
          return;
        }
        const payment: any = res.data;
        if (payment.payment_type) {
          setMethodLabel(String(payment.payment_type));
        }
        if (payment.amount) {
          setTotalDibayar(parseAmount(payment.amount));
        }
        if (payment.paid_at || payment.updated_at) {
          setPaymentTime(String(payment.paid_at || payment.updated_at).slice(0, 16).replace('T', ' '));
        }
      } catch {
        // Pertahankan nilai awal dari params
      }
    };

    loadStatus();
    return () => {
      mounted = false;
    };
  }, [params.paymentId]);

  const freelancerShortName = freelancerName.replace(/\(.*?\)/g, '').trim();

  const handleCopyOrderId = () => {
    if (Clipboard && typeof Clipboard.setString === 'function') {
      Clipboard.setString(orderId);
    }
    Alert.alert('Disalin', `Order ID ${orderId} berhasil disalin.`);
  };

  const handleLihatDetailPesanan = () => {
    navigation.navigate('KlienDetailPesanan', {
      orderId,
      projectTitle,
      freelancerName,
      amount: totalDibayar,
      methodLabel,
      status: 'Sedang Dikerjakan',
    });
  };

  const handleKembaliBeranda = () => {
    navigation.navigate('DashboardKlien');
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

          <Text style={styles.headerTitle}>Status Pembayaran</Text>

          <View style={styles.secureBadge}>
            <Image
              source={ASSETS.shieldLock}
              style={styles.secureIcon}
              resizeMode="contain"
            />
            <Text style={styles.secureBadgeText}>Midtrans Secure</Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Card Sukses Konfirmasi */}
        <View style={styles.successCard}>
          <View style={styles.successCircle}>
            <Image
              source={ASSETS.checkCircle}
              style={styles.successCheckIcon}
              resizeMode="contain"
            />
          </View>

          <View style={styles.verifiedPill}>
            <View style={styles.verifiedDot} />
            <Text style={styles.verifiedPillText}>
              Terverifikasi Otomatis • Midtrans
            </Text>
          </View>

          <Text style={styles.successTitle}>
            {'Pembayaran Berhasil\nDikonfirmasi!'}
          </Text>

          <Text style={styles.successDesc}>
            {'Dana sebesar '}
            <Text style={styles.successAmountBold}>
              {formatRupiah(totalDibayar)}
            </Text>
            {' telah diterima dan\nkini tersimpan aman di Rekening Bersama\n(Escrow) Polinela.'}
          </Text>
        </View>

        {/* Card Rincian Transaksi & Escrow */}
        <View style={styles.detailCard}>
          <View style={styles.detailHeaderRow}>
            <Text style={styles.detailHeading}>
              {'Rincian Transaksi &\nEscrow'}
            </Text>

            <View style={styles.lockedEscrowPill}>
              <Image
                source={ASSETS.lockEscrow}
                style={styles.lockedEscrowIcon}
                resizeMode="contain"
              />
              <Text style={styles.lockedEscrowText}>
                {'Terkunci Aman di\nEscrow'}
              </Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Order ID</Text>
            <TouchableOpacity
              style={styles.orderIdAction}
              activeOpacity={0.75}
              onPress={handleCopyOrderId}>
              <Text style={styles.orderIdValue}>{orderId}</Text>
              <Image
                source={ASSETS.copy}
                style={styles.copyIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Waktu Pembayaran</Text>
            <Text style={styles.metaValueRight}>{paymentTime}</Text>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Metode Pembayaran</Text>
            <Text style={styles.metaValueRight}>{methodLabel}</Text>
          </View>

          <View style={styles.metaRowTop}>
            <Text style={styles.metaLabel}>Proyek</Text>
            <Text style={styles.projectValueRight}>{projectTitle}</Text>
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Freelancer</Text>
            <Text style={styles.metaValueRight}>{freelancerName}</Text>
          </View>

          <View style={styles.totalDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Dibayar</Text>
            <Text style={styles.totalValue}>{formatRupiah(totalDibayar)}</Text>
          </View>
        </View>

        {/* Card Tahapan Selanjutnya */}
        <View style={styles.stepsCard}>
          <Text style={styles.stepsHeading}>Tahapan Selanjutnya</Text>

          {/* Step 1 */}
          <View style={styles.stepItemRow}>
            <View style={styles.stepLeftCol}>
              <View style={styles.stepDoneCircle}>
                <Image
                  source={ASSETS.stepCheck}
                  style={styles.stepCheckIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.stepLineTeal} />
            </View>

            <View style={styles.stepTextCol}>
              <Text style={styles.stepTitle}>
                Pembayaran Diverifikasi Midtrans
              </Text>
              <Text style={styles.stepDesc}>
                {'Pembayaran ' +
                  methodLabel +
                  ' telah dikonfirmasi\nsistem.'}
              </Text>
            </View>
          </View>

          {/* Step 2 */}
          <View style={styles.stepItemRow}>
            <View style={styles.stepLeftCol}>
              <View style={styles.stepActiveOuter}>
                <View style={styles.stepActiveInner} />
              </View>
              <View style={styles.stepLineGray} />
            </View>

            <View style={styles.stepTextCol}>
              <View style={styles.stepTitleBadgeRow}>
                <Text style={styles.stepTitle}>
                  Dana Ditahan di Escrow Polinela
                </Text>
                <View style={styles.activeBadge}>
                  <Text style={styles.activeBadgeText}>Aktif</Text>
                </View>
              </View>
              <Text style={styles.stepDesc}>
                {'Dana hanya akan dicairkan setelah Anda\nmenyetujui deliverable proyek.'}
              </Text>
            </View>
          </View>

          {/* Step 3 */}
          <View style={styles.stepItemLastRow}>
            <View style={styles.stepLeftCol}>
              <View style={styles.stepNumberCircle}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
            </View>

            <View style={styles.stepTextCol}>
              <Text style={styles.stepTitle}>Pengerjaan Proyek Dimulai</Text>
              <Text style={styles.stepDesc}>
                {freelancerShortName +
                  ' telah menerima notifikasi untuk\nmemulai fase pengerjaan.'}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.primaryBtn}
          activeOpacity={0.88}
          onPress={handleLihatDetailPesanan}>
          <Text style={styles.primaryBtnText}>Lihat Detail Pesanan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryLinkBtn}
          activeOpacity={0.75}
          onPress={handleKembaliBeranda}>
          <Text style={styles.secondaryLinkText}>Kembali ke Beranda Klien</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default KlienStatusPembayaranScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  headerWrapper: {
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 4 : 6,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerBar: {
    height: 52,
    paddingHorizontal: 14,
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
    width: 20,
    height: 20,
    tintColor: COLORS.textPrimary,
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secureTealBg,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 5,
    gap: 5,
  },
  secureIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.secureTealText,
  },
  secureBadgeText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.secureTealText,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 18,
  },

  successCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 12,
  },
  successCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.successCircleBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  successCheckIcon: {
    width: 24,
    height: 24,
    tintColor: COLORS.successIconColor,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.verifiedPillBg,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    gap: 6,
    marginBottom: 12,
  },
  verifiedDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.verifiedPillText,
  },
  verifiedPillText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.verifiedPillText,
  },
  successTitle: {
    fontSize: 19.5,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: 8,
  },
  successDesc: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  successAmountBold: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  detailCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 12,
  },
  detailHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 14,
  },
  detailHeading: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  lockedEscrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.verifiedPillBg,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  lockedEscrowIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.verifiedPillText,
  },
  lockedEscrowText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.verifiedPillText,
    lineHeight: 14,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  metaRowTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  metaLabel: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  orderIdAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  orderIdValue: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },
  copyIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.navyDeep,
  },
  metaValueRight: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'right',
    flexShrink: 1,
  },
  projectValueRight: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'right',
    lineHeight: 17,
  },

  totalDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginTop: 4,
    marginBottom: 12,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  totalLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },

  stepsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
  },
  stepsHeading: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  stepItemRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },
  stepItemLastRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepLeftCol: {
    width: 30,
    alignItems: 'center',
  },
  stepDoneCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.successCircleBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCheckIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.successIconColor,
  },
  stepLineTeal: {
    width: 2,
    flex: 1,
    minHeight: 24,
    backgroundColor: COLORS.stepLineTeal,
    marginVertical: 3,
  },
  stepActiveOuter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.stepActiveOuter,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepActiveInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.stepActiveInner,
  },
  stepLineGray: {
    width: 2,
    flex: 1,
    minHeight: 24,
    backgroundColor: COLORS.stepLineGray,
    marginVertical: 3,
  },
  stepNumberCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.stepInactiveBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.stepInactiveText,
  },
  stepTextCol: {
    flex: 1,
    paddingBottom: 12,
  },
  stepTitleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 3,
  },
  stepTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  activeBadge: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  activeBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.blueBadgeText,
  },
  stepDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'android' ? 20 : 22,
    marginBottom: 4,
  },
  primaryBtn: {
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
  },
  secondaryLinkBtn: {
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryLinkText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navyDeep,
  },
});