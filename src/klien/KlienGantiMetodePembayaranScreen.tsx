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
  TouchableOpacity,
  View,
} from 'react-native';
import { paymentsApi } from '../services/payments.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  back: require('../assets/klien/negosiasi/iconBack.png'),
  shieldLock: require('../assets/klien/pembayaran/iconShield.png'),
  info: require('../assets/klien/pembayaran/iconInfo.png'),
  qris: require('../assets/klien/pembayaran/iconQris.png'),
  card: require('../assets/klien/pembayaran/iconCard.png'),
};

type PaymentOptionId = 'qris' | 'bca' | 'mandiri' | 'bri' | 'bni' | 'card';

type PaymentOptionItem = {
  id: PaymentOptionId;
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: ImageSourcePropType;
  codeText?: string;
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      orderId?: string;
      projectTitle?: string;
      freelancerName?: string;
      amount?: number | string;
      currentMethod?: string;
      nmid?: string;
    };
  };
};

const COLORS = {
  navyDeep: '#0E2941',
  navy: '#123447',
  blue: '#1E6495',
  blueBadgeBg: '#D8ECFC',
  blueBadgeText: '#1E6495',
  secureTealBg: '#B8F2E6',
  secureTealText: '#0B5D4E',
  statusBluePillBg: '#D8ECFC',
  statusBluePillText: '#1E6495',
  tealPillBg: '#D4F5EF',
  tealPillText: '#0B8A74',
  codeBoxBg: '#E6F0FA',
  codeBoxText: '#1E5B8A',
  background: '#F7FAFC',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  border: '#E2E8F0',
  iconBoxBg: '#F1F5F9',
};

const PAYMENT_OPTIONS: PaymentOptionItem[] = [
  {
    id: 'qris',
    title: 'QRIS Instan',
    badge: 'Otomatis 24/7',
    subtitle: 'GoPay, OVO, Dana, ShopeePay, LinkAja',
    icon: ASSETS.qris,
  },
  {
    id: 'bca',
    title: 'BCA Virtual Account',
    codeText: 'BCA',
  },
  {
    id: 'mandiri',
    title: 'Mandiri Virtual Account',
    codeText: 'MDR',
  },
  {
    id: 'bri',
    title: 'BRI Virtual Account',
    codeText: 'BRI',
  },
  {
    id: 'bni',
    title: 'BNI Virtual Account',
    codeText: 'BNI',
  },
  {
    id: 'card',
    title: 'Visa, Mastercard, JCB',
    subtitle: 'Cicilan 0% tersedia',
    icon: ASSETS.card,
  },
];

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

const resolveInitialSelection = (currentMethod?: string): PaymentOptionId => {
  const normalized = (currentMethod || '').toLowerCase();
  if (normalized.includes('mandiri')) return 'mandiri';
  if (normalized.includes('bri')) return 'bri';
  if (normalized.includes('bni')) return 'bni';
  if (
    normalized.includes('visa') ||
    normalized.includes('mastercard') ||
    normalized.includes('kartu') ||
    normalized.includes('card')
  ) {
    return 'card';
  }
  if (normalized.includes('bca')) return 'bca';
  return 'qris';
};

