import React, { useEffect, useState, useRef } from 'react';
import { paymentsApi } from '../services/payments.api';
import { profileApi } from '../services/profile.api';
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
  Clipboard,
} from 'react-native';

type Props = {
  navigation?: any;
  route?: any;
};

export default function BuktiResiMahasiswaScreen({ navigation, route }: Props) {
  const [copiedKey, setCopiedKey] = useState<'midtrans' | 'bank' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [paymentDetail, setPaymentDetail] = useState<any>(null);
  const [studentName, setStudentName] = useState<string>('Mahasiswa POLAR');
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const paymentId = route?.params?.paymentId;

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (mounted && res?.data?.name) setStudentName(String(res.data.name));
      })
      .catch(() => null);
    if (!paymentId) {
      return () => {
        mounted = false;
      };
    }
    paymentsApi
      .detail(paymentId)
      .then(res => {
        if (mounted && res?.data) setPaymentDetail(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [paymentId]);

  const amount = paymentDetail?.amount
    ? `+Rp ${Number(paymentDetail.amount).toLocaleString('id-ID')}`
    : route?.params?.amount || '+Rp 2.000.000';
  const cleanAmount = amount.replace('+', '');
  const activityTitle =
    paymentDetail?.order_title ||
    route?.params?.activityTitle ||
    'Pencairan Honor Web Proyek IoT Monitoring...';
  const clearingTime =
    (paymentDetail?.paid_at ? String(paymentDetail.paid_at).slice(0, 19).replace('T', ' ') : null) ||
    route?.params?.clearingTime ||
    '24 Feb 2025, 10:15:42 WIB';
  const midtransRef =
    paymentDetail?.midtrans_order_id ||
    route?.params?.midtransRef ||
    'TRX-POLAR-20250224-8821';
  const bankRrn =
    route?.params?.bankRrn || 'MANDIRI-2025022409152281';
  const senderName =
    route?.params?.senderName || 'PT Agro Digital Solusindo';
  const grossAmount = route?.params?.grossAmount || 'Rp 2.050.000';

  const handleCopy = (
    key: 'midtrans' | 'bank',
    value: string,
    label: string,
  ) => {
    Clipboard.setString(value);
    setCopiedKey(key);
    setToastMessage(`${label} berhasil disalin`);

    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }

    copyTimerRef.current = setTimeout(() => {
      setCopiedKey(null);
      setToastMessage(null);
    }, 2400);
  };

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
        <View style={styles.heroSection}>
          <View style={styles.successHalo}>
            <View style={styles.successCircle}>
              <Image
                source={require('../assets/Mahasiswa/shield-check.png')}
                style={styles.successCheckAsset}
                resizeMode="contain"
              />
            </View>
            <View style={styles.miniShieldBadge}>
              <Image
                source={require('../assets/Mahasiswa/tamengceklis.png')}
                style={styles.miniShieldAsset}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.statusPill}>
            <View style={styles.statusDot} />
            <Text style={styles.statusPillText}>
              Transaksi Berhasil • Dana Masuk
            </Text>
          </View>

          <Text style={styles.heroAmount}>{amount}</Text>

          <View style={styles.nettoBankRow}>
            <Image
              source={require('../assets/Mahasiswa/office.png')}
              style={styles.nettoBankAsset}
              resizeMode="contain"
            />
            <Text style={styles.nettoBankText}>
              Netto Masuk ke Rekening Bank Mandiri (••• 8291)
            </Text>
          </View>
        </View>

        <View style={styles.receiptCard}>
          <View style={styles.receiptTopAccent} />

          <View style={styles.receiptBody}>
            <View style={styles.polarHeaderRow}>
              <View style={styles.polarSquare}>
                <Text style={styles.polarLetter}>P</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.polarBrandTitle}>POLAR Polinela</Text>
                <Text style={styles.polarBrandSub}>
                  Politeknik Negeri{'\n'}Lampung
                </Text>
              </View>

              <View style={styles.midtransBadge}>
                <Image
                  source={require('../assets/Mahasiswa/flash.png')}
                  style={styles.midtransBoltAsset}
                  resizeMode="contain"
                />
                <Text style={styles.midtransBadgeText}>
                  Midtrans Iris{'\n'}Payout
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.fieldLabel}>Kegiatan / Proyek</Text>
            <Text style={styles.projectTitleText}>{activityTitle}</Text>

            <View style={styles.divider} />

            <View style={styles.inlineRow}>
              <Text style={styles.fieldLabelInline}>Waktu Kliring</Text>
              <Text style={styles.clearingValue}>{clearingTime}</Text>
            </View>

            <View style={styles.refBlockRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>No. Referensi Midtrans</Text>
                <Text style={styles.refCodeText}>{midtransRef}</Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.copyChip,
                  copiedKey === 'midtrans' && styles.copyChipSuccess,
                ]}
                activeOpacity={0.75}
                onPress={() =>
                  handleCopy('midtrans', midtransRef, 'No. Referensi Midtrans')
                }>
                <Image
                  source={
                    copiedKey === 'midtrans'
                      ? require('../assets/Mahasiswa/checkbox.png')
                      : require('../assets/Mahasiswa/copy.png')
                  }
                  style={[
                    styles.copyChipAsset,
                    copiedKey === 'midtrans' && { tintColor: '#064E3B' },
                  ]}
                  resizeMode="contain"
                />
                <Text
                  style={[
                    styles.copyChipText,
                    copiedKey === 'midtrans' && { color: '#064E3B' },
                  ]}>
                  {copiedKey === 'midtrans' ? 'Tersalin' : 'Salin'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.refBlockRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>No. Referensi Bank (RRN)</Text>
                <Text style={styles.refCodeText}>{bankRrn}</Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.copyChip,
                  copiedKey === 'bank' && styles.copyChipSuccess,
                ]}
                activeOpacity={0.75}
                onPress={() =>
                  handleCopy('bank', bankRrn, 'No. Referensi Bank')
                }>
                <Image
                  source={
                    copiedKey === 'bank'
                      ? require('../assets/Mahasiswa/checkbox.png')
                      : require('../assets/Mahasiswa/copy.png')
                  }
                  style={[
                    styles.copyChipAsset,
                    copiedKey === 'bank' && { tintColor: '#064E3B' },
                  ]}
                  resizeMode="contain"
                />
                <Text
                  style={[
                    styles.copyChipText,
                    copiedKey === 'bank' && { color: '#064E3B' },
                  ]}>
                  {copiedKey === 'bank' ? 'Tersalin' : 'Salin'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.ticketNotchRow}>
              <View style={styles.notchLeft} />
              <View style={styles.dashedLine} />
              <View style={styles.notchRight} />
            </View>

            <View style={styles.partyRow}>
              <View style={styles.partyIconBox}>
                <Image
                  source={require('../assets/Mahasiswa/office.png')}
                  style={styles.partyIconAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>Pengirim Dana</Text>
                <Text style={styles.partyName}>{senderName}</Text>
                <Text style={styles.partyBlueNote}>
                  via Rekening Escrow Kerjasama Polinela
                </Text>
              </View>
            </View>

            <View style={styles.partyRow}>
              <View style={styles.partyIconBox}>
                <Image
                  source={require('../assets/Mahasiswa/grad-cap.png')}
                  style={styles.partyIconAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.beneficiaryTopRow}>
                  <Text style={styles.fieldLabel}>Penerima Manfaat</Text>
                  <View style={styles.npmPill}>
                    <Text style={styles.npmPillText}>NPM 21753024</Text>
                  </View>
                </View>
                <Text style={styles.partyName}>{studentName}</Text>
                <Text style={styles.partySubBank}>
                  Bank Mandiri • •••• •••• 8291
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionCaps}>RINCIAN FINANSIAL</Text>

            <View style={styles.financialRow}>
              <Text style={styles.financialLabel}>
                Nilai Honor Bruto Proyek
              </Text>
              <Text style={styles.financialValue}>{grossAmount}</Text>
            </View>

            <View style={styles.financialRow}>
              <Text style={styles.financialLabel}>
                Biaya Layanan{'\n'}Midtrans
              </Text>

              <View style={styles.subsidiBadge}>
                <Text style={styles.subsidiBadgeText}>
                  SUBSIDI{'\n'}KAMPUS
                </Text>
              </View>

              <Text style={styles.freeGreenText}>Rp 0{'\n'}(Gratis)</Text>
            </View>

            <View style={styles.totalNetBox}>
              <View style={{ flex: 1 }}>
                <Text style={styles.totalNetTitle}>
                  Total Bersih Ditransfer
                </Text>
                <Text style={styles.totalNetSub}>
                  Langsung dikreditkan (Instant)
                </Text>
              </View>
              <Text style={styles.totalNetAmount}>{cleanAmount}</Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.legalFooterNote}>
              Dokumen ini merupakan bukti sah pencairan.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.downloadButton}
          activeOpacity={0.85}
          onPress={() =>
            Alert.alert(
              'Unduh Resi PDF',
              `Resi resmi ${midtransRef}.pdf berhasil disimpan ke perangkat Anda.`,
            )
          }>
          <Image
            source={require('../assets/Mahasiswa/download.png')}
            style={styles.downloadAsset}
            resizeMode="contain"
          />
          <Text style={styles.downloadButtonText}>Unduh Resi PDF Resmi</Text>
        </TouchableOpacity>
      </ScrollView>

      {toastMessage && (
        <View style={styles.toastWrapper} pointerEvents="none">
          <View style={styles.toastBox}>
            <Image
              source={require('../assets/Mahasiswa/checkbox.png')}
              style={styles.toastIcon}
              resizeMode="contain"
            />
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        </View>
      )}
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
    paddingBottom: 36,
  },

  heroSection: {
    alignItems: 'center',
    marginBottom: 18,
    paddingTop: 6,
  },
  successHalo: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#E6F7EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  successCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#057A4B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCheckAsset: {
    width: 22,
    height: 22,
    tintColor: '#FFFFFF',
  },
  miniShieldBadge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  miniShieldAsset: {
    width: 13,
    height: 13,
    tintColor: '#0A2942',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7EF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 6,
    marginBottom: 10,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#057A4B',
  },
  statusPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#057A4B',
  },
  heroAmount: {
    fontFamily: 'Inter-Bold',
    fontSize: 27,
    color: '#0A2942',
    marginBottom: 6,
  },
  nettoBankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  nettoBankAsset: {
    width: 13,
    height: 13,
    tintColor: '#286184',
  },
  nettoBankText: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#475569',
  },

  receiptCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 18,
  },
  receiptTopAccent: {
    height: 5,
    backgroundColor: '#064E3B',
  },
  receiptBody: {
    padding: 16,
  },
  polarHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  polarSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  polarLetter: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  polarBrandTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0A2942',
  },
  polarBrandSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    lineHeight: 14,
  },
  midtransBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 6,
  },
  midtransBoltAsset: {
    width: 13,
    height: 13,
    tintColor: '#286184',
  },
  midtransBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#1D4E6E',
    lineHeight: 13,
  },

  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 14,
  },

  fieldLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginBottom: 3,
  },
  projectTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },

  inlineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  fieldLabelInline: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  clearingValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0F172A',
  },

  refBlockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  refCodeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0F172A',
    letterSpacing: 0.3,
  },
  copyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 5,
  },
  copyChipSuccess: {
    backgroundColor: '#D1FAE5',
    borderColor: '#6EE7B7',
  },
  copyChipAsset: {
    width: 12,
    height: 12,
    tintColor: '#286184',
  },
  copyChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#286184',
  },

  ticketNotchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: -24,
    marginVertical: 10,
  },
  notchLeft: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  dashedLine: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  notchRight: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  partyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 14,
  },
  partyIconBox: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  partyIconAsset: {
    width: 16,
    height: 16,
    tintColor: '#286184',
  },
  partyName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  partyBlueNote: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#286184',
    marginTop: 2,
  },
  beneficiaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  npmPill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  npmPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#286184',
  },
  partySubBank: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    marginTop: 2,
  },

  sectionCaps: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    color: '#0F172A',
    letterSpacing: 0.4,
    marginBottom: 10,
  },
  financialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 8,
  },
  financialLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    flex: 1,
    lineHeight: 16,
  },
  financialValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
  },
  subsidiBadge: {
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
  },
  subsidiBadgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9,
    color: '#064E3B',
    lineHeight: 11.5,
  },
  freeGreenText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#057A4B',
    textAlign: 'right',
    lineHeight: 15,
  },

  totalNetBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    padding: 12,
    marginTop: 4,
    gap: 8,
  },
  totalNetTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0A2942',
  },
  totalNetSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  totalNetAmount: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0A2942',
  },

  legalFooterNote: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#94A3B8',
    textAlign: 'center',
  },

  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
  },
  downloadAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  downloadButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },

  toastWrapper: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  toastBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A2942',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
    gap: 8,
    elevation: 5,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  toastIcon: {
    width: 15,
    height: 15,
    tintColor: '#6EE7B7',
  },
  toastText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#FFFFFF',
  },
});