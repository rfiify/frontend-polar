import React, { useEffect, useState } from 'react';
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
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';
import { ordersApi } from '../services/orders.api';
import { paymentsApi } from '../services/payments.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  tabCheck: require('../assets/klien/pesanan/iconTabCheck.png'),
  tabDoc: require('../assets/klien/pesanan/iconTabDoc.png'),
  devicePhone: require('../assets/klien/pesanan/iconDevicePhone.png'),
  verifiedCheck: require('../assets/klien/pesanan/iconVerifiedCheck.png'),
  clockRed: require('../assets/klien/pesanan/iconClockRed.png'),
  chatBubble: require('../assets/klien/pesanan/iconChat.png'),
  historyDoc: require('../assets/klien/pesanan/iconTabDoc.png'),
  downloadIcon: require('../assets/klien/pesanan/iconDownload.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyMid: '#123850',
  blue: '#1E6E9E',
  blueSoft: '#EEF6FC',
  blueBadgeBg: '#C8E7FA',
  blueBadgeText: '#175E88',
  redBadgeText: '#E03131',
  greenBadgeBg: '#C7F0D8',
  greenBadgeText: '#147A46',
  greenDot: '#169C58',
  tabTrackBg: '#E4EFF7',
  bgPage: '#F8FBFD',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  textMuted: '#8696A2',
  border: '#E7EEF3',
  dividerSoft: '#E2ECF4',
  iconBoxBg: '#EEF5FA',
};

const ACTIVE_ORDER = {
  id: 'PRJ-001',
  title: 'Desain UI/UX Mobile App Kopi Krakatau',
  assignee: 'Bagus Pratama',
  major: 'D4 TRPL Smt 7 Polinela',
  statusLabel: 'Proses Pengerjaan',
  stageText: 'Tahapan: Milestone 2 dari 3',
  stageRightText: 'Sedang dikerjakan',
  deadlineText: '2 hari lagi',
  ctaLabel: 'Lihat Status',
  ctaRoute: 'KlienStatusPesanan',
  ctaParams: {
    orderId: '#ESC-PRJ-2048',
    projectTitle: 'Desain UI/UX Mobile',
    freelancerName: 'Bagus Pratama',
    freelancerMajor: 'D4 TRPL Smt 7 Polinela',
  },
  chatParams: {
    orderId: '#ESC-PRJ-2048',
    freelancerName: 'Bagus Pratama',
    projectTitle: 'Desain UI/UX Mobile App Kopi Krakatau',
  },
};

const TRANSACTION_HISTORY = [
  {
    id: '#ESC-2024-7712',
    title: 'Redesain Landing Page',
    assignee: 'Siti Rahmawati • D3 Manajemen Informatika\nSmt 6',
    status: 'Selesai • Cair',
    date: '12 Okt 2024',
    amount: 'Rp 1.250.000',
    paymentMethod: 'Via BCA Virtual Account',
    detailRoute: 'KlienDetailTransaksi',
    detailParams: {
      orderId: '#ESC-2024-7712',
      projectTitle: 'Redesain Landing Page',
      categoryLabel: 'UI/UX Design',
      freelancerName: 'Siti Rahmawati',
      freelancerInitials: 'SR',
      freelancerMajor: 'D3 Manajemen Informatika Smt 6',
      amount: 'Rp 1.250.000',
      date: '12 Okt 2024',
      paymentMethod: 'BCA Virtual Account',
    },
  },
];

