import React from 'react';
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
    iconAsset: require('../assets/Mahasiswa/money.png'),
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
    footerIcon: require('../assets/Mahasiswa/office.png'),
    footerLabel: 'Midtrans Iris Payout',
    actionType: 'receipt',
  },
  {
    id: '2',
    accentColor: '#064E3B',
    iconBg: '#E2EDF7',
    iconAsset: require('../assets/Mahasiswa/wallet.png'),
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
    footerIcon: require('../assets/Mahasiswa/ceklisgerigi.png'),
    footerLabel: 'Dana Kliring Otomatis',
    actionType: 'receipt',
  },
  {
    id: '3',
    accentColor: '#064E3B',
    iconBg: '#DCFCE7',
    iconAsset: require('../assets/Mahasiswa/edit-doc.png'),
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
    footerIcon: require('../assets/Mahasiswa/checkbox.png'),
    footerLabel: 'Kliring Bank Berhasil',
    actionType: 'receipt',
  },
  {
    id: '4',
    accentColor: '#38BDF8',
    iconBg: '#E0F2FE',
    iconAsset: require('../assets/Mahasiswa/hourglass.png'),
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
    footerIcon: require('../assets/Mahasiswa/clock.png'),
    footerLabel: 'Estimasi cair: 1-2 hari kerja',
    actionType: 'escrow',
  },
];

export default function RiwayatTransaksiMahasiswaScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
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
              source={require('../assets/Mahasiswa/calendar.png')}
              style={styles.calendarAsset}
              resizeMode="contain"
            />
            <Text style={styles.monthFilterText}>Februari 2025 ⌄</Text>
          </TouchableOpacity>

          <View style={styles.countBadgePill}>
            <Text style={styles.countBadgeBold}>4</Text>
            <Text style={styles.countBadgeText}> Transaksi Terdata</Text>
          </View>
        </View>

        <View style={styles.statusChipRow}>
          <View style={styles.activeStatusChip}>
            <Text style={styles.activeStatusChipText}>Semua Status</Text>
            <View style={styles.chipCountCircle}>
              <Text style={styles.chipCountText}>4</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Riwayat Mutasi Dana</Text>

        {TRANSACTIONS.map(item => (
          <View
            key={item.id}
            style={[
              styles.trxCard,
              { borderLeftWidth: 3.5, borderLeftColor: item.accentColor },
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
                    source={require('../assets/Mahasiswa/document.png')}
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
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 14,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  topBarTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },
  topBarSub: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#286184',
    marginTop: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  filterTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  monthFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },
  calendarAsset: {
    width: 14,
    height: 14,
    tintColor: '#286184',
  },
  monthFilterText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F172A',
  },
  countBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  countBadgeBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0F172A',
  },
  countBadgeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
  },

  statusChipRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  activeStatusChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    gap: 8,
  },
  activeStatusChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#FFFFFF',
  },
  chipCountCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#286184',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#FFFFFF',
  },

  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
    marginBottom: 14,
  },

  trxCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
    overflow: 'hidden',
  },
  trxTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12,
  },
  trxIconBox: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trxIconAsset: {
    width: 19,
    height: 19,
  },
  trxMetaCol: {
    flex: 1,
  },
  trxTitleAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 3,
  },
  trxTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
    flex: 1,
  },
  trxAmountGreen: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#15803D',
  },
  trxAmountDark: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },
  trxClientStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 3,
  },
  trxClientBlue: {
    fontFamily: 'Inter-Medium',
    fontSize: 11.5,
    color: '#286184',
    flex: 1,
  },
  pillSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
    gap: 4,
  },
  dotSuccess: {
    width: 5.5,
    height: 5.5,
    borderRadius: 2.75,
    backgroundColor: '#15803D',
  },
  textSuccess: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#166534',
  },
  pillPending: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
    gap: 4,
  },
  dotPending: {
    width: 5.5,
    height: 5.5,
    borderRadius: 2.75,
    backgroundColor: '#0284C7',
  },
  textPending: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#0369A1',
  },
  trxProjectName: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    lineHeight: 15.5,
  },

  trxDetailBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  trxBrutoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  trxBrutoLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
  },
  trxBrutoValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
  },
  trxBoxNote: {
    fontFamily: 'Inter-Medium',
    fontSize: 11.5,
    color: '#0F172A',
    lineHeight: 16.5,
    marginBottom: 8,
  },
  trxRefRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  trxRefText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    lineHeight: 14,
  },
  trxDateText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    lineHeight: 14,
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
    gap: 6,
    flex: 1,
  },
  trxFooterAsset: {
    width: 14,
    height: 14,
    tintColor: '#286184',
  },
  trxFooterLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#475569',
  },
  receiptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2EDF7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 5,
  },
  receiptAsset: {
    width: 12,
    height: 12,
    tintColor: '#0A2942',
  },
  receiptButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0A2942',
  },
  escrowLinkText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#286184',
  },
});