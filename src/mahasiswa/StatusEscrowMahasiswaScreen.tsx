import React, { useEffect, useState } from 'react';
import { ordersApi } from '../services/orders.api';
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

export default function StatusEscrowMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [copiedToast, setCopiedToast] = useState(false);
  const [orderDetail, setOrderDetail] = useState<any>(null);
  const orderId = route?.params?.orderId;

  useEffect(() => {
    if (!orderId) return;
    let mounted = true;
    ordersApi
      .detail(orderId)
      .then(res => {
        if (mounted && res?.data) setOrderDetail(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [orderId]);

  const projectTitle =
    orderDetail?.title ||
    route?.params?.projectTitle ||
    'IoT Integrasi Sensor & API Backend';
  const clientName =
    orderDetail?.client_name ||
    route?.params?.clientName ||
    'PT Agro Digital Solusindo';
  const escrowAmount = orderDetail?.total_amount
    ? `Rp ${Number(orderDetail.total_amount).toLocaleString('id-ID')}`
    : route?.params?.amount || 'Rp 1.500.000';

  const handleCopyAccount = () => {
    Clipboard.setString('114-00-982144-88');
    setCopiedToast(true);
    setTimeout(() => {
      setCopiedToast(false);
    }, 2200);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.topHeaderSub}>POLAR POLINELA</Text>
          <Text style={styles.topHeaderTitle}>Status Escrow</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryBadgeRow}>
            <View style={styles.approvalPill}>
              <View style={styles.approvalDot} />
              <Text style={styles.approvalPillText}>APPROVAL SERAH TERIMA</Text>
            </View>

            <View style={styles.safeAccountRow}>
              <Image
                source={require('../assets/Mahasiswa/tamengceklis.png')}
                style={styles.safeShieldAsset}
                resizeMode="contain"
              />
              <Text style={styles.safeAccountText}>Rekening Aman BLU</Text>
            </View>
          </View>

          <Text style={styles.projectHeading}>
            Penahanan Escrow Proyek :{'\n'}
            {projectTitle}
          </Text>
          <Text style={styles.clientLabel}>{clientName}</Text>

          <View style={styles.verifiedPartnerPill}>
            <View style={styles.verifiedMiniCircle}>
              <Image
                source={require('../assets/Mahasiswa/shield-check.png')}
                style={styles.verifiedMiniCheck}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.verifiedPartnerText}>
              Mitra Industri Terverifikasi
            </Text>
          </View>

          <View style={styles.countdownBox}>
            <View style={styles.countdownClockCircle}>
              <Image
                source={require('../assets/Mahasiswa/clock.png')}
                style={styles.countdownClockAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.countdownMeta}>
              <Text style={styles.countdownCapTitle}>
                BATAS REVIEW & REVISI{'\n'}KLIEN (2 HARI)
              </Text>
              <Text style={styles.countdownSubText}>
                Batas respons: 48 Jam{'\n'}(2 Hari Kalender)
              </Text>
            </View>

            <Text style={styles.countdownTimer}>47j : 59m</Text>
          </View>
        </View>

        <View style={styles.progressSectionHeader}>
          <Text style={styles.progressSectionTitle}>
            Progres Serah Terima{'\n'}Dana
          </Text>
          <View style={styles.stepPill}>
            <Text style={styles.stepPillText}>Tahap 2 dari{'\n'}3</Text>
          </View>
        </View>

        <View style={styles.timelineCard}>
          <View style={styles.timelineRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.stepCircleDone}>
                <Image
                  source={require('../assets/Mahasiswa/shield-check.png')}
                  style={styles.stepDoneAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.timelineLineDone} />
            </View>

            <View style={styles.timelineContentCol}>
              <View style={styles.stepHeaderRow}>
                <Text style={styles.stepTitle}>Tahap 1: Pengerjaan</Text>
                <View style={styles.badgeDone}>
                  <Text style={styles.badgeDoneText}>Selesai</Text>
                </View>
              </View>

              <Text style={styles.stepDesc}>
                Mahasiswa telah menyelesaikan dan menyerahkan pekerjaan proyek
                (modul sensor, kode backend, dan dokumentasi).
              </Text>

              <View style={styles.repoChip}>
                <Image
                  source={require('../assets/Mahasiswa/link.png')}
                  style={styles.repoLinkAsset}
                  resizeMode="contain"
                />
                <Text style={styles.repoLinkText} numberOfLines={1}>
                  github.com/rayhan-p/iot-polinela-agro
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.timelineRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.stepCircleActiveOuter}>
                <View style={styles.stepCircleActiveInner}>
                  <Image
                    source={require('../assets/Mahasiswa/refresh.png')}
                    style={styles.stepActiveAsset}
                    resizeMode="contain"
                  />
                </View>
              </View>
              <View style={styles.timelineLinePending} />
            </View>

            <View style={styles.timelineContentCol}>
              <View style={styles.activeStepBox}>
                <View style={styles.stepHeaderRow}>
                  <Text style={styles.stepTitle}>
                    Tahap 2: Revisi &{'\n'}Evaluasi Klien
                  </Text>
                  <View style={styles.badgeActive}>
                    <Text style={styles.badgeActiveText}>Aktif (48 Jam)</Text>
                  </View>
                </View>

                <Text style={styles.stepDescDark}>
                  Tahap evaluasi & revisi klien. Dana ditahan sementara di
                  rekening escrow kampus. Klien memiliki batas waktu{' '}
                  <Text style={styles.boldInline}>2 hari (48 jam)</Text> untuk
                  meminta revisi lanjutan atau melakukan approve. Jika tidak ada
                  pengajuan revisi dalam batas 2 hari, sistem akan otomatis
                  menyelesaikan status proyek.
                </Text>

                <View style={styles.autoReleaseWarningRow}>
                  <Image
                    source={require('../assets/Mahasiswa/hourglassescrowmahasiswa.png')}
                    style={styles.warningHourglassAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.warningHourglassText}>
                    Batas waktu 2 hari sebelum auto-release berjalan
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.timelineRow, { marginBottom: 0 }]}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.stepCirclePending}>
                <Image
                  source={require('../assets/Mahasiswa/money.png')}
                  style={styles.stepPendingAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.timelineContentCol}>
              <View style={styles.stepHeaderRow}>
                <Text style={styles.stepTitle}>
                  Tahap 3: Selesai & Pencairan
                </Text>
                <Text style={styles.autoLabel}>Otomatis</Text>
              </View>

              <Text style={styles.stepDesc}>
                Status otomatis terselesaikan dan dana 100% (
                <Text style={styles.boldInline}>{escrowAmount}</Text>) otomatis
                langsung masuk ke rekening{' '}
                <Text style={styles.boldInline}>Bank Mandiri (•••• 8291)</Text>{' '}
                mahasiswa tanpa penundaan..
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.autoReleaseInfoCard}>
          <View style={styles.autoReleaseTopRow}>
            <View style={styles.shieldBlueSquare}>
              <Image
                source={require('../assets/Mahasiswa/tamengceklis.png')}
                style={styles.shieldWhiteAsset}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.autoReleaseTitle}>
              POLAR Auto-Release{'\n'}System
            </Text>

            <View style={styles.guaranteeInline}>
              <View style={styles.guaranteeDot} />
              <Text style={styles.guaranteeText}>Garansi Pasti{'\n'}Cair</Text>
            </View>
          </View>

          <Text style={styles.autoReleaseDesc}>
            Dana ditahan secara aman di escrow. Setelah revisi diserahkan, klien
            diberikan waktu{' '}
            <Text style={styles.boldInline}>2 hari kerja (48 jam)</Text> untuk
            persetujuan. Jika melewati batas 2 hari tanpa respons atau revisi
            tambahan, transaksi otomatis berstatus{' '}
            <Text style={styles.boldInline}>Selesai</Text> dan dana 100%
            langsung cair ke rekening mahasiswa.
          </Text>
        </View>

        <View style={styles.bankInfoCard}>
          <View style={styles.bankHeaderRow}>
            <Image
              source={require('../assets/Mahasiswa/office.png')}
              style={styles.bankOfficeAsset}
              resizeMode="contain"
            />
            <Text style={styles.bankHeaderTitle}>
              Informasi Rekening Penampung Resmi
            </Text>
          </View>

          <View style={styles.bankInnerBox}>
            <Text style={styles.bankSmallLabel}>Institusi Penjamin Dana</Text>
            <Text style={styles.bankName}>
              Bank Mandiri KC Universitas Lampung
            </Text>
            <Text style={styles.bankSubNote}>
              Rekening Penampung Kemitraan BLU Polinela
            </Text>

            <View style={styles.bankDivider} />

            <View style={styles.accountRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.bankSmallLabel}>
                  Nomor Rekening Escrow Polinela
                </Text>
                <Text style={styles.accountNumberText}>
                  114 - 00 - 982144 - 88
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.copyButton,
                  copiedToast && styles.copyButtonSuccess,
                ]}
                activeOpacity={0.75}
                onPress={handleCopyAccount}>
                <Image
                  source={
                    copiedToast
                      ? require('../assets/Mahasiswa/checkbox.png')
                      : require('../assets/Mahasiswa/copy.png')
                  }
                  style={[
                    styles.copyAsset,
                    copiedToast && { tintColor: '#064E3B' },
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.supervisionRow}>
            <Image
              source={require('../assets/Mahasiswa/tamengkaca.png')}
              style={styles.supervisionAsset}
              resizeMode="contain"
            />
            <Text style={styles.supervisionText}>
              Diawasi Satuan Pengawas Internal (SPI) Polinela & Bank Indonesia.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.chatPrimaryButton}
          activeOpacity={0.85}
          onPress={() =>
            navigation?.navigate('DetailChatMahasiswa', {
              title: clientName,
              subtitle: `Mitra Industri • ${projectTitle}`,
              avatarText: 'ADS',
              avatarBg: '#05263B',
              avatarTextColor: '#FFFFFF',
              isOnline: true,
              verifiedType: 'badge',
            })
          }>
          <Image
            source={require('../assets/Mahasiswa/chat.png')}
            style={styles.chatButtonAsset}
            resizeMode="contain"
          />
          <Text style={styles.chatPrimaryButtonText}>
            Hubungi Klien via Chat
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.mediationLinkBtn}
          activeOpacity={0.75}
          onPress={() =>
            Alert.alert(
              'Ajukan Mediasi Escrow',
              'Tim SPI & Admin POLAR akan meninjau kendala transaksi escrow Anda.',
            )
          }>
          <Image
            source={require('../assets/Mahasiswa/warning.png')}
            style={styles.warningRedAsset}
            resizeMode="contain"
          />
          <Text style={styles.mediationLinkText}>
            Ajukan Mediasi / Lapor Masalah Escrow
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {copiedToast && (
        <View style={styles.toastWrapper} pointerEvents="none">
          <View style={styles.toastBox}>
            <Image
              source={require('../assets/Mahasiswa/checkbox.png')}
              style={styles.toastIcon}
              resizeMode="contain"
            />
            <Text style={styles.toastText}>
              Nomor rekening berhasil disalin
            </Text>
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

  topHeader: {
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
  topHeaderSub: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#64748B',
    letterSpacing: 0.4,
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  summaryBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  approvalPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  },
  approvalDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D97706',
  },
  approvalPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    color: '#92400E',
  },
  safeAccountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  safeShieldAsset: {
    width: 13,
    height: 13,
    tintColor: '#0F766E',
  },
  safeAccountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0F766E',
  },
  projectHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
    lineHeight: 22.5,
    marginBottom: 4,
  },
  clientLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    marginBottom: 10,
  },
  verifiedPartnerPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 6,
    marginBottom: 14,
  },
  verifiedMiniCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.3,
    borderColor: '#286184',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedMiniCheck: {
    width: 8,
    height: 8,
    tintColor: '#286184',
  },
  verifiedPartnerText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#286184',
  },

  countdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: 12,
    gap: 10,
  },
  countdownClockCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownClockAsset: {
    width: 17,
    height: 17,
    tintColor: '#B45309',
  },
  countdownMeta: {
    flex: 1,
  },
  countdownCapTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#92400E',
    lineHeight: 13.5,
  },
  countdownSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#B45309',
    marginTop: 2,
    lineHeight: 13.5,
  },
  countdownTimer: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#92400E',
  },

  progressSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressSectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
    lineHeight: 21,
  },
  stepPill: {
    backgroundColor: '#E2EDF7',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  stepPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#1D4E6E',
    textAlign: 'center',
    lineHeight: 13.5,
  },

  timelineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  timelineLeftCol: {
    alignItems: 'center',
    width: 34,
  },
  stepCircleDone: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#6EE7B7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDoneAsset: {
    width: 13,
    height: 13,
    tintColor: '#064E3B',
  },
  timelineLineDone: {
    width: 2,
    flex: 1,
    backgroundColor: '#6EE7B7',
    marginTop: 4,
  },
  stepCircleActiveOuter: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActiveInner: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepActiveAsset: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  timelineLinePending: {
    width: 2,
    flex: 1,
    backgroundColor: '#E2E8F0',
    marginTop: 4,
  },
  stepCirclePending: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPendingAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },

  timelineContentCol: {
    flex: 1,
  },
  stepHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 5,
  },
  stepTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
    lineHeight: 18,
    flex: 1,
  },
  badgeDone: {
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 9,
    paddingVertical: 2.5,
    borderRadius: 10,
  },
  badgeDoneText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#064E3B',
  },
  badgeActive: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
  },
  badgeActiveText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#92400E',
  },
  autoLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },
  stepDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 17,
  },
  stepDescDark: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#334155',
    lineHeight: 17.5,
  },
  boldInline: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },

  repoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 8,
    gap: 6,
  },
  repoLinkAsset: {
    width: 12,
    height: 12,
    tintColor: '#286184',
  },
  repoLinkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#286184',
    flex: 1,
  },

  activeStepBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#DCEBF7',
  },
  autoReleaseWarningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  warningHourglassAsset: {
    width: 12,
    height: 12,
    tintColor: '#B45309',
  },
  warningHourglassText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#92400E',
    flex: 1,
  },

  autoReleaseInfoCard: {
    backgroundColor: '#EBF4FA',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#D0E4F5',
    marginBottom: 16,
  },
  autoReleaseTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  shieldBlueSquare: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldWhiteAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  autoReleaseTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0A2942',
    lineHeight: 18,
    flex: 1,
  },
  guaranteeInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  guaranteeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#15803D',
  },
  guaranteeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#15803D',
    lineHeight: 13.5,
  },
  autoReleaseDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#334155',
    lineHeight: 17.5,
  },

  bankInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 18,
  },
  bankHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  bankOfficeAsset: {
    width: 16,
    height: 16,
    tintColor: '#0A2942',
  },
  bankHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  bankInnerBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
  },
  bankSmallLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    marginBottom: 2,
  },
  bankName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  bankSubNote: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    marginTop: 2,
  },
  bankDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 10,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  accountNumberText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0A2942',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  copyButton: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyButtonSuccess: {
    backgroundColor: '#D1FAE5',
    borderColor: '#6EE7B7',
  },
  copyAsset: {
    width: 15,
    height: 15,
    tintColor: '#0A2942',
  },
  supervisionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  supervisionAsset: {
    width: 13,
    height: 13,
    tintColor: '#64748B',
    marginTop: 1,
  },
  supervisionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    lineHeight: 15,
    flex: 1,
  },

  chatPrimaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
    marginBottom: 14,
  },
  chatButtonAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  chatPrimaryButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },

  mediationLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  warningRedAsset: {
    width: 14,
    height: 14,
    tintColor: '#B91C1C',
  },
  mediationLinkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#B91C1C',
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