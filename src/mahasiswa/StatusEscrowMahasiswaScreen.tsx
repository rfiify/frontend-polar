import React, { useState } from 'react';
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
  Alert,
  Clipboard,
} from 'react-native';

export const STATUS_ESCROW_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  tamengCeklis: require('../assets/Mahasiswa/tamengceklis.png'),
  shieldCheck: require('../assets/Mahasiswa/shield-check.png'),
  clock: require('../assets/Mahasiswa/clock.png'),
  link: require('../assets/Mahasiswa/link.png'),
  refresh: require('../assets/Mahasiswa/refresh.png'),
  hourglassEscrow: require('../assets/Mahasiswa/hourglassescrowmahasiswa.png'),
  money: require('../assets/Mahasiswa/money.png'),
  office: require('../assets/Mahasiswa/office.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  copy: require('../assets/Mahasiswa/copy.png'),
  tamengKaca: require('../assets/Mahasiswa/tamengkaca.png'),
  chat: require('../assets/Mahasiswa/chat.png'),
  warning: require('../assets/Mahasiswa/warning.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

export default function StatusEscrowMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [copiedToast, setCopiedToast] = useState(false);

  const projectTitle =
    route?.params?.projectTitle || 'IoT Integrasi Sensor & API Backend';
  const clientName =
    route?.params?.clientName || 'PT Agro Digital Solusindo';
  const escrowAmount = route?.params?.amount || 'Rp 1.500.000';

  const handleCopyAccount = () => {
    Clipboard.setString('114-00-982144-88');
    setCopiedToast(true);
    setTimeout(() => {
      setCopiedToast(false);
    }, 2200);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F9FC" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={STATUS_ESCROW_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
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
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryBadgeRow}>
            <View style={styles.approvalPill}>
              <View style={styles.approvalDot} />
              <Text style={styles.approvalPillText}>APPROVAL SERAH TERIMA</Text>
            </View>

            <View style={styles.safeAccountRow}>
              <Image
                source={STATUS_ESCROW_ASSETS.tamengCeklis}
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
                source={STATUS_ESCROW_ASSETS.shieldCheck}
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
                source={STATUS_ESCROW_ASSETS.clock}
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

            <View style={styles.countdownTimerBadge}>
              <Text style={styles.countdownTimer}>47j : 59m</Text>
            </View>
          </View>
        </View>

        {/* Progress Section Header */}
        <View style={styles.progressSectionHeader}>
          <Text style={styles.progressSectionTitle}>
            Progres Serah Terima{'\n'}Dana
          </Text>
          <View style={styles.stepPill}>
            <Text style={styles.stepPillText}>Tahap 2 dari{'\n'}3</Text>
          </View>
        </View>

        {/* Timeline Card */}
        <View style={styles.timelineCard}>
          {/* Step 1 */}
          <View style={styles.timelineRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.stepCircleDone}>
                <Image
                  source={STATUS_ESCROW_ASSETS.shieldCheck}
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
                  source={STATUS_ESCROW_ASSETS.link}
                  style={styles.repoLinkAsset}
                  resizeMode="contain"
                />
                <Text style={styles.repoLinkText} numberOfLines={1}>
                  github.com/rayhan-p/iot-polinela-agro
                </Text>
              </View>
            </View>
          </View>

          {/* Step 2 */}
          <View style={styles.timelineRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.stepCircleActiveOuter}>
                <View style={styles.stepCircleActiveInner}>
                  <Image
                    source={STATUS_ESCROW_ASSETS.refresh}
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
                    source={STATUS_ESCROW_ASSETS.hourglassEscrow}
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

          {/* Step 3 */}
          <View style={[styles.timelineRow, { marginBottom: 0 }]}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.stepCirclePending}>
                <Image
                  source={STATUS_ESCROW_ASSETS.money}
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
                mahasiswa tanpa penundaan.
              </Text>
            </View>
          </View>
        </View>

        {/* Auto-Release System Card */}
        <View style={styles.autoReleaseInfoCard}>
          <View style={styles.autoReleaseTopRow}>
            <View style={styles.shieldBlueSquare}>
              <Image
                source={STATUS_ESCROW_ASSETS.tamengCeklis}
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

        {/* Bank Escrow Info Card */}
        <View style={styles.bankInfoCard}>
          <View style={styles.bankHeaderRow}>
            <Image
              source={STATUS_ESCROW_ASSETS.office}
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
                      ? STATUS_ESCROW_ASSETS.checkbox
                      : STATUS_ESCROW_ASSETS.copy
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
              source={STATUS_ESCROW_ASSETS.tamengKaca}
              style={styles.supervisionAsset}
              resizeMode="contain"
            />
            <Text style={styles.supervisionText}>
              Diawasi Satuan Pengawas Internal (SPI) Polinela & Bank Indonesia.
            </Text>
          </View>
        </View>

        {/* Chat CTA */}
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
            source={STATUS_ESCROW_ASSETS.chat}
            style={styles.chatButtonAsset}
            resizeMode="contain"
          />
          <Text style={styles.chatPrimaryButtonText}>
            Hubungi Klien via Chat
          </Text>
        </TouchableOpacity>

        {/* Mediation Link */}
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
            source={STATUS_ESCROW_ASSETS.warning}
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
              source={STATUS_ESCROW_ASSETS.checkbox}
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
    backgroundColor: '#F6F9FC',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F9FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EEF5',
    gap: 12,
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#0F172A',
  },
  topHeaderSub: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#64748B',
    letterSpacing: 0.6,
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.25,
    marginTop: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  summaryBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 14,
  },
  approvalPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF4DC',
    paddingHorizontal: 11,
    paddingVertical: 5.5,
    borderRadius: 14,
    gap: 6,
  },
  approvalDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#D97706',
  },
  approvalPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#A16207',
    letterSpacing: 0.3,
  },
  safeAccountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  safeShieldAsset: {
    width: 14,
    height: 14,
    tintColor: '#0F766E',
  },
  safeAccountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '600',
    color: '#0F766E',
  },
  projectHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 25,
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  clientLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#475569',
    marginBottom: 12,
  },
  verifiedPartnerPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F2FC',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 6,
    marginBottom: 16,
  },
  verifiedMiniCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedMiniCheck: {
    width: 14,
    height: 14,
    tintColor: '#1D4ED8',
  },
  verifiedPartnerText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1E40AF',
  },

  countdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FCE9B2',
    padding: 13,
    gap: 11,
  },
  countdownClockCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDE9B0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownClockAsset: {
    width: 20,
    height: 20,
    tintColor: '#92400E',
  },
  countdownMeta: {
    flex: 1,
  },
  countdownCapTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '800',
    color: '#78350F',
    lineHeight: 15.5,
  },
  countdownSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#92400E',
    marginTop: 3,
    lineHeight: 16,
  },
  countdownTimerBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F7E1A4',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  countdownTimer: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    fontWeight: '800',
    color: '#78350F',
  },

  progressSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  progressSectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 24,
    letterSpacing: -0.25,
  },
  stepPill: {
    backgroundColor: '#E3EFFA',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
  },
  stepPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4E6E',
    textAlign: 'center',
    lineHeight: 15.5,
  },

  timelineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginBottom: 18,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  timelineLeftCol: {
    alignItems: 'center',
    width: 38,
  },
  stepCircleDone: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDoneAsset: {
    width: 16,
    height: 16,
    tintColor: '#047857',
  },
  timelineLineDone: {
    width: 2,
    flex: 1,
    backgroundColor: '#DCE8F5',
    marginTop: 6,
  },
  stepCircleActiveOuter: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E3EFFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActiveInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1B5E8A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepActiveAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  timelineLinePending: {
    width: 2,
    flex: 1,
    backgroundColor: '#E2E8F0',
    marginTop: 6,
  },
  stepCirclePending: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EEF3F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPendingAsset: {
    width: 16,
    height: 16,
    tintColor: '#64748B',
  },

  timelineContentCol: {
    flex: 1,
  },
  stepHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 6,
  },
  stepTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 20.5,
    flex: 1,
  },
  badgeDone: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeDoneText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#047857',
  },
  badgeActive: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeActiveText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: '#A16207',
  },
  autoLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
  },
  stepDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#64748B',
    lineHeight: 19.5,
  },
  stepDescDark: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#334155',
    lineHeight: 20,
  },
  boldInline: {
    fontFamily: 'Inter-Bold',
    fontWeight: '700',
    color: '#0F172A',
  },

  repoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8.5,
    marginTop: 10,
    gap: 7,
  },
  repoLinkAsset: {
    width: 14,
    height: 14,
    tintColor: '#334155',
  },
  repoLinkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#334155',
    flex: 1,
  },

  activeStepBox: {
    backgroundColor: '#F3F7FB',
    borderRadius: 16,
    padding: 13,
  },
  autoReleaseWarningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  warningHourglassAsset: {
    width: 14,
    height: 14,
    tintColor: '#92400E',
  },
  warningHourglassText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#78350F',
    flex: 1,
  },

  autoReleaseInfoCard: {
    backgroundColor: '#EBF4FC',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#D6E7F7',
    marginBottom: 18,
  },
  autoReleaseTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 12,
  },
  shieldBlueSquare: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldWhiteAsset: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  autoReleaseTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    fontWeight: '800',
    color: '#06263D',
    lineHeight: 20.5,
    flex: 1,
  },
  guaranteeInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  guaranteeDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#16A34A',
  },
  guaranteeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#15803D',
    lineHeight: 15.5,
  },
  autoReleaseDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#334155',
    lineHeight: 20,
  },

  bankInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginBottom: 20,
  },
  bankHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 13,
  },
  bankOfficeAsset: {
    width: 18,
    height: 18,
    tintColor: '#0F172A',
  },
  bankHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  bankInnerBox: {
    backgroundColor: '#F3F7FB',
    borderRadius: 16,
    padding: 14,
    marginBottom: 13,
  },
  bankSmallLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginBottom: 3,
  },
  bankName: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  bankSubNote: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  bankDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  accountNumberText: {
    fontFamily: 'Inter-Bold',
    fontSize: 17.5,
    fontWeight: '800',
    color: '#06263D',
    letterSpacing: 0.4,
    marginTop: 2,
  },
  copyButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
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
    width: 17,
    height: 17,
    tintColor: '#1D4E6E',
  },
  supervisionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  supervisionAsset: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
    marginTop: 2,
  },
  supervisionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    lineHeight: 17.5,
    flex: 1,
  },

  chatPrimaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 15,
    paddingVertical: 15,
    gap: 9,
    marginBottom: 15,
  },
  chatButtonAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  chatPrimaryButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  mediationLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 6,
  },
  warningRedAsset: {
    width: 16,
    height: 16,
    tintColor: '#DC2626',
  },
  mediationLinkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    fontWeight: '600',
    color: '#DC2626',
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