const KlienGantiMetodePembayaranScreen = ({ navigation, route }: Props) => {
  const params = route?.params || {};

  const orderId = params.orderId || '#ESC-PRJ-2048';
  const projectTitle =
    params.projectTitle || 'Pembuatan Fitur Checkout & Integrasi Midtrans';
  const freelancerName = params.freelancerName || 'Bagus Pratama';
  const totalTagihan = parseAmount(params.amount);
  const currentMethod = params.currentMethod || 'BCA Virtual Account';
  const nmid = params.nmid || 'NMID: ID1020030040050';

  const [selectedId, setSelectedId] = useState<PaymentOptionId>(
    resolveInitialSelection(currentMethod),
  );
  const [submitting, setSubmitting] = useState(false);

  const renderOptionCard = (option: PaymentOptionItem) => {
    const isSelected = selectedId === option.id;

    return (
      <TouchableOpacity
        key={option.id}
        activeOpacity={0.85}
        onPress={() => setSelectedId(option.id)}
        style={[styles.optionCard, isSelected && styles.optionCardSelected]}>
        {option.codeText ? (
          <View style={styles.bankCodeBox}>
            <Text style={styles.bankCodeText}>{option.codeText}</Text>
          </View>
        ) : (
          <View style={styles.optionIconBox}>
            {option.icon && (
              <Image
                source={option.icon}
                style={styles.optionIcon}
                resizeMode="contain"
              />
            )}
          </View>
        )}

        <View style={styles.optionTextCol}>
          <View style={styles.optionTitleRow}>
            <Text style={styles.optionTitle}>{option.title}</Text>
            {option.badge && (
              <View style={styles.autoBadge}>
                <Text style={styles.autoBadgeText}>{option.badge}</Text>
              </View>
            )}
          </View>

          {option.subtitle && (
            <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
          )}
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
  };

  const handleConfirmMethod = async () => {
    if (submitting) {
      return;
    }

    const chosen =
      PAYMENT_OPTIONS.find(item => item.id === selectedId) || PAYMENT_OPTIONS[0];
    const numericOrderId = Number(String(orderId || '').replace(/[^0-9]/g, ''));

    if (!numericOrderId || Number.isNaN(numericOrderId)) {
      navigation.navigate('KlienPembayaranMidtrans', {
        orderId,
        projectTitle,
        freelancerName,
        amount: totalTagihan,
        methodLabel: chosen.title,
        nmid,
      });
      return;
    }

    try {
      setSubmitting(true);
      const res = await paymentsApi.create(numericOrderId);
      const payment: any = res?.data || {};
      navigation.navigate('KlienPembayaranMidtrans', {
        orderId: String(payment.gateway_order_id || orderId),
        rawOrderId: numericOrderId,
        paymentId: payment.payment_id,
        snapToken: payment.snap_token,
        redirectUrl: payment.redirect_url,
        projectTitle,
        freelancerName,
        amount: payment.gross_amount || totalTagihan,
        methodLabel: chosen.title,
        nmid,
      });
    } catch (err: any) {
      Alert.alert(
        'Gagal Mengganti Metode',
        err?.message || 'Tidak dapat membuat sesi pembayaran baru.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const qrisOption = PAYMENT_OPTIONS[0];
  const vaOptions = PAYMENT_OPTIONS.slice(1, 5);
  const cardOption = PAYMENT_OPTIONS[5];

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
            onPress={handleCancel}>
            <Image
              source={ASSETS.back}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            {'Ganti Metode\nPembayaran'}
          </Text>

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
        {/* Order Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.orderTopRow}>
            <Text style={styles.orderIdText}>Order ID: {orderId}</Text>

            <View style={styles.waitingPill}>
              <View style={styles.waitingDot} />
              <Text style={styles.waitingPillText}>Menunggu Pembayaran</Text>
            </View>
          </View>

          <Text style={styles.projectTitle}>{projectTitle}</Text>

          <View style={styles.cardDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Tagihan</Text>
            <Text style={styles.totalAmount}>
              {formatRupiah(totalTagihan)}
            </Text>
          </View>

          <View style={styles.currentMethodRow}>
            <Image
              source={ASSETS.info}
              style={styles.infoIcon}
              resizeMode="contain"
            />
            <Text style={styles.currentMethodText}>
              {'Metode saat ini: '}
              <Text style={styles.currentMethodBold}>{currentMethod}</Text>
            </Text>
          </View>
        </View>

        {/* Pembayaran Instan */}
        <Text style={styles.groupHeading}>Pembayaran Instan</Text>
        {renderOptionCard(qrisOption)}

        {/* Virtual Account Bank */}
        <View style={styles.groupHeaderRow}>
          <Text style={styles.groupHeadingNoMargin}>Virtual Account Bank</Text>
          <Text style={styles.autoVerifyText}>Verifikasi Otomatis</Text>
        </View>
        {vaOptions.map(item => renderOptionCard(item))}

        {/* Kartu Kredit / Debit */}
        <Text style={styles.groupHeading}>Kartu Kredit / Debit</Text>
        {renderOptionCard(cardOption)}
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.confirmBtn}
          activeOpacity={0.88}
          onPress={handleConfirmMethod}>
          <Text style={styles.confirmBtnText}>Konfirmasi Metode Pembayaran</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBtn}
          activeOpacity={0.75}
          onPress={handleCancel}>
          <Text style={styles.cancelBtnText}>Batal</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default KlienGantiMetodePembayaranScreen;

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
    minHeight: 60,
    paddingHorizontal: 16,
    paddingVertical: 6,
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
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 22,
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
    paddingHorizontal: 15,
    paddingTop: 14,
    paddingBottom: 22,
  },

  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 18,
  },
  orderTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  orderIdText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  waitingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.statusBluePillBg,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 5,
  },
  waitingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.statusBluePillText,
  },
  waitingPillText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.statusBluePillText,
  },
  projectTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 21,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#EDF2F7',
    marginVertical: 13,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },
  currentMethodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blue,
  },
  currentMethodText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },
  currentMethodBold: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  groupHeading: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 10,
    marginTop: 4,
  },
  groupHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 10,
    marginTop: 6,
  },
  groupHeadingNoMargin: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  autoVerifyText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blue,
  },

  optionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 11,
  },
  optionCardSelected: {
    borderColor: COLORS.navyDeep,
    borderWidth: 2,
    backgroundColor: '#FCFDFE',
  },
  optionIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.iconBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIcon: {
    width: 21,
    height: 21,
    tintColor: COLORS.navyDeep,
  },
  bankCodeBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.codeBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankCodeText: {
    fontSize: 12.5,
    fontWeight: '900',
    color: COLORS.codeBoxText,
  },
  optionTextCol: {
    flex: 1,
  },
  optionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
  },
  optionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  autoBadge: {
    backgroundColor: COLORS.tealPillBg,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  autoBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.tealPillText,
  },
  optionSubtitle: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginTop: 2,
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
    paddingBottom: Platform.OS === 'android' ? 22 : 24,
    marginBottom: 4,
  },
  confirmBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  confirmBtnText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  cancelBtn: {
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
  },
});