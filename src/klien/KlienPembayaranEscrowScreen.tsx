import React, { useMemo, useState } from 'react';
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
import { paymentsApi } from '../services/payments.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  back: require('../assets/klien/negosiasi/iconBack.png'),
  lock: require('../assets/klien/pembayaran/iconLock.png'),
  shield: require('../assets/klien/pembayaran/iconShield.png'),
  qris: require('../assets/klien/pembayaran/iconQris.png'),
  bank: require('../assets/klien/pembayaran/iconBank.png'),
  card: require('../assets/klien/pembayaran/iconCard.png'),
  arrowRight: require('../assets/klien/pembayaran/iconArrowRight.png'),
};

type PaymentMethodId = 'qris' | 'va' | 'card';

type Props = {
  navigation: any;
  route?: {
    params?: {
      orderId?: number | string;
      projectId?: string;
      projectTitle?: string;
      freelancerName?: string;
      amount?: number | string;
      statusLabel?: string;
    };
  };
};

const COLORS = {
  navyDeep: '#0E2941',
  navy: '#123447',
  blue: '#1E6495',
  blueBadgeBg: '#D8ECFC',
  blueBadgeText: '#1E6495',
  escrowCardBg: '#EEF6FD',
  escrowCardBorder: '#DCEBFA',
  shieldBoxBg: '#CBF7F1',
  shieldIconColor: '#0E9F86',
  tealPillBg: '#D4F5EF',
  tealPillText: '#0B8A74',
  greenText: '#16A34A',
  background: '#F7FAFC',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  border: '#E2E8F0',
  iconBoxBg: '#F1F5F9',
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

const KlienPembayaranEscrowScreen = ({ navigation, route }: Props) => {
  const params = route?.params || {};

  const projectTitle =
    params.projectTitle || 'Pembuatan Fitur Checkout & Integrasi Midtrans';
  const freelancerName =
    params.freelancerName || 'Bagus Pratama (D4 TRPL Polinela)';
  const statusLabel = params.statusLabel || 'Escrow Aktif';
  const projectAmount = parseAmount(params.amount);
  const adminFee = 0;
  const totalAmount = projectAmount + adminFee;

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodId>('qris');
  const [submitting, setSubmitting] = useState(false);

  const paymentMethods = useMemo(
    () => [
      {
        id: 'qris' as PaymentMethodId,
        title: 'QRIS Instan',
        badge: 'Otomatis 24/7',
        subtitle: 'Mendukung GoPay, OVO, Dana, ShopeePay',
        icon: ASSETS.qris,
      },
      {
        id: 'va' as PaymentMethodId,
        title: 'Virtual Account Bank',
        badge: undefined,
        subtitle: 'BCA, Mandiri, BRI, BNI',
        icon: ASSETS.bank,
      },
      {
        id: 'card' as PaymentMethodId,
        title: 'Kartu Kredit / Debit',
        badge: undefined,
        subtitle: 'Visa, Mastercard',
        icon: ASSETS.card,
      },
    ],
    [],
  );

  const handlePayNow = async () => {
    if (submitting) {
      return;
    }

    const methodLabel =
      paymentMethods.find(item => item.id === selectedMethod)?.title ||
      'QRIS Instan';

    const rawId = params.orderId ?? params.projectId;
    const numericOrderId = Number(String(rawId || '').replace(/[^0-9]/g, ''));

    if (!numericOrderId || Number.isNaN(numericOrderId)) {
      navigation.navigate('KlienPembayaranMidtrans', {
        orderId: rawId ? String(rawId) : '#ESC-PRJ-2048',
        projectTitle,
        freelancerName: freelancerName.replace(/\(.*?\)/g, '').trim(),
        amount: totalAmount,
        methodLabel,
        nmid: 'NMID: ID1020030040050',
      });
      return;
    }

    try {
      setSubmitting(true);
      const res = await paymentsApi.create(numericOrderId);
      const payment: any = res?.data || {};
      navigation.navigate('KlienPembayaranMidtrans', {
        orderId: String(payment.gateway_order_id || numericOrderId),
        rawOrderId: numericOrderId,
        paymentId: payment.payment_id,
        snapToken: payment.snap_token,
        redirectUrl: payment.redirect_url,
        projectTitle,
        freelancerName: freelancerName.replace(/\(.*?\)/g, '').trim(),
        amount: payment.gross_amount || totalAmount,
        methodLabel,
        nmid: 'NMID: ID1020030040050',
      });
    } catch (err: any) {
      Alert.alert(
        'Gagal Membuat Pembayaran',
        err?.message || 'Tidak dapat membuat invoice Midtrans.',
      );
    } finally {
      setSubmitting(false);
    }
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

          <Text style={styles.headerTitle}>POLAR Klien</Text>

          <View style={styles.secureBadge}>
            <Image
              source={ASSETS.lock}
              style={styles.lockIcon}
              resizeMode="contain"
            />
            <Text style={styles.secureBadgeText}>Midtrans Secure</Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Info Escrow Banner */}
        <View style={styles.escrowBanner}>
          <View style={styles.shieldIconBox}>
            <Image
              source={ASSETS.shield}
              style={styles.shieldIcon}
              resizeMode="contain"
            />
          </View>

          <View style={styles.escrowBannerTextCol}>
            <Text style={styles.escrowBannerTitle}>
              Rekening Bersama Resmi Polinela
            </Text>
            <Text style={styles.escrowBannerDesc}>
              Dana ditahan aman di Escrow dan hanya cair setelah deliverable
              disetujui.
            </Text>
          </View>
        </View>

        {/* Ringkasan Pesanan & Kesepakatan */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeaderRow}>
            <Text style={styles.summaryHeading}>
              {'Ringkasan Pesanan &\nKesepakatan'}
            </Text>

            <View style={styles.escrowStatusPill}>
              <Text style={styles.escrowStatusText}>
                {statusLabel.replace(' ', '\n')}
              </Text>
            </View>
          </View>

          <View style={styles.projectBox}>
            <View style={styles.projectBlock}>
              <Text style={styles.fieldLabel}>Proyek</Text>
              <Text style={styles.projectValue}>{projectTitle}</Text>
            </View>

            <View style={styles.projectDivider} />

            <View style={styles.freelancerRow}>
              <View style={styles.initialsCircle}>
                <Text style={styles.initialsText}>
                  {getInitials(freelancerName)}
                </Text>
              </View>

              <View style={styles.freelancerTextCol}>
                <Text style={styles.fieldLabel}>Freelancer</Text>
                <Text style={styles.freelancerValue}>{freelancerName}</Text>
              </View>
            </View>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Nilai Proyek Disepakati</Text>
            <Text style={styles.priceValue}>
              {formatRupiah(projectAmount)}
            </Text>
          </View>

          <View style={[styles.priceRow, styles.priceRowSpaced]}>
            <Text style={styles.priceLabel}>Biaya Tata Kelola Kampus</Text>
            <Text style={styles.subsidyValue}>
              {adminFee === 0
                ? 'Rp 0 (Subsidi BLU)'
                : formatRupiah(adminFee)}
            </Text>
          </View>

          <View style={styles.totalDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Pembayaran</Text>
            <Text style={styles.totalValue}>{formatRupiah(totalAmount)}</Text>
          </View>
        </View>

        {/* Pilih Metode Pembayaran */}
        <Text style={styles.sectionTitle}>
          Pilih Metode Pembayaran (via Midtrans)
        </Text>

        {paymentMethods.map(method => {
          const isSelected = selectedMethod === method.id;

          return (
            <TouchableOpacity
              key={method.id}
              activeOpacity={0.85}
              onPress={() => setSelectedMethod(method.id)}
              style={[
                styles.methodCard,
                isSelected && styles.methodCardSelected,
              ]}>
              <View style={styles.methodIconBox}>
                <Image
                  source={method.icon}
                  style={styles.methodIcon}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.methodTextCol}>
                <View style={styles.methodTitleRow}>
                  <Text style={styles.methodTitle}>{method.title}</Text>
                  {method.badge && (
                    <View style={styles.methodBadge}>
                      <Text style={styles.methodBadgeText}>{method.badge}</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
              </View>

              <View
                style={[
                  styles.radioOuter,
                  isSelected && styles.radioOuterSelected,
                ]}>
                {isSelected && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Bottom Checkout Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomTotalCol}>
          <Text style={styles.bottomTotalLabel}>Total Tagihan</Text>
          <Text style={styles.bottomTotalAmount}>
            {formatRupiah(totalAmount)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.payButton}
          activeOpacity={0.88}
          onPress={handlePayNow}>
          <Text style={styles.payButtonText}>
            {'Bayar Sekarang via\nMidtrans'}
          </Text>
          <Image
            source={ASSETS.arrowRight}
            style={styles.payArrowIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default KlienPembayaranEscrowScreen;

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
  },
  backBtn: {
    width: 36,
    height: 36,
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
    fontSize: 19.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginLeft: 4,
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF5FF',
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 6,
    gap: 6,
  },
  lockIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blue,
  },
  secureBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blue,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 24,
  },

  escrowBanner: {
    backgroundColor: COLORS.escrowCardBg,
    borderWidth: 1,
    borderColor: COLORS.escrowCardBorder,
    borderRadius: 16,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  shieldIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.shieldBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.shieldIconColor,
  },
  escrowBannerTextCol: {
    flex: 1,
  },
  escrowBannerTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 3,
  },
  escrowBannerDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    marginBottom: 20,
  },
  summaryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 15,
  },
  summaryHeading: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 24,
  },
  escrowStatusPill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  escrowStatusText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.blueBadgeText,
    textAlign: 'center',
    lineHeight: 16,
  },

  projectBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8EEF5',
    padding: 14,
    marginBottom: 16,
  },
  projectBlock: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '500',
    marginBottom: 3,
  },
  projectValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 21,
  },
  projectDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginBottom: 12,
  },
  freelancerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  initialsCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.white,
  },
  freelancerTextCol: {
    flex: 1,
  },
  freelancerValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  priceRowSpaced: {
    marginTop: 11,
  },
  priceLabel: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  subsidyValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.greenText,
  },
  totalDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  totalLabel: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },

  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },

  methodCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  methodCardSelected: {
    borderColor: COLORS.navyDeep,
    backgroundColor: '#FCFDFE',
  },
  methodIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.iconBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.navyDeep,
  },
  methodTextCol: {
    flex: 1,
  },
  methodTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 3,
  },
  methodTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  methodBadge: {
    backgroundColor: COLORS.tealPillBg,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  methodBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.tealPillText,
  },
  methodSubtitle: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },

  radioOuter: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderColor: COLORS.navyDeep,
  },
  radioInner: {
    width: 11.5,
    height: 11.5,
    borderRadius: 6,
    backgroundColor: COLORS.navyDeep,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 24 : 26,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  bottomTotalCol: {
    justifyContent: 'center',
  },
  bottomTotalLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  bottomTotalAmount: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },
  payButton: {
    backgroundColor: COLORS.navyDeep,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  payButtonText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 18,
  },
  payArrowIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.white,
  },
});