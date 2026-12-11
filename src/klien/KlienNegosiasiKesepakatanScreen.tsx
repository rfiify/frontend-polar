import React, { useEffect, useState } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

let ClipboardModule: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  ClipboardModule = require('@react-native-clipboard/clipboard')?.default || null;
} catch {
  ClipboardModule = null;
}

// ============================================================
// ASSETS (IMPORT LOGO & IKON DARI FOLDER ASSETS)
// ============================================================

const iconBack = require('../assets/klien/negosiasi/iconBack.png');
const iconCopy = require('../assets/klien/negosiasi/iconCopy.png');
const iconChevronRight = require('../assets/klien/negosiasi/iconChevronRight.png');
const iconGlobe = require('../assets/klien/negosiasi/iconGlobe.png');

// Logo metode pembayaran & gateway
const logoBni = require('../assets/klien/negosiasi/logoBni.png');
const logoQris = require('../assets/klien/negosiasi/logoQris.png');
const logoGopay = require('../assets/klien/negosiasi/logoGopay.png');
const logoBca = require('../assets/klien/negosiasi/logoBca.png');
const logoDana = require('../assets/klien/negosiasi/logoDana.png');
const logoMandiri = require('../assets/klien/negosiasi/logoMandiri.png');
const logoMidtrans = require('../assets/klien/negosiasi/logoMidtrans.png');

type TransactionItem = {
  id: string;
  orderCode: string;
  status: 'Menunggu Pembayaran' | 'Selesai';
  title: string;
  subtitle: string;
  amountFormatted: string;
  amountValue: number;
  countdown?: string;
  vaNumber?: string;
};

type PopupStep = 'methods' | 'bni_va';

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'trx-1',
    orderCode: '#POLARFL-12-\nKHLN0SI4CF',
    status: 'Menunggu Pembayaran',
    title: 'Pengembangan Aplikasi Mobile Polinela',
    subtitle: 'Termin 1 - UI/UX & Integrasi API Pembayaran',
    amountFormatted: 'Rp3.000.000',
    amountValue: 3000000,
    countdown: '23:59:55',
    vaNumber: '9889554623428610',
  },
  {
    id: 'trx-2',
    orderCode: '#POLARFL-11-98AB21CXY',
    status: 'Selesai',
    title: 'Desain Sistem Informasi Akademik',
    subtitle: 'Pelunasan Proyek Vokasi',
    amountFormatted: 'Rp1.750.000',
    amountValue: 1750000,
    vaNumber: '9889554623428610',
  },
];

const parseCountdownToSeconds = (timeStr?: string): number => {
  if (!timeStr) return 24 * 3600 - 5;
  const parts = timeStr.split(':').map(n => Number(n));
  if (parts.length !== 3 || parts.some(isNaN)) return 24 * 3600 - 5;
  const [hours, minutes, seconds] = parts;
  return Math.max(0, hours * 3600 + minutes * 60 + seconds);
};

const formatSecondsToCountdown = (totalSeconds: number): string => {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  return [hours, minutes, seconds]
    .map(unit => String(unit).padStart(2, '0'))
    .join(':');
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      projectTitle?: string;
      freelancerName?: string;
      amount?: string;
      statusLabel?: string;
      openPaymentModal?: boolean;
    };
  };
};

