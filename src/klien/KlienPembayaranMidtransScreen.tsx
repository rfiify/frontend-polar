import React, { useEffect, useState } from 'react';
import {
  Alert,
  Clipboard,
  Image,
  ImageSourcePropType,
  Linking,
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
  clock: require('../assets/klien/dashboardKlien/iconClock.png'),
  copy: require('../assets/klien/pembayaran/iconCopy.png'),
  qrisBarcode: require('../assets/klien/pembayaran/qrisBarcode.png'),
  download: require('../assets/klien/pembayaran/iconDownload.png'),
  refresh: require('../assets/klien/pembayaran/iconRefresh.png'),
};

const COLORS = {
  navyDeep: '#0E2941',
  navy: '#123447',
  blue: '#1E6495',
  blueBadgeBg: '#D8ECFC',
  blueBadgeText: '#1E6495',
  secureTealBg: '#B8F2E6',
  secureTealText: '#0B5D4E',
  waitingBannerBg: '#CFE6FA',
  waitingBannerBorder: '#B7D9F7',
  timerRed: '#E11D48',
  softBlueBtnBg: '#DCEBFA',
  softBlueBtnText: '#123447',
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
      snapToken?: string;
      redirectUrl?: string;
      projectTitle?: string;
      freelancerName?: string;
      amount?: number | string;
      methodLabel?: string;
      nmid?: string;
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

const formatCountdown = (totalSeconds: number): string => {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const KlienPembayaranMidtransScreen = ({ navigation, route }: Props) => {
  const params = route?.params || {};

  const orderId = params.orderId || '#ESC-PRJ-2048';
  const projectTitle =
    params.projectTitle || 'Pembuatan Fitur Checkout & Integrasi Midtrans';
  const freelancerName = params.freelancerName || 'Bagus Pratama';
  const totalTagihan = parseAmount(params.amount);
  const methodLabel = params.methodLabel || 'QRIS Instan';
  const nmid = params.nmid || 'NMID: ID1020030040050';

  const [secondsLeft, setSecondsLeft] = useState<number>(14 * 60 + 59);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleCopyOrderId = () => {
    if (Clipboard && typeof Clipboard.setString === 'function') {
      Clipboard.setString(orderId);
    }
    Alert.alert('Disalin', `Order ID ${orderId} berhasil disalin.`);
  };

  const handleDownloadQris = async () => {
    if (params.redirectUrl) {
      try {
        await Linking.openURL(params.redirectUrl);
        return;
      } catch {
        // Fallback ke alert jika browser tidak bisa dibuka
      }
    }
    Alert.alert(
      'Unduh QRIS',
      `QRIS untuk ${orderId} (${nmid}) siap disimpan ke galeri perangkat.`,
    );
  };

  const handleCheckStatus = async () => {
    let resolvedStatus = 'PENDING';
    let resolvedMethod = methodLabel;
    let resolvedAmount = totalTagihan;

    if (params.paymentId) {
      try {
        const res = await paymentsApi.reconcile(params.paymentId);
        const payment: any = res?.data || {};
        if (payment.status) {
          resolvedStatus = String(payment.status);
        }
        if (payment.payment_type) {
          resolvedMethod = String(payment.payment_type);
        }
        if (payment.amount) {
          resolvedAmount = parseAmount(payment.amount);
        }
      } catch {
        // Lanjut tampilkan halaman status dengan parameter yang ada
      }
    }

    navigation.navigate('KlienStatusPembayaran', {
      orderId,
      rawOrderId: params.rawOrderId,
      paymentId: params.paymentId,
      paymentStatus: resolvedStatus,
      paymentTime: 'Hari ini',
      methodLabel: resolvedMethod,
      projectTitle,
      freelancerName: `${freelancerName} (D4 TRPL Polinela)`,
      amount: resolvedAmount,
    });
  };

  const handleChangeMethod = () => {
    navigation.navigate('KlienGantiMetodePembayaran', {
      orderId,
      projectTitle,
      freelancerName,
      amount: totalTagihan,
      currentMethod: methodLabel,
      nmid,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top Bar */}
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

          <Text style={styles.headerTitle}>Pembayaran Midtrans</Text>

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
        {/* Banner Menunggu Pembayaran */}
        <View style={styles.waitingBanner}>
          <View style={styles.clockBox}>
            <Image
              source={ASSETS.clock}
              style={styles.clockIcon}
              resizeMode="contain"
            />
          </View>

          <View style={styles.waitingTextCol}>
            <Text style={styles.waitingTitle}>Menunggu Pembayaran</Text>
            <Text style={styles.waitingDesc}>
              {'Selesaikan pembayaran sebelum\nwaktu habis'}
            </Text>
          </View>

          <View style={styles.timerPill}>
            <Text style={styles.timerText}>{formatCountdown(secondsLeft)}</Text>
          </View>
        </View>

        {/* Detail Order & Tagihan Card */}
        <View style={styles.detailCard}>
          <View style={styles.orderIdRow}>
            <Text style={styles.orderIdLabel}>Order ID</Text>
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

          <View style={styles.cardDivider} />

          <Text style={styles.metaLabel}>Proyek</Text>
          <Text style={styles.projectValue}>{projectTitle}</Text>

          <View style={styles.bottomMetaRow}>
            <View style={styles.freelancerCol}>
              <Text style={styles.metaLabel}>Freelancer</Text>
              <Text style={styles.freelancerValue}>{freelancerName}</Text>
            </View>

            <View style={styles.totalCol}>
              <Text style={styles.totalLabel}>Total Tagihan</Text>
              <Text style={styles.totalValue}>
                {formatRupiah(totalTagihan)}
              </Text>
            </View>
          </View>
        </View>

        {/* QRIS Card */}
        <View style={styles.qrisCard}>
          <View style={styles.qrisTopRow}>
            <View style={styles.qrisMethodPill}>
              <Text style={styles.qrisMethodText}>{methodLabel}</Text>
            </View>

            <Text style={styles.freeAdminText}>Bebas Biaya Admin</Text>
          </View>

          <Text style={styles.merchantName}>POLAR ESCROW POLINELA</Text>
          <Text style={styles.nmidText}>{nmid}</Text>

          <View style={styles.qrFrame}>
            <Image
              source={ASSETS.qrisBarcode}
              style={styles.qrImage}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.qrisHelperText}>
            Mendukung semua e-wallet & m-banking berlogo QRIS
          </Text>

          <View style={styles.qrisActionRow}>
            <TouchableOpacity
              style={styles.downloadBtn}
              activeOpacity={0.85}
              onPress={handleDownloadQris}>
              <Image
                source={ASSETS.download}
                style={styles.qrisActionIcon}
                resizeMode="contain"
              />
              <Text style={styles.downloadBtnText}>Unduh QRIS</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.checkStatusSoftBtn}
              activeOpacity={0.85}
              onPress={handleCheckStatus}>
              <Image
                source={ASSETS.refresh}
                style={styles.qrisActionIcon}
                resizeMode="contain"
              />
              <Text style={styles.checkStatusSoftBtnText}>Cek Status</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Buttons */}
        <TouchableOpacity
          style={styles.primaryCheckBtn}
          activeOpacity={0.88}
          onPress={handleCheckStatus}>
          <Text style={styles.primaryCheckBtnText}>Cek Status Pembayaran</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.changeMethodBtn}
          activeOpacity={0.75}
          onPress={handleChangeMethod}>
          <Text style={styles.changeMethodText}>Ganti Metode Pembayaran</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default KlienPembayaranMidtransScreen;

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
    height: 58,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  backBtn: {
    width: 34,
    height: 34,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.textPrimary,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secureTealBg,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 5,
  },
  secureIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.secureTealText,
  },
  secureBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.secureTealText,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: Platform.OS === 'android' ? 28 : 30,
  },

  waitingBanner: {
    backgroundColor: COLORS.waitingBannerBg,
    borderWidth: 1,
    borderColor: COLORS.waitingBannerBorder,
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 15,
  },
  clockBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockIcon: {
    width: 21,
    height: 21,
    tintColor: COLORS.white,
  },
  waitingTextCol: {
    flex: 1,
  },
  waitingTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  waitingDesc: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  timerPill: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.timerRed,
  },

  detailCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 15,
  },
  orderIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  orderIdLabel: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  orderIdAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  orderIdValue: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },
  copyIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.navyDeep,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#EDF2F7',
    marginVertical: 13,
  },
  metaLabel: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    fontWeight: '500',
    marginBottom: 3,
  },
  projectValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 21,
    marginBottom: 14,
  },
  bottomMetaRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  freelancerCol: {
    flex: 1,
  },
  freelancerValue: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  totalCol: {
    alignItems: 'flex-end',
  },
  totalLabel: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    fontWeight: '500',
    marginBottom: 2,
  },
  totalValue: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },

  qrisCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 16,
  },
  qrisTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 14,
  },
  qrisMethodPill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  qrisMethodText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.blueBadgeText,
  },
  freeAdminText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  merchantName: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  nmidText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 14,
  },
  qrFrame: {
    alignSelf: 'center',
    width: 210,
    height: 210,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    marginBottom: 14,
  },
  qrImage: {
    width: '100%',
    height: '100%',
  },
  qrisHelperText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  qrisActionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  downloadBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  downloadBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  checkStatusSoftBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBtnBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  checkStatusSoftBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.softBlueBtnText,
  },
  qrisActionIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navyDeep,
  },

  primaryCheckBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryCheckBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },
  changeMethodBtn: {
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeMethodText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navyDeep,
  },
});