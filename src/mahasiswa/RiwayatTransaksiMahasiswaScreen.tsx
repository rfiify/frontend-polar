import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
  ImageSourcePropType,
} from 'react-native';
import { profileApi } from '../services/profile.api';

export const RIWAYAT_TRANSAKSI_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  calendar: require('../assets/Mahasiswa/calendar.png'),
  money: require('../assets/Mahasiswa/money.png'),
  wallet: require('../assets/Mahasiswa/wallet.png'),
  editDoc: require('../assets/Mahasiswa/edit-doc.png'),
  hourglass: require('../assets/Mahasiswa/hourglass.png'),
  office: require('../assets/Mahasiswa/office.png'),
  ceklisGerigi: require('../assets/Mahasiswa/ceklisgerigi.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  clock: require('../assets/Mahasiswa/clock.png'),
  document: require('../assets/Mahasiswa/document.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

type TransactionItem = {
  id: string;
  accentColor: string;
  iconBg: string;
  iconAsset: ImageSourcePropType;
  iconTint: string;
  title: string;
  amount: string;
  amountIsPositive: boolean;
  client: string;
  project: string;
  statusLabel: string;
  statusType: 'success' | 'pending';
  boxTitle?: string;
  boxAmount?: string;
  boxNote?: string;
  refId: string;
  dateTime: string;
  footerIcon: ImageSourcePropType;
  footerLabel: string;
  actionType: 'receipt' | 'escrow';
};

const TRANSACTIONS: TransactionItem[] = [
  {
    id: '1',
    accentColor: '#064E3B',
    iconBg: '#DCFCE7',
    iconAsset: RIWAYAT_TRANSAKSI_ASSETS.money,
    iconTint: '#15803D',
    title: 'Pencairan Honor Web l',
    amount: '+Rp 2.000.000',
    amountIsPositive: true,
    client: 'PT Agro Digital Solusindo',
    project: 'Dashboard IoT Monitoring\nTani',
    statusLabel: 'Berhasil',
    statusType: 'success',
    boxTitle: 'Nilai Bruto Honor:',
    boxAmount: 'Rp 2.050.000',
    refId: 'Ref ID: TRX-POLAR-20250224-\n8821',
    dateTime: '24 Feb 2025 • 10:15\nWIB',
    footerIcon: RIWAYAT_TRANSAKSI_ASSETS.office,
    footerLabel: 'Midtrans Iris Payout',
    actionType: 'receipt',
  },
  {
    id: '2',
    accentColor: '#064E3B',
    iconBg: '#E2EDF7',
    iconAsset: RIWAYAT_TRANSAKSI_ASSETS.wallet,
    iconTint: '#1D4E6E',
    title: 'Pembayaran DP Proyek l',
    amount: '+Rp 900.000',
    amountIsPositive: true,
    client: 'Koperasi Tani Polinela',
    project: 'Sistem Profil & Katalog Produk',
    statusLabel: 'Berhasil',
    statusType: 'success',
    boxTitle: 'Nilai Proyek Bruto:',
    boxAmount: 'Rp 900.000',
    refId: 'Ref ID: TRX-POLAR-20250218-\n7714',
    dateTime: '18 Feb 2025 • 14:20\nWIB',
    footerIcon: RIWAYAT_TRANSAKSI_ASSETS.ceklisGerigi,
    footerLabel: 'Dana Kliring Otomatis',
    actionType: 'receipt',
  },
  {
    id: '3',
    accentColor: '#064E3B',
    iconBg: '#DCFCE7',
    iconAsset: RIWAYAT_TRANSAKSI_ASSETS.editDoc,
    iconTint: '#15803D',
    title: 'Pencairan Milestone 2',
    amount: '+Rp 1.350.000',
    amountIsPositive: true,
    client: 'Bpk. Hendra Wijaya (Kope',
    project: 'High-Fidelity Prototype &\nAssets',
    statusLabel: 'Berhasil',
    statusType: 'success',
    boxTitle: 'Nilai Milestone Bruto:',
    boxAmount: 'Rp 1.350.000',
    refId: 'Ref ID: TRX-POLAR-20250212-\n6502',
    dateTime: '12 Feb 2025 • 09:30\nWIB',
    footerIcon: RIWAYAT_TRANSAKSI_ASSETS.checkbox,
    footerLabel: 'Kliring Bank Berhasil',
    actionType: 'receipt',
  },
  {
    id: '4',
    accentColor: '#38BDF8',
    iconBg: '#E0F2FE',
    iconAsset: RIWAYAT_TRANSAKSI_ASSETS.hourglass,
    iconTint: '#0284C7',
    title: 'Penahanan Escrow S',
    amount: 'Rp 1.500.000',
    amountIsPositive: false,
    client: 'PT Agro Digital Solusinc',
    project: 'Integrasi Sensor & API\nBackend',
    statusLabel: 'Menunggu Klien',
    statusType: 'pending',
    boxNote:
      'Otomatis masuk ke rekening Anda setelah klien\nmelakukan approval.',
    refId: 'Ref ID: ESC-POLAR-20250225-\n0091',
    dateTime: '25 Feb 2025 • 08:00\nWIB',
    footerIcon: RIWAYAT_TRANSAKSI_ASSETS.clock,
    footerLabel: 'Estimasi cair: 1-2 hari kerja',
    actionType: 'escrow',
  },
];

export default function RiwayatTransaksiMahasiswaScreen({ navigation }: Props) {
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getStudentTransactions()
      .then((res: any) => {
        if (!mounted) return;
        const rows = Array.isArray(res?.data) ? res.data : [];
        setTransactions(
          rows.map((t: any, idx: number): TransactionItem => {
            const st = String(t.status || 'PENDING').toUpperCase();
            const isSuccess = st === 'PAID' || st === 'SETTLED' || st === 'COMPLETED';
            const amountNum = Number(t.amount || 0);
            const formattedAmount = `Rp ${amountNum.toLocaleString('id-ID')}`;
            return {
              id: String(t.id_marketplace_payment || t.id || idx),
              accentColor: isSuccess ? '#064E3B' : '#B45309',
              iconBg: isSuccess ? '#DCFCE7' : '#FEF3C7',
              iconAsset: isSuccess
                ? RIWAYAT_TRANSAKSI_ASSETS.money
                : RIWAYAT_TRANSAKSI_ASSETS.hourglass,
              iconTint: isSuccess ? '#15803D' : '#B45309',
              title: String(t.service_title || 'Transaksi Proyek POLAR'),
              amount: `${isSuccess ? '+' : ''}${formattedAmount}`,
              amountIsPositive: isSuccess,
              client: String(t.order_code || 'POLAR Marketplace'),
              project: String(t.service_title || 'Proyek Mahasiswa'),
              statusLabel: isSuccess ? 'Berhasil' : st,
              statusType: isSuccess ? 'success' : 'pending',
              boxTitle: 'Nilai Transaksi:',
              boxAmount: formattedAmount,
              refId: `Ref ID: ${t.order_code || t.id_marketplace_payment || '-'}`,
              dateTime: t.paid_at || t.created_at
                ? new Date(String(t.paid_at || t.created_at)).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })
                : '-',
              footerIcon: RIWAYAT_TRANSAKSI_ASSETS.office,
              footerLabel: String(t.payment_method || 'Midtrans POLAR'),
              actionType: isSuccess ? 'receipt' : 'escrow',
            };
          }),
        );
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={RIWAYAT_TRANSAKSI_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View>
          <Text style={styles.topBarTitle}>Riwayat & Bukti Transaksi</Text>
          <Text style={styles.topBarSub}>Keuangan & Midtrans Payout</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.filterTopRow}>
          <TouchableOpacity
            style={styles.monthFilterPill}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert('Filter Periode', 'Menampilkan periode Februari 2025')
            }>
            <Image
              source={RIWAYAT_TRANSAKSI_ASSETS.calendar}
              style={styles.calendarAsset}
              resizeMode="contain"
            />
            <Text style={styles.monthFilterText}>Februari 2025 ⌄</Text>
          </TouchableOpacity>

          <View style={styles.countBadgePill}>
            <Text style={styles.countBadgeBold}>{transactions.length}</Text>
            <Text style={styles.countBadgeText}> Transaksi Terdata</Text>
          </View>
        </View>

        <View style={styles.statusChipRow}>
          <View style={styles.activeStatusChip}>
            <Text style={styles.activeStatusChipText}>Semua Status</Text>
            <View style={styles.chipCountCircle}>
              <Text style={styles.chipCountText}>{transactions.length}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Riwayat Mutasi Dana</Text>

        {transactions.length === 0 ? (
          <View style={styles.trxCard}>
            <Text style={styles.countBadgeText}>
              Belum ada riwayat transaksi pada akun ini.
            </Text>
          </View>
        ) : (
          transactions.map(item => (
          <View
            key={item.id}
            style={[
              styles.trxCard,
              { borderLeftWidth: 4, borderLeftColor: item.accentColor },
            ]}>
            <View style={styles.trxTopRow}>
              <View
                style={[styles.trxIconBox, { backgroundColor: item.iconBg }]}>
                <Image
                  source={item.iconAsset}
                  style={[styles.trxIconAsset, { tintColor: item.iconTint }]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.trxMetaCol}>
                <View style={styles.trxTitleAmountRow}>
                  <Text style={styles.trxTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text
                    style={
                      item.amountIsPositive
                        ? styles.trxAmountGreen
                        : styles.trxAmountDark
                    }>
                    {item.amount}
                  </Text>
                </View>

                <View style={styles.trxClientStatusRow}>
                  <Text style={styles.trxClientBlue} numberOfLines={1}>
                    {item.client}
                  </Text>
                  <View
                    style={
                      item.statusType === 'success'
                        ? styles.pillSuccess
                        : styles.pillPending
                    }>
                    <View
                      style={
                        item.statusType === 'success'
                          ? styles.dotSuccess
                          : styles.dotPending
                      }
                    />
                    <Text
                      style={
                        item.statusType === 'success'
                          ? styles.textSuccess
                          : styles.textPending
                      }>
                      {item.statusLabel}
                    </Text>
                  </View>
                </View>

                <Text style={styles.trxProjectName}>{item.project}</Text>
              </View>
            </View>

            <View style={styles.trxDetailBox}>
              {item.boxNote ? (
                <Text style={styles.trxBoxNote}>{item.boxNote}</Text>
              ) : (
                <View style={styles.trxBrutoRow}>
                  <Text style={styles.trxBrutoLabel}>{item.boxTitle}</Text>
                  <Text style={styles.trxBrutoValue}>{item.boxAmount}</Text>
                </View>
              )}

              <View style={styles.trxRefRow}>
                <Text style={styles.trxRefText}>{item.refId}</Text>
                <Text style={styles.trxDateText}>{item.dateTime}</Text>
              </View>
            </View>

            <View style={styles.trxFooterRow}>
              <View style={styles.trxFooterLeft}>
                <Image
                  source={item.footerIcon}
                  style={styles.trxFooterAsset}
                  resizeMode="contain"
                />
                <Text style={styles.trxFooterLabel}>{item.footerLabel}</Text>
              </View>

              {item.actionType === 'receipt' ? (
                <TouchableOpacity
                  style={styles.receiptButton}
                  activeOpacity={0.8}
                  onPress={() =>
                    navigation?.navigate('BuktiResiMahasiswa', {
                      amount: item.amount,
                      activityTitle:
                        item.id === '1'
                          ? 'Pencairan Honor Web Proyek IoT Monitoring...'
                          : `${item.title} - ${item.project.replace('\n', ' ')}`,
                      clearingTime: item.dateTime
                        .replace('\n', ' ')
                        .replace(' • ', ', '),
                      midtransRef: item.refId
                        .replace('Ref ID: ', '')
                        .replace('\n', ''),
                      senderName: item.client,
                      grossAmount:
                        item.boxAmount || item.amount.replace('+', ''),
                    })
                  }>
                  <Image
                    source={RIWAYAT_TRANSAKSI_ASSETS.document}
                    style={styles.receiptAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.receiptButtonText}>Lihat Bukti Resi</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() =>
                    navigation?.navigate('StatusEscrowMahasiswa', {
                      projectTitle: 'IoT Integrasi Sensor & API Backend',
                      clientName: 'PT Agro Digital Solusindo',
                      amount: item.amount,
                    })
                  }>
                  <Text style={styles.escrowLinkText}>
                    Cek Status Escrow →
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9FC',
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 12,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 21,
    height: 21,
    tintColor: '#0F172A',
  },
  topBarTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18.5,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  topBarSub: {
    fontFamily: 'Inter-Medium',
    fontSize: 12.5,
    fontWeight: '500',
    color: '#286184',
    marginTop: 2,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 34,
  },

  filterTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  monthFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9.5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },
  calendarAsset: {
    width: 16,
    height: 16,
    tintColor: '#286184',
  },
  monthFilterText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    fontWeight: '600',
    color: '#0F172A',
  },
  countBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9.5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  countBadgeBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  countBadgeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
  },

  statusChipRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  activeStatusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#06263D',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8.5,
    gap: 8,
  },
  activeStatusChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  chipCountCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#286184',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 17.5,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 14,
    letterSpacing: -0.2,
  },

  trxCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E6EDF3',
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  trxTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 13,
  },
  trxIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trxIconAsset: {
    width: 21,
    height: 21,
  },
  trxMetaCol: {
    flex: 1,
  },
  trxTitleAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 4,
  },
  trxTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  trxAmountGreen: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '700',
    color: '#15803D',
  },
  trxAmountDark: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  trxClientStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 4,
  },
  trxClientBlue: {
    fontFamily: 'Inter-Medium',
    fontSize: 13,
    fontWeight: '500',
    color: '#286184',
    flex: 1,
  },
  pillSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 11,
    gap: 5,
  },
  dotSuccess: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#15803D',
  },
  textSuccess: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '600',
    color: '#166534',
  },
  pillPending: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 11,
    gap: 5,
  },
  dotPending: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0284C7',
  },
  textPending: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0369A1',
  },
  trxProjectName: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    lineHeight: 17.5,
  },

  trxDetailBox: {
    backgroundColor: '#F3F7FB',
    borderRadius: 12,
    padding: 13,
    marginBottom: 13,
  },
  trxBrutoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },
  trxBrutoLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
  },
  trxBrutoValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  trxBoxNote: {
    fontFamily: 'Inter-Medium',
    fontSize: 13,
    fontWeight: '500',
    color: '#0F172A',
    lineHeight: 18.5,
    marginBottom: 9,
  },
  trxRefRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  trxRefText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 16,
  },
  trxDateText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 16,
    textAlign: 'left',
  },

  trxFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  trxFooterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flex: 1,
  },
  trxFooterAsset: {
    width: 15.5,
    height: 15.5,
    tintColor: '#286184',
  },
  trxFooterLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12.5,
    fontWeight: '500',
    color: '#475569',
  },
  receiptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3EFFA',
    paddingHorizontal: 12,
    paddingVertical: 7.5,
    borderRadius: 9,
    gap: 6,
  },
  receiptAsset: {
    width: 13.5,
    height: 13.5,
    tintColor: '#0A2942',
  },
  receiptButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0A2942',
  },
  escrowLinkText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#286184',
  },
});