import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Clipboard,
} from 'react-native';

export const BUKTI_RESI_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  shieldCheck: require('../assets/Mahasiswa/shield-check.png'),
  tamengCeklis: require('../assets/Mahasiswa/tamengceklis.png'),
  office: require('../assets/Mahasiswa/office.png'),
  flash: require('../assets/Mahasiswa/flash.png'),
  copy: require('../assets/Mahasiswa/copy.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  gradCap: require('../assets/Mahasiswa/grad-cap.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

export default function BuktiResiMahasiswaScreen({ navigation, route }: Props) {
  const [copiedKey, setCopiedKey] = useState<'midtrans' | 'bank' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const amount = route?.params?.amount || '+Rp 2.000.000';
  const cleanAmount = amount.replace(/^\+/, '').trim() || 'Rp 2.000.000';
  const activityTitle =
    route?.params?.activityTitle ||
    'Pencairan Honor Web Proyek IoT Monitoring...';
  const clearingTime =
    route?.params?.clearingTime || '24 Feb 2025, 10:15:42 WIB';
  const midtransRef =
    route?.params?.midtransRef || 'TRX-POLAR-20250224-8821';
  const bankRrn = route?.params?.bankRrn || 'MANDIRI-2025022409152281';
  const senderName = route?.params?.senderName || 'PT Agro Digital Solusindo';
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

  const handleOke = () => {
    navigation?.navigate('BerandaMahasiswa');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={BUKTI_RESI_ASSETS.backArrow}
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
        <View style={styles.heroSection}>
          <View style={styles.successHalo}>
            <View style={styles.successCircle}>
              <Image
                source={BUKTI_RESI_ASSETS.shieldCheck}
                style={styles.successCheckAsset}
                resizeMode="contain"
              />
            </View>
            <View style={styles.miniShieldBadge}>
              <Image
                source={BUKTI_RESI_ASSETS.tamengCeklis}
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
              source={BUKTI_RESI_ASSETS.office}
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

          <View style={styles.receiptTintHeader}>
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
                  source={BUKTI_RESI_ASSETS.flash}
                  style={styles.midtransBoltAsset}
                  resizeMode="contain"
                />
                <Text style={styles.midtransBadgeText}>
                  Midtrans Iris{'\n'}Payout
                </Text>
              </View>
            </View>

            <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
              Kegiatan / Proyek
            </Text>
            <Text style={styles.projectTitleText} numberOfLines={1}>
              {activityTitle}
            </Text>
          </View>

          <View style={styles.receiptBody}>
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
                      ? BUKTI_RESI_ASSETS.checkbox
                      : BUKTI_RESI_ASSETS.copy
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
                      ? BUKTI_RESI_ASSETS.checkbox
                      : BUKTI_RESI_ASSETS.copy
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
                  source={BUKTI_RESI_ASSETS.office}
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
                  source={BUKTI_RESI_ASSETS.gradCap}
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
                <Text style={styles.partyName}>Mahasiswa POLAR</Text>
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

              <Text style={styles.freeGreenText}>
                Rp 0{'\n'}(Gratis)
              </Text>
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
          style={styles.okeButton}
          activeOpacity={0.85}
          onPress={handleOke}>
          <Text style={styles.okeButtonText}>Oke</Text>
        </TouchableOpacity>
      </ScrollView>

      {toastMessage && (
        <View style={styles.toastWrapper} pointerEvents="none">
          <View style={styles.toastBox}>
            <Image
              source={BUKTI_RESI_ASSETS.checkbox}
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
    backgroundColor: '#F6F9FC',
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 13,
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
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  topBarSub: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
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
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#E1F6EC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  successCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#057A4B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCheckAsset: {
    width: 24,
    height: 24,
    tintColor: '#FFFFFF',
  },
  miniShieldBadge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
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
    backgroundColor: '#E6F4EE',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 7,
    marginBottom: 10,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#057A4B',
  },
  statusPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#057A4B',
  },
  heroAmount: {
    fontFamily: 'Inter-Bold',
    fontSize: 31,
    fontWeight: '800',
    color: '#06263D',
    marginBottom: 7,
  },
  nettoBankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  nettoBankAsset: {
    width: 14,
    height: 14,
    tintColor: '#286184',
  },
  nettoBankText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12.5,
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
    backgroundColor: '#059669',
  },
  receiptTintHeader: {
    backgroundColor: '#F3F7FB',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EEF5',
  },
  receiptBody: {
    padding: 16,
  },
  polarHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  polarSquare: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  polarLetter: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#FFFFFF',
  },
  polarBrandTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#06263D',
  },
  polarBrandSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 15,
    marginTop: 1,
  },
  midtransBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3EFFA',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 6,
  },
  midtransBoltAsset: {
    width: 14,
    height: 14,
    tintColor: '#1D4E6E',
  },
  midtransBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#1D4E6E',
    lineHeight: 14.5,
  },

  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 14,
  },

  fieldLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginBottom: 3,
  },
  projectTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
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
    fontSize: 12.5,
    color: '#64748B',
  },
  clearingValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },

  refBlockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 13,
  },
  refCodeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    letterSpacing: 0.3,
  },
  copyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FC',
    paddingHorizontal: 12,
    paddingVertical: 7.5,
    borderRadius: 9,
    gap: 6,
  },
  copyChipSuccess: {
    backgroundColor: '#D1FAE5',
  },
  copyChipAsset: {
    width: 13,
    height: 13,
    tintColor: '#1D4E6E',
  },
  copyChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#1D4E6E',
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
    backgroundColor: '#F6F9FC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  dashedLine: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
  },
  notchRight: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F6F9FC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  partyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 14,
  },
  partyIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EBF4FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  partyIconAsset: {
    width: 18,
    height: 18,
    tintColor: '#1D4E6E',
  },
  partyName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
  },
  partyBlueNote: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#1D4E6E',
    marginTop: 2,
  },
  beneficiaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  npmPill: {
    backgroundColor: '#E3EFFA',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
  },
  npmPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#1D4E6E',
  },
  partySubBank: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },

  sectionCaps: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#64748B',
    letterSpacing: 0.5,
    marginBottom: 11,
  },
  financialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  financialLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
    flex: 1,
    lineHeight: 17.5,
  },
  financialValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },
  subsidiBadge: {
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
  },
  subsidiBadgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#064E3B',
    lineHeight: 13,
    textAlign: 'center',
  },
  freeGreenText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#057A4B',
    textAlign: 'right',
    lineHeight: 17,
  },

  totalNetBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    marginTop: 4,
    gap: 8,
  },
  totalNetTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#06263D',
  },
  totalNetSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  totalNetAmount: {
    fontFamily: 'Inter-Bold',
    fontSize: 17,
    color: '#06263D',
  },

  legalFooterNote: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
  },

  okeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 14,
    paddingVertical: 14.5,
  },
  okeButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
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
    backgroundColor: '#06263D',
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
    fontSize: 13,
    color: '#FFFFFF',
  },
});