const KlienTransaksiPembayaranScreen = ({ navigation, route }: Props) => {
  const params = route?.params || {};

  const [filterStatus, setFilterStatus] = useState<
    'Semua' | 'Menunggu Pembayaran' | 'Selesai'
  >('Semua');
  const [selectedTrx, setSelectedTrx] = useState<TransactionItem>(
    INITIAL_TRANSACTIONS[0],
  );
  const [paymentModalVisible, setPaymentModalVisible] = useState<boolean>(false);
  const [popupStep, setPopupStep] = useState<PopupStep>('methods');
  const [detailExpanded, setDetailExpanded] = useState<boolean>(false);
  const [howToPayExpanded, setHowToPayExpanded] = useState<boolean>(true);
  const [otherBankExpanded, setOtherBankExpanded] = useState<boolean>(true);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    parseCountdownToSeconds(INITIAL_TRANSACTIONS[0].countdown),
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [language, setLanguage] = useState<'ID' | 'EN'>('ID');

  useEffect(() => {
    if (params.amount || params.projectTitle) {
      const numeric =
        Number(String(params.amount || '3000000').replace(/\D/g, '')) ||
        3000000;
      const formatted = `Rp${numeric.toLocaleString('id-ID')}`;
      const incomingTrx: TransactionItem = {
        id: 'trx-custom',
        orderCode: '#POLARFL-12-\nKHLN0SI4CF',
        status: 'Menunggu Pembayaran',
        title: params.projectTitle || 'Pengembangan Aplikasi Mobile Polinela',
        subtitle: params.freelancerName
          ? `Termin 1 - ${params.freelancerName}`
          : 'Termin 1 - UI/UX & Integrasi API Pembayaran',
        amountFormatted: formatted,
        amountValue: numeric,
        countdown: '23:59:55',
        vaNumber: '9889554623428610',
      };
      setSelectedTrx(incomingTrx);
      setRemainingSeconds(parseCountdownToSeconds(incomingTrx.countdown));
      if (params.openPaymentModal) {
        setPopupStep('methods');
        setPaymentModalVisible(true);
      }
    }
  }, [
    params.amount,
    params.projectTitle,
    params.freelancerName,
    params.openPaymentModal,
  ]);

  // Timer hitung mundur berjalan setiap 1 detik saat pop-up terbuka
  useEffect(() => {
    if (!paymentModalVisible) return;

    const intervalId = setInterval(() => {
      setRemainingSeconds(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [paymentModalVisible]);

  const filteredTransactions = INITIAL_TRANSACTIONS.filter(item =>
    filterStatus === 'Semua' ? true : item.status === filterStatus,
  );

  const cycleFilter = () => {
    setFilterStatus(prev => {
      if (prev === 'Semua') return 'Menunggu Pembayaran';
      if (prev === 'Menunggu Pembayaran') return 'Selesai';
      return 'Semua';
    });
  };

  const resetPopupState = () => {
    setPopupStep('methods');
    setDetailExpanded(false);
    setHowToPayExpanded(true);
    setOtherBankExpanded(true);
    setCopiedKey(null);
    setStatusFeedback(null);
  };

  const handleOpenPayment = (item: TransactionItem) => {
    setSelectedTrx(item);
    setRemainingSeconds(parseCountdownToSeconds(item.countdown));
    resetPopupState();
    setPaymentModalVisible(true);
  };

  const handleClosePopup = () => {
    setPaymentModalVisible(false);
    resetPopupState();
  };

  const cleanOrderId = selectedTrx.orderCode.replace(/\s+/g, '');
  const vaNumber = selectedTrx.vaNumber || '9889554623428610';

  const handleCopyText = (key: string, valueToCopy: string) => {
    try {
      if (ClipboardModule && typeof ClipboardModule.setString === 'function') {
        ClipboardModule.setString(valueToCopy);
      }
    } catch {
      // Abaikan jika native clipboard belum terpasang
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(prev => (prev === key ? null : prev));
    }, 1800);
  };

  const handleOpenBniVa = () => {
    setPopupStep('bni_va');
    setCopiedKey(null);
    setStatusFeedback(null);
  };

  const handleSelectMethod = (method: string) => {
    setPaymentModalVisible(false);
    resetPopupState();
    navigation.navigate('DetailPembayaran', {
      transaction: selectedTrx,
      paymentMethod: method,
    });
  };

  const formattedCountdown = formatSecondsToCountdown(remainingSeconds);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFD"
        translucent={false}
      />

      {/* ======================================================
          BACKGROUND LAYER (HEADER + DAFTAR TRANSAKSI)
      ====================================================== */}
      <View
        style={[
          styles.backgroundLayer,
          paymentModalVisible && styles.backgroundDimmed,
        ]}>
        {/* TOP HEADER BAR */}
        <View style={styles.topHeader}>
          <TouchableOpacity
            style={styles.backBtn}
            activeOpacity={0.75}
            onPress={() => navigation.goBack()}>
            <Image
              source={iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.topHeaderTitle}>POLAR Klien</Text>

          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>Pesanan & Transaksi</Text>
          </View>
        </View>

        {/* MAIN CONTENT: DAFTAR TRANSAKSI */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Daftar Transaksi</Text>
            <TouchableOpacity activeOpacity={0.7} onPress={cycleFilter}>
              <Text style={styles.filterLinkText}>
                {filterStatus === 'Semua'
                  ? 'Filter'
                  : `Filter: ${filterStatus}`}
              </Text>
            </TouchableOpacity>
          </View>

          {filteredTransactions.map(item => {
            const isPending = item.status === 'Menunggu Pembayaran';

            return (
              <View key={item.id} style={styles.trxCard}>
                <View style={styles.trxTopRow}>
                  <Text style={styles.trxOrderCode}>{item.orderCode}</Text>

                  <View
                    style={[
                      styles.statusChip,
                      isPending
                        ? styles.statusChipPending
                        : styles.statusChipDone,
                    ]}>
                    <Text
                      style={[
                        styles.statusChipText,
                        isPending
                          ? styles.statusChipTextPending
                          : styles.statusChipTextDone,
                      ]}>
                      {item.status === 'Menunggu Pembayaran'
                        ? 'Menunggu\nPembayaran'
                        : 'Selesai'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.trxTitle}>{item.title}</Text>
                <Text style={styles.trxSubtitle}>{item.subtitle}</Text>

                <View style={styles.trxDivider} />

                <View style={styles.trxBottomRow}>
                  <Text style={styles.trxAmount}>{item.amountFormatted}</Text>

                  {isPending ? (
                    <TouchableOpacity
                      style={styles.payNowBtn}
                      activeOpacity={0.85}
                      onPress={() => handleOpenPayment(item)}>
                      <Text style={styles.payNowBtnText}>Bayar Sekarang</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      activeOpacity={0.75}
                      onPress={() => handleOpenPayment(item)}>
                      <Text style={styles.invoiceLinkText}>Lihat Invoice</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* ======================================================
          POP-UP PEMBAYARAN (METODE BAYAR & DETAIL BNI VA)
      ====================================================== */}
      {paymentModalVisible && (
        <View style={styles.popupOverlayRoot}>
          <TouchableOpacity
            style={styles.popupBackdrop}
            activeOpacity={1}
            onPress={handleClosePopup}
          />

          <View style={styles.popupCard}>
            {/* Header Pop-up */}
            <View style={styles.popupHeader}>
              <Text style={styles.popupTitle}>
                {popupStep === 'bni_va' ? 'pjbl25' : 'Pembayaran'}
              </Text>
              <TouchableOpacity
                style={styles.popupCloseBtn}
                activeOpacity={0.75}
                onPress={handleClosePopup}>
                <Text style={styles.popupCloseGlyph}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.popupHeaderDivider} />

            <ScrollView
              showsVerticalScrollIndicator={false}
              bounces={false}
              contentContainerStyle={styles.popupScrollContent}>
              {/* Blok Nominal & Order ID */}
              <View style={styles.summaryBlueBox}>
                <View style={styles.amountRow}>
                  <Text style={styles.amountText}>
                    {selectedTrx.amountFormatted}
                  </Text>
                  <TouchableOpacity
                    style={styles.copyBtn}
                    activeOpacity={0.7}
                    onPress={() => handleCopyText('orderId', cleanOrderId)}>
                    <Image
                      source={iconCopy}
                      style={styles.copyIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                  {copiedKey === 'orderId' && (
                    <Text style={styles.copiedBadge}>ID Tersalin</Text>
                  )}
                </View>

                <View style={styles.orderMetaRow}>
                  <TouchableOpacity
                    style={styles.orderIdLeft}
                    activeOpacity={0.75}
                    onPress={() => handleCopyText('orderId', cleanOrderId)}>
                    <Image
                      source={iconCopy}
                      style={styles.smallCopyIcon}
                      resizeMode="contain"
                    />
                    <Text style={styles.orderIdText} numberOfLines={1}>
                      Order ID {cleanOrderId}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => setDetailExpanded(prev => !prev)}>
                    <Text style={styles.rincianText}>
                      Rincian {detailExpanded ? '▴' : '▾'}
                    </Text>
                  </TouchableOpacity>
                </View>

                {detailExpanded && (
                  <View style={styles.rincianDetailBox}>
                    <Text style={styles.rincianDetailText}>
                      {selectedTrx.title} — {selectedTrx.subtitle}
                    </Text>
                  </View>
                )}
              </View>

              {/* Countdown Banner */}
              <View style={styles.countdownBar}>
                <Text style={styles.countdownText}>
                  {popupStep === 'bni_va'
                    ? `Bayar dalam  ${formattedCountdown}`
                    : `Pilih dalam  ${formattedCountdown}`}
                </Text>
              </View>

              {popupStep === 'methods' ? (
                /* Daftar Metode Pembayaran */
                <View style={styles.methodsContainer}>
                  <Text style={styles.methodGroupTitle}>
                    Rekomendasi metode bayar
                  </Text>

                  <TouchableOpacity
                    style={styles.recommendedCard}
                    activeOpacity={0.8}
                    onPress={handleOpenBniVa}>
                    <View style={styles.recommendedLeft}>
                      <View style={styles.recommendedLogoBox}>
                        <Image
                          source={logoBni}
                          style={styles.bniLogo}
                          resizeMode="contain"
                        />
                      </View>
                      <Text style={styles.recommendedName}>
                        BNI virtual account
                      </Text>
                    </View>

                    <Image
                      source={iconChevronRight}
                      style={styles.chevronIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>

                  <Text style={styles.allMethodsTitle}>
                    Semua metode pembayaran
                  </Text>
                  <View style={styles.rowDivider} />

                  {/* Virtual Account */}
                  <TouchableOpacity
                    style={styles.methodRow}
                    activeOpacity={0.75}
                    onPress={handleOpenBniVa}>
                    <View style={styles.methodRowLeft}>
                      <Text style={styles.methodTitle}>Virtual account</Text>
                      <View style={styles.singleLogoChip}>
                        <Image
                          source={logoBni}
                          style={styles.miniBniLogo}
                          resizeMode="contain"
                        />
                      </View>
                    </View>

                    <Image
                      source={iconChevronRight}
                      style={styles.chevronIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>

                  <View style={styles.rowDivider} />

                  {/* QRIS & E-Wallet */}
                  <TouchableOpacity
                    style={styles.methodRow}
                    activeOpacity={0.75}
                    onPress={() => handleSelectMethod('QRIS')}>
                    <View style={styles.methodRowLeft}>
                      <Text style={styles.methodTitle}>QRIS</Text>

                      <View style={styles.logoChipsRow}>
                        <View style={styles.logoChip}>
                          <Image
                            source={logoQris}
                            style={styles.qrisLogo}
                            resizeMode="contain"
                          />
                        </View>

                        <View style={styles.logoChip}>
                          <Image
                            source={logoGopay}
                            style={styles.gopayLogo}
                            resizeMode="contain"
                          />
                        </View>

                        <View style={styles.logoChip}>
                          <Image
                            source={logoBca}
                            style={styles.bcaLogo}
                            resizeMode="contain"
                          />
                        </View>

                        <View style={styles.logoChip}>
                          <Image
                            source={logoDana}
                            style={styles.danaLogo}
                            resizeMode="contain"
                          />
                        </View>

                        <View style={styles.logoChip}>
                          <Image
                            source={logoMandiri}
                            style={styles.mandiriLogo}
                            resizeMode="contain"
                          />
                        </View>
                      </View>
                    </View>

                    <Image
                      source={iconChevronRight}
                      style={styles.chevronIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>

                  <View style={styles.rowDivider} />
                </View>
              ) : (
                /* Detail Nomor Virtual Account BNI */
                <View style={styles.vaDetailContainer}>
                  <View style={styles.bankTopRow}>
                    <Text style={styles.bankNameTitle}>Bank BNI</Text>
                    <View style={styles.vaHeaderLogoBox}>
                      <Image
                        source={logoBni}
                        style={styles.vaHeaderBniLogo}
                        resizeMode="contain"
                      />
                    </View>
                  </View>

                  <Text style={styles.vaInstructionSubtitle}>
                    Lakukan pembayaran dari rekening Bank BNI ke nomor virtual
                    account di bawah ini.
                  </Text>

                  <Text style={styles.vaNumberLabel}>
                    Nomor virtual account
                  </Text>

                  <View style={styles.vaNumberRow}>
                    <Text style={styles.vaNumberValue}>{vaNumber}</Text>
                    <TouchableOpacity
                      activeOpacity={0.75}
                      onPress={() => handleCopyText('va', vaNumber)}>
                      <Text style={styles.salinActionText}>
                        {copiedKey === 'va' ? 'Tersalin' : 'Salin'}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.rowDivider} />

                  {/* Accordion: Cara bayar */}
                  <TouchableOpacity
                    style={styles.accordionHeader}
                    activeOpacity={0.75}
                    onPress={() => setHowToPayExpanded(prev => !prev)}>
                    <View style={styles.accordionLeft}>
                      <View style={styles.helpCircleIcon}>
                        <Text style={styles.helpCircleGlyph}>?</Text>
                      </View>
                      <Text style={styles.accordionTitle}>Cara bayar</Text>
                    </View>
                    <Text style={styles.accordionChevron}>
                      {howToPayExpanded ? '⌃' : '⌄'}
                    </Text>
                  </TouchableOpacity>

                  {howToPayExpanded && (
                    <View style={styles.guideCard}>
                      <Text style={styles.guideStepText}>
                        Pilih <Text style={styles.guideBold}>transfer</Text>.
                      </Text>
                      <Text style={styles.guideStepText}>
                        Pilih{' '}
                        <Text style={styles.guideBold}>
                          virtual account billing
                        </Text>
                        .
                      </Text>
                      <Text style={styles.guideStepText}>
                        Pilih{' '}
                        <Text style={styles.guideBold}>rekening debit</Text>{' '}
                        yang akan digunakan.
                      </Text>
                      <Text style={styles.guideStepText}>
                        Masukkan{' '}
                        <Text style={styles.guideBold}>
                          nomor virtual account
                        </Text>
                        , lalu <Text style={styles.guideBold}>konfirmasi</Text>.
                      </Text>
                      <Text style={styles.guideStepText}>
                        Pembayaran berhasil.
                      </Text>
                    </View>
                  )}

                  <View style={styles.rowDivider} />

                  {/* Accordion: Via bank lainnya */}
                  <TouchableOpacity
                    style={styles.accordionHeader}
                    activeOpacity={0.75}
                    onPress={() => setOtherBankExpanded(prev => !prev)}>
                    <Text style={styles.accordionTitle}>Via bank lainnya</Text>
                    <Text style={styles.accordionChevron}>
                      {otherBankExpanded ? '⌃' : '⌄'}
                    </Text>
                  </TouchableOpacity>

                  {otherBankExpanded && (
                    <View style={styles.guideCard}>
                      <Text style={styles.guideStepText}>
                        Pilih <Text style={styles.guideBold}>bank</Text> &{' '}
                        <Text style={styles.guideBold}>cara bayar</Text>{' '}
                        (ATM/internet/mobile banking){' '}
                        <Text style={styles.guideBold}>
                          yang Anda inginkan
                        </Text>
                        .
                      </Text>
                      <Text style={styles.guideStepText}>
                        Pilih{' '}
                        <Text style={styles.guideBold}>transfer ke bank lain</Text>
                        .
                      </Text>
                      <Text style={styles.guideStepText}>
                        Masukkan{' '}
                        <Text style={styles.guideBold}>
                          nomor virtual account BNI
                        </Text>
                        .
                      </Text>
                      <Text style={styles.guideStepText}>
                        Masukkan{' '}
                        <Text style={styles.guideBold}>
                          jumlah yang akan dibayar
                        </Text>
                        , lalu <Text style={styles.guideBold}>konfirmasi</Text>.
                      </Text>
                      <Text style={styles.guideStepText}>
                        Pembayaran selesai.
                      </Text>
                    </View>
                  )}

                  <View style={styles.rowDivider} />

                  {statusFeedback && (
                    <Text style={styles.statusFeedbackText}>
                      {statusFeedback}
                    </Text>
                  )}
                </View>
              )}
            </ScrollView>

            {/* Footer Pop-up */}
            {popupStep === 'bni_va' ? (
              <View style={styles.vaBottomActionBar}>
                <TouchableOpacity
                  style={styles.cekStatusBtn}
                  activeOpacity={0.88}
                  onPress={() =>
                    setStatusFeedback(
                      'Menunggu pembayaran masuk ke Virtual Account BNI.',
                    )
                  }>
                  <Text style={styles.cekStatusBtnText}>Cek status</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.popupFooter}>
                <TouchableOpacity
                  style={styles.langButton}
                  activeOpacity={0.75}
                  onPress={() =>
                    setLanguage(prev => (prev === 'ID' ? 'EN' : 'ID'))
                  }>
                  <Image
                    source={iconGlobe}
                    style={styles.globeIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.langChevron}>⌄</Text>
                  <Text style={styles.langText}>{language}</Text>
                </TouchableOpacity>

                <View style={styles.poweredRow}>
                  <Text style={styles.poweredLabel}>Powered by</Text>
                  <View style={styles.midtransCircle} />
                  <Image
                    source={logoMidtrans}
                    style={styles.midtransLogo}
                    resizeMode="contain"
                  />
                </View>
              </View>
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default KlienTransaksiPembayaranScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFD',
  },
  backgroundLayer: {
    flex: 1,
  },
  backgroundDimmed: {
    opacity: 0.35,
  },

  topHeader: {
    height: 102,
    paddingHorizontal: 18,
    paddingBottom: 13,
    backgroundColor: '#F8FAFD',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 3,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#082F47',
  },
  topHeaderTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: '700',
    color: '#082F47',
    marginLeft: 8,
    marginBottom: 6,
  },
  headerBadge: {
    backgroundColor: '#DCE8F5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 5,
  },
  headerBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#163A58',
  },

  scrollView: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 32,
  },

  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  filterLinkText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1E6495',
  },

  trxCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 18,
    marginBottom: 16,
  },
  trxTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 14,
  },
  trxOrderCode: {
    fontSize: 13,
    lineHeight: 18,
    color: '#64748B',
    fontWeight: '500',
  },
  statusChip: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  statusChipPending: {
    backgroundColor: '#C5E1F6',
  },
  statusChipDone: {
    backgroundColor: '#C4F3EA',
  },
  statusChipText: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 17,
  },
  statusChipTextPending: {
    color: '#1B5E8A',
  },
  statusChipTextDone: {
    color: '#0E7C66',
  },

  trxTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 23,
    marginBottom: 5,
  },
  trxSubtitle: {
    fontSize: 13.5,
    color: '#64748B',
    lineHeight: 19,
  },
  trxDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },
  trxBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trxAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0B2840',
  },
  payNowBtn: {
    backgroundColor: '#0B2840',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  payNowBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  invoiceLinkText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#334155',
  },

  // ============================================================
  // FLOATING POP-UP OVERLAY
  // ============================================================
  popupOverlayRoot: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    zIndex: 50,
    elevation: 20,
  },
  popupBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.56)',
  },
  popupCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '86%',
    overflow: 'hidden',
    elevation: 24,
  },
  popupHeader: {
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  popupTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0B172A',
  },
  popupCloseBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  popupCloseGlyph: {
    fontSize: 19,
    color: '#0B172A',
    fontWeight: '500',
  },
  popupHeaderDivider: {
    height: 1,
    backgroundColor: '#C5DCF6',
  },
  popupScrollContent: {
    paddingBottom: 12,
  },

  summaryBlueBox: {
    backgroundColor: '#F2F7FD',
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 14,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  amountText: {
    fontSize: 27,
    fontWeight: '900',
    color: '#0B172A',
    letterSpacing: -0.5,
  },
  copyBtn: {
    padding: 4,
  },
  copyIcon: {
    width: 18,
    height: 18,
    tintColor: '#2B5B84',
  },
  copiedBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: '#195E91',
  },

  orderMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  orderIdLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 6,
  },
  smallCopyIcon: {
    width: 14,
    height: 14,
    tintColor: '#2B5B84',
  },
  orderIdText: {
    fontSize: 13.5,
    color: '#334155',
    flex: 1,
  },
  rincianText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#195E91',
  },
  rincianDetailBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#D6E6F7',
  },
  rincianDetailText: {
    fontSize: 12.5,
    color: '#475569',
  },

  countdownBar: {
    backgroundColor: '#DCEBFA',
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownText: {
    fontSize: 13.5,
    color: '#1E293B',
    fontWeight: '500',
  },

  methodsContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingTop: 16,
  },
  methodGroupTitle: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '500',
    marginBottom: 10,
  },
  recommendedCard: {
    backgroundColor: '#EFF6FE',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  recommendedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  recommendedLogoBox: {
    width: 44,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  bniLogo: {
    width: 34,
    height: 18,
  },
  recommendedName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0B172A',
  },
  chevronIcon: {
    width: 16,
    height: 16,
    tintColor: '#1E293B',
  },

  allMethodsTitle: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '500',
    marginBottom: 10,
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#CBD5E1',
  },
  methodRow: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  methodRowLeft: {
    flex: 1,
    gap: 8,
  },
  methodTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0B172A',
  },
  singleLogoChip: {
    alignSelf: 'flex-start',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#EEF5FD',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  miniBniLogo: {
    width: 30,
    height: 14,
  },

  logoChipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
  },
  logoChip: {
    height: 26,
    paddingHorizontal: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#EEF5FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrisLogo: {
    width: 34,
    height: 14,
  },
  gopayLogo: {
    width: 42,
    height: 14,
  },
  bcaLogo: {
    width: 32,
    height: 14,
  },
  danaLogo: {
    width: 38,
    height: 14,
  },
  mandiriLogo: {
    width: 46,
    height: 14,
  },

  // Detail BNI Virtual Account
  vaDetailContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 6,
  },
  bankTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  bankNameTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0B172A',
  },
  vaHeaderLogoBox: {
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#EEF5FD',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  vaHeaderBniLogo: {
    width: 34,
    height: 16,
  },
  vaInstructionSubtitle: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#64748B',
    marginBottom: 14,
  },
  vaNumberLabel: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 6,
  },
  vaNumberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
  },
  vaNumberValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0B172A',
    letterSpacing: 0.3,
  },
  salinActionText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#195E91',
  },

  accordionHeader: {
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accordionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  helpCircleIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#195E91',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpCircleGlyph: {
    fontSize: 11,
    fontWeight: '800',
    color: '#195E91',
    lineHeight: 13,
  },
  accordionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0B172A',
  },
  accordionChevron: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '700',
  },

  guideCard: {
    backgroundColor: '#EFF6FE',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCEBFA',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
    gap: 7,
  },
  guideStepText: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#475569',
  },
  guideBold: {
    fontWeight: '700',
    color: '#1E293B',
  },
  statusFeedbackText: {
    marginTop: 10,
    fontSize: 12.5,
    fontWeight: '600',
    color: '#195E91',
    textAlign: 'center',
  },

  vaBottomActionBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 18 : 22,
  },
  cekStatusBtn: {
    height: 48,
    borderRadius: 10,
    backgroundColor: '#092438',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cekStatusBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  popupFooter: {
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingTop: 11,
    paddingBottom: Platform.OS === 'android' ? 18 : 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  langButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  globeIcon: {
    width: 18,
    height: 18,
    tintColor: '#334155',
  },
  langChevron: {
    fontSize: 13,
    color: '#334155',
    marginTop: -3,
  },
  langText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  poweredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  poweredLabel: {
    fontSize: 12.5,
    color: '#475569',
  },
  midtransCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1E6495',
  },
  midtransLogo: {
    width: 62,
    height: 16,
  },
});