export default function KlienPesananScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<'aktif' | 'riwayat'>('aktif');
  const [activeOrder, setActiveOrder] = useState(ACTIVE_ORDER);
  const [activeCount, setActiveCount] = useState(1);
  const [transactions, setTransactions] = useState(TRANSACTION_HISTORY);

  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      try {
        const [ordersRes, txRes] = await Promise.allSettled([
          ordersApi.list(),
          paymentsApi.transactions(),
        ]);

        if (!mounted) {
          return;
        }

        if (ordersRes.status === 'fulfilled' && Array.isArray(ordersRes.value?.data)) {
          const activeList = ordersRes.value.data.filter(
            (o: any) => !['COMPLETED', 'CANCELLED'].includes(String(o.status || '').toUpperCase()),
          );
          if (activeList.length > 0) {
            const first: any = activeList[0];
            setActiveCount(activeList.length);
            setActiveOrder({
              id: String(first.id),
              title: String(first.gig_title || first.title || ACTIVE_ORDER.title),
              assignee: String(first.student_name || ACTIVE_ORDER.assignee),
              major: String(first.study_program || first.student_major || ACTIVE_ORDER.major),
              statusLabel: String(first.status || ACTIVE_ORDER.statusLabel),
              stageText: `Order #${first.id}`,
              stageRightText: String(first.status || 'Sedang dikerjakan'),
              deadlineText: first.deadline ? `Deadline: ${String(first.deadline).slice(0, 10)}` : ACTIVE_ORDER.deadlineText,
              ctaLabel: 'Lihat Status',
              ctaRoute: 'KlienStatusPesanan',
              ctaParams: {
                orderId: String(first.id),
                projectTitle: String(first.gig_title || first.title || ACTIVE_ORDER.title),
                freelancerName: String(first.student_name || ACTIVE_ORDER.assignee),
                freelancerMajor: String(first.study_program || ACTIVE_ORDER.major),
              },
              chatParams: {
                orderId: String(first.id),
                freelancerName: String(first.student_name || ACTIVE_ORDER.assignee),
                projectTitle: String(first.gig_title || first.title || ACTIVE_ORDER.title),
              },
            });
          }
        }

        if (txRes.status === 'fulfilled' && Array.isArray(txRes.value?.data) && txRes.value.data.length > 0) {
          const mapped = txRes.value.data.map((tx: any) => {
            const formattedAmount = `Rp ${Number(tx.amount || 0).toLocaleString('id-ID')}`;
            const freelancerName = String(tx.student_name || 'Mahasiswa POLAR');
            const initials = freelancerName
              .split(' ')
              .slice(0, 2)
              .map((p: string) => p[0] || '')
              .join('')
              .toUpperCase();
            return {
              id: String(tx.gateway_order_id || `#PAY-${tx.id}`),
              title: String(tx.gig_title || tx.item_name || `Pesanan #${tx.order_id}`),
              assignee: freelancerName,
              status: String(tx.status || 'PAID'),
              date: tx.created_at ? String(tx.created_at).slice(0, 10) : '-',
              amount: formattedAmount,
              paymentMethod: String(tx.payment_type || tx.gateway || 'Midtrans'),
              detailRoute: 'KlienDetailTransaksi',
              detailParams: {
                paymentId: tx.id,
                orderId: String(tx.order_id || tx.id),
                projectTitle: String(tx.gig_title || tx.item_name || `Pesanan #${tx.order_id}`),
                categoryLabel: String(tx.category || 'Proyek POLAR'),
                freelancerName,
                freelancerInitials: initials || 'MP',
                freelancerMajor: String(tx.study_program || 'Mahasiswa Polinela'),
                amount: formattedAmount,
                date: tx.created_at ? String(tx.created_at).slice(0, 10) : '-',
                paymentMethod: String(tx.payment_type || tx.gateway || 'Midtrans'),
              },
            };
          });
          setTransactions(mapped);
        }
      } catch {
        // Pertahankan fallback default jika offline / belum login
      }
    };

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  const handleDownloadInvoice = (item: (typeof TRANSACTION_HISTORY)[0]) => {
    Alert.alert(
      'Unduh Bukti Transaksi',
      `Bukti transaksi ${item.id} (${item.amount}) siap diunduh.`,
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      <View style={styles.headerWrapper}>
        <KlienHeader title="Pesanan" navigation={navigation} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Segmented Tab Switcher */}
        <View style={styles.segmentedWrapper}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('aktif')}
            style={[
              styles.segmentTab,
              activeTab === 'aktif' && styles.segmentTabActive,
            ]}>
            <Image
              source={ASSETS.tabCheck}
              style={[
                styles.segmentIcon,
                activeTab === 'aktif' && styles.segmentIconActive,
              ]}
              resizeMode="contain"
            />
            <Text
              style={[
                styles.segmentLabel,
                activeTab === 'aktif' && styles.segmentTextActive,
              ]}>
              Pesanan Aktif
            </Text>
            <View
              style={[
                styles.segmentCountPill,
                activeTab === 'aktif' && styles.segmentCountPillActive,
              ]}>
              <Text style={styles.segmentCountText}>{activeCount}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('riwayat')}
            style={[
              styles.segmentTab,
              activeTab === 'riwayat' && styles.segmentTabActive,
            ]}>
            <Image
              source={ASSETS.tabDoc}
              style={[
                styles.segmentIcon,
                activeTab === 'riwayat' && styles.segmentIconActive,
              ]}
              resizeMode="contain"
            />
            <Text
              style={[
                styles.segmentLabel,
                activeTab === 'riwayat' && styles.segmentTextActive,
              ]}>
              Riwayat Transaksi
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'aktif' ? (
          <>
            {/* Section Header */}
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Pesanan Sedang Dikelola</Text>
              <Text style={styles.sectionMetaCount}>{activeCount} Pekerjaan</Text>
            </View>

            {/* Single Order Card */}
            <View style={styles.orderCard}>
              <View style={styles.cardTopRow}>
                <View style={styles.orderIconBox}>
                  <Image
                    source={ASSETS.devicePhone}
                    style={styles.orderIconImg}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.orderHeaderCenter}>
                  <Text numberOfLines={1} style={styles.orderTitle}>
                    {activeOrder.title}
                  </Text>

                  <View style={styles.assigneeRow}>
                    <Text numberOfLines={1} style={styles.assigneeText}>
                      {activeOrder.assignee}
                    </Text>
                    <Image
                      source={ASSETS.verifiedCheck}
                      style={styles.verifiedIconImg}
                      resizeMode="contain"
                    />
                  </View>

                  <Text numberOfLines={1} style={styles.majorText}>
                    {activeOrder.major}
                  </Text>
                </View>

                <View style={styles.statusBadge}>
                  <View style={styles.statusBlueDot} />
                  <Text style={styles.statusBadgeText}>
                    {activeOrder.statusLabel}
                  </Text>
                </View>
              </View>

              <View style={styles.infoPanel}>
                <View style={styles.infoPanelTop}>
                  <Text style={styles.panelStageText}>
                    {activeOrder.stageText}
                  </Text>
                  <Text style={styles.panelStageRight}>
                    {activeOrder.stageRightText}
                  </Text>
                </View>
                <View style={styles.deadlineRow}>
                  <Image
                    source={ASSETS.clockRed}
                    style={styles.deadlineClockImg}
                    resizeMode="contain"
                  />
                  <Text style={styles.deadlineLabel}>
                    {activeOrder.deadlineText}
                  </Text>
                </View>
              </View>

              <View style={styles.cardActionsRow}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.primaryCtaBtn}
                  onPress={() =>
                    navigation.navigate(
                      activeOrder.ctaRoute,
                      activeOrder.ctaParams,
                    )
                  }>
                  <Text style={styles.primaryCtaText}>
                    {activeOrder.ctaLabel}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.chatSquareBtn}
                  onPress={() =>
                    navigation.navigate('KlienChat', activeOrder.chatParams)
                  }>
                  <Image
                    source={ASSETS.chatBubble}
                    style={styles.chatSquareIconImg}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </>
        ) : (
          <>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
              <Text style={styles.sectionMetaCount}>
                {transactions.length} Transaksi
              </Text>
            </View>

            {transactions.map(item => (
              <View key={item.id} style={styles.historyCard}>
                {/* Header Card */}
                <View style={styles.historyHeaderRow}>
                  <View style={styles.historyIconBox}>
                    <Image
                      source={ASSETS.historyDoc}
                      style={styles.historyIconImg}
                      resizeMode="contain"
                    />
                  </View>

                  <View style={styles.historyHeaderCenter}>
                    <Text numberOfLines={1} style={styles.historyTitle}>
                      {item.title}
                    </Text>
                    <Text style={styles.historyAssignee}>
                      {item.assignee}
                    </Text>
                  </View>

                  <View style={styles.historyDoneBadge}>
                    <View style={styles.historyGreenDot} />
                    <Text style={styles.historyDoneText}>{item.status}</Text>
                  </View>
                </View>

                {/* Summary Panel */}
                <View style={styles.historySummaryPanel}>
                  <View style={styles.summaryMetaRow}>
                    <Text style={styles.summaryMetaLabel}>ID Transaksi</Text>
                    <Text style={styles.summaryMetaValue}>{item.id}</Text>
                  </View>

                  <View style={styles.summaryMetaRow}>
                    <Text style={styles.summaryMetaLabel}>Tanggal</Text>
                    <Text style={styles.summaryMetaValue}>{item.date}</Text>
                  </View>

                  <View style={styles.summaryDivider} />

                  <View style={styles.summaryTotalRow}>
                    <Text style={styles.summaryTotalLabel}>
                      Total Pembayaran
                    </Text>
                    <View style={styles.summaryTotalRight}>
                      <Text style={styles.summaryTotalAmount}>
                        {item.amount}
                      </Text>
                      <Text style={styles.summaryPaymentMethod}>
                        {item.paymentMethod}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.cardActionsRow}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={styles.primaryCtaBtn}
                    onPress={() =>
                      navigation.navigate(item.detailRoute, item.detailParams)
                    }>
                    <Text style={styles.primaryCtaText}>Lihat Detail</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={styles.downloadSquareBtn}
                    onPress={() => handleDownloadInvoice(item)}>
                    <Image
                      source={ASSETS.downloadIcon}
                      style={styles.downloadIconImg}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>

      <KlienBottomNav navigation={navigation} active="KlienPesanan" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  headerWrapper: {
    paddingTop: Platform.OS === 'android' ? 0 : 16,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  segmentedWrapper: {
    flexDirection: 'row',
    backgroundColor: COLORS.tabTrackBg,
    borderRadius: 14,
    padding: 4,
  },
  segmentTab: {
    flex: 1,
    height: 44,
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    gap: 6,
  },
  segmentTabActive: {
    backgroundColor: COLORS.white,
    shadowColor: '#0B2B3F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  segmentIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.textSecondary,
  },
  segmentIconActive: {
    tintColor: COLORS.navy,
  },
  segmentLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  segmentTextActive: {
    color: COLORS.navy,
    fontWeight: '800',
  },
  segmentCountPill: {
    marginLeft: 2,
    backgroundColor: '#CFE4F2',
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 1.5,
  },
  segmentCountPillActive: {
    backgroundColor: COLORS.blueBadgeBg,
  },
  segmentCountText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.blueBadgeText,
  },

  sectionHeaderRow: {
    marginTop: 20,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.navy,
  },
  sectionMetaCount: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    shadowColor: '#0B2B3F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  orderIconBox: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.iconBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  orderIconImg: {
    width: 24,
    height: 24,
    tintColor: COLORS.navy,
  },
  orderHeaderCenter: {
    flex: 1,
    paddingRight: 8,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 21,
  },
  assigneeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    gap: 5,
  },
  assigneeText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textSecondary,
    flexShrink: 1,
  },
  verifiedIconImg: {
    width: 16,
    height: 16,
    tintColor: '#1C7ED6',
  },
  majorText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    lineHeight: 19,
    marginTop: 3,
  },

  statusBadge: {
    borderRadius: 14,
    backgroundColor: COLORS.blueBadgeBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statusBlueDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.blueBadgeText,
  },
  statusBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },

  infoPanel: {
    marginTop: 14,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  infoPanelTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  panelStageText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  panelStageRight: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.blue,
  },
  deadlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    gap: 6,
  },
  deadlineClockImg: {
    width: 15,
    height: 15,
    tintColor: COLORS.redBadgeText,
  },
  deadlineLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.redBadgeText,
  },

  cardActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
  },
  primaryCtaBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  primaryCtaText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.white,
  },
  chatSquareBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatSquareIconImg: {
    width: 20,
    height: 20,
    tintColor: COLORS.textSecondary,
  },

  historyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#0B2B3F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  historyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  historyIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.iconBoxBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  historyIconImg: {
    width: 21,
    height: 21,
    tintColor: COLORS.navy,
  },
  historyHeaderCenter: {
    flex: 1,
    paddingRight: 6,
  },
  historyTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 20,
  },
  historyAssignee: {
    marginTop: 3,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  historyDoneBadge: {
    backgroundColor: COLORS.greenBadgeBg,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
  },
  historyGreenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.greenDot,
  },
  historyDoneText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.greenBadgeText,
  },

  historySummaryPanel: {
    marginTop: 14,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 8,
  },
  summaryMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  summaryMetaLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  summaryMetaValue: {
    fontSize: 13.5,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.dividerSoft,
    marginVertical: 2,
  },
  summaryTotalRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 2,
  },
  summaryTotalLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginTop: 2,
  },
  summaryTotalRight: {
    alignItems: 'flex-end',
  },
  summaryTotalAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
  },
  summaryPaymentMethod: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  downloadSquareBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadIconImg: {
    width: 20,
    height: 20,
    tintColor: COLORS.textSecondary,
  },
});