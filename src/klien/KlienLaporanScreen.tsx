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
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';

const ASSETS: Record<string, ImageSourcePropType> = {
  shield: require('../assets/klien/laporan/iconShield.png'),
  scaleBalance: require('../assets/klien/laporan/iconScaleBalance.png'),
  plusCircle: require('../assets/klien/laporan/iconPlusCircle.png'),
  imageChip: require('../assets/klien/laporan/iconImage.png'),
  docChip: require('../assets/klien/laporan/iconDoc.png'),
  graduationPic: require('../assets/klien/laporan/iconGraduation.png'),
  editPencil: require('../assets/klien/laporan/iconEdit.png'),
  cancelCircleRed: require('../assets/klien/laporan/iconCancelRed.png'),
  verifiedCheckBlue: require('../assets/klien/laporan/iconVerifiedCheck.png'),
  refreshArrow: require('../assets/klien/laporan/iconRefresh.png'),
  handshake: require('../assets/klien/laporan/iconHandshake.png'),
  headsetDark: require('../assets/klien/laporan/iconHeadset.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0D2C42',
  blueAccent: '#1B689B',
  blueSoft: '#EEF6FC',
  blueBadgeBg: '#C7E7FC',
  blueBadgeText: '#175D8B',
  redSoftBg: '#FDEAEA',
  redText: '#D63638',
  redDot: '#E03131',
  greenDot: '#1E9E5E',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  textMuted: '#8696A2',
  border: '#E5ECF1',
  blueBorder: '#97C8EC',
};

const HISTORY_ITEMS = [
  {
    id: '#LAP-2024-055',
    date: '28 Sep 2024',
    title: 'Koreksi Format Penulisan Laporan',
    freelancer: 'Freelancer: Anisa Tri (D3 Akuntansi)',
    badge: 'Selesai Mufakat',
    desc: 'Kesepakatan tercapai setelah revisi sheet neraca saldo disesuaikan standar PSAK kampus. Dana escrow...',
    footerLeft: 'Pencairan Escrow: 100% Freelancer',
    footerIcon: ASSETS.verifiedCheckBlue,
  },
  {
    id: '#LAP-2024-012',
    date: '10 Agu 2024',
    title: 'Keterlambatan Penyerahan Source',
    freelancer: 'Freelancer: Fikri Ramadhan (D4 TRPL)',
    badge: 'Ditutup Solusi',
    desc: 'Freelancer berhalangan sakit opname. Mediasi menyepakati pengembalian dana sebagian dan serah...',
    footerLeft: 'Refund Escrow: 70% Klien / 30%\nParsial',
    footerIcon: ASSETS.refreshArrow,
  },
  {
    id: '#LAP-2024-004',
    date: '19 Mei 2024',
    title: 'Revisi Modul Integrasi Payment G',
    freelancer: 'Freelancer: Dimas Arya (D4 TRPL)',
    badge: 'Selesai Mufakat',
    desc: 'Tambahan waktu pengerjaan 3 hari disetujui tanpa penalti\nsetelah kendala sandbox API dari pihak ketiga...',
    footerLeft: 'Adendum SPK Perpanjangan Waktu',
    footerIcon: ASSETS.handshake,
  },
];

export default function KlienLaporanScreen({ navigation }: any) {
  const [historyFilter, setHistoryFilter] = useState<
    'Semua (4)' | 'Dalam Proses (1)' | 'Selesai Mufakat (3)'
  >('Semua (4)');

  const visibleHistory = HISTORY_ITEMS.filter(item => {
    if (historyFilter === 'Selesai Mufakat (3)') {
      return item.badge === 'Selesai Mufakat';
    }
    if (historyFilter === 'Dalam Proses (1)') {
      return item.badge === 'Ditutup Solusi';
    }
    return true;
  });

  const handleOpenCreateReport = () => {
    navigation?.navigate?.('KlienBuatLaporan', {
      initialCategory: 'deadline',
      initialChronology: '',
      initialAttachments: [],
    });
  };

  const handleOpenEditReport = () => {
    navigation?.navigate?.('KlienBuatLaporan', {
      initialCategory: 'deadline',
      initialChronology:
        'Pekerjaan belum diserahkan hingga batas deadline milestone 2 (Figma Prototype), dan freelancer belum memberikan konfirmasi perbaikan revisi selama 4 hari kerja.',
      initialAttachments: [
        {
          id: '1',
          name: 'chat_milestone2.png',
          meta: '1.8 MB • Siap dilampirkan',
        },
        {
          id: '2',
          name: 'spk_krakatau.pdf',
          meta: '2.4 MB • Siap dilampirkan',
        },
      ],
    });
  };

  const handleOpenStatusReport = () => {
    navigation?.navigate?.('KlienStatusLaporan');
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      <View style={s.headerWrapper}>
        <KlienHeader
          title="Laporan"
          navigation={navigation}
          titleStyle={s.headerTitleLarge}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.listScroll}>
        {/* Mediation Center Hero Card */}
        <View style={s.mediationHero}>
          <View style={s.mediationTop}>
            <View style={s.mediationTextCol}>
              <View style={s.rowCenter}>
                <Image
                  source={ASSETS.shield}
                  style={s.eyebrowShieldIcon}
                  resizeMode="contain"
                />
                <Text style={s.mediationEyebrow}>LAYANAN MEDIASI KAMPUS</Text>
              </View>
              <Text style={s.mediationTitle}>Pusat Laporan & Mediasi</Text>
              <Text style={s.mediationDesc}>
                Kelola kendala pengerjaan proyek & mediasi terproteksi langsung
                oleh Career Center Polinela.
              </Text>
            </View>
            <View style={s.mediationIconSquare}>
              <Image
                source={ASSETS.scaleBalance}
                style={s.scaleBalanceIcon}
                resizeMode="contain"
              />
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleOpenCreateReport}
            style={s.createReportBtn}>
            <Image
              source={ASSETS.plusCircle}
              style={s.plusCircleIcon}
              resizeMode="contain"
            />
            <Text style={s.createReportBtnText}>+ Buat Laporan Baru</Text>
          </TouchableOpacity>
        </View>

        {/* 3 Summary KPI Cards */}
        <View style={s.kpiRow}>
          <View style={s.kpiCard}>
            <Text style={s.kpiCaption}>Total</Text>
            <Text style={s.kpiNum}>4</Text>
            <View style={s.kpiSubRow}>
              <View style={s.kpiDotGrey} />
              <Text style={s.kpiSub}>Arsip</Text>
            </View>
          </View>

          <View style={[s.kpiCard, s.kpiCardActive]}>
            <Text style={s.kpiCaption}>Mediasi</Text>
            <Text style={[s.kpiNum, s.kpiNumBlue]}>1</Text>
            <View style={s.kpiSubRow}>
              <View style={s.kpiDotRed} />
              <Text style={[s.kpiSub, s.kpiSubDark]}>Aktif</Text>
            </View>
          </View>

          <View style={s.kpiCard}>
            <Text style={s.kpiCaption}>Selesai</Text>
            <Text style={s.kpiNum}>3</Text>
            <View style={s.kpiSubRow}>
              <View style={s.kpiDotGreen} />
              <Text style={s.kpiSub}>Mufakat</Text>
            </View>
          </View>
        </View>

        {/* Active Mediation Case */}
        <View style={s.activeSectionHeader}>
          <View style={s.rowCenter}>
            <View style={s.liveRedDot} />
            <Text style={s.sectionTitle}>Kasus Dalam Proses Mediasi</Text>
          </View>
          <View style={s.openCasePill}>
            <Text style={s.openCaseText}>1 Kasus Terbuka</Text>
          </View>
        </View>

        <View style={s.caseCard}>
          <View style={s.caseTopMeta}>
            <View style={s.caseIdPill}>
              <Text style={s.caseIdText}>#LAP-2024-089</Text>
            </View>
            <Text style={s.caseDateText}>14 Okt 2024</Text>
          </View>

          <Text style={s.caseTitle}>
            Desain UI/UX Mobile App Kopi Krakatau
          </Text>
          <Text style={s.caseFreelancer}>
            Freelancer: Bagus Pratama (D4 TRPL - Semester 7)
          </Text>

          <View style={s.stepperBox}>
            <View style={s.stepperTopRow}>
              <Text style={s.stepperLabel}>{'Status\nPenanganan:'}</Text>
              <View style={s.stageBadge}>
                <Text style={s.stageBadgeText}>
                  {'Tahap 2: Mediasi PIC\nKampus'}
                </Text>
              </View>
            </View>

            <View style={s.stepBarRow}>
              <View style={s.stepItem}>
                <View style={s.stepBarDone} />
                <Text style={s.stepCaptionDone}>1. Diterima</Text>
              </View>

              <View style={s.stepItem}>
                <View style={s.stepBarDone} />
                <Text style={s.stepCaptionActive}>2. Mediasi PIC</Text>
              </View>

              <View style={s.stepItem}>
                <View style={s.stepBarPending} />
                <Text style={s.stepCaptionPending}>3. Solusi Mufakat</Text>
              </View>
            </View>
          </View>

          <Text style={s.miniBlockLabel}>KENDALA YANG DILAPORKAN</Text>
          <View style={s.quoteBox}>
            <Text style={s.quoteText}>
              "Pekerjaan belum diserahkan hingga batas deadline milestone 2
              (Figma Prototype), dan freelancer belum memberikan konfirmasi
              perbaikan revisi selama 4 hari kerja."
            </Text>
          </View>

          <Text style={s.miniBlockLabel}>Bukti Masalah & Dokumen</Text>
          <View style={s.evidenceRow}>
            <View style={s.evidenceChip}>
              <Image
                source={ASSETS.imageChip}
                style={s.evidenceChipIcon}
                resizeMode="contain"
              />
              <Text style={s.evidenceChipText}>chat_milestone2.png</Text>
            </View>
            <View style={s.evidenceChip}>
              <Image
                source={ASSETS.docChip}
                style={s.evidenceChipIcon}
                resizeMode="contain"
              />
              <Text style={s.evidenceChipText}>spk_krakatau.pdf</Text>
            </View>
          </View>

          <View style={s.picBox}>
            <View style={s.picHeaderRow}>
              <View style={s.picTitleGroup}>
                <Image
                  source={ASSETS.graduationPic}
                  style={s.picGradIcon}
                  resizeMode="contain"
                />
                <Text style={s.picTitle}>
                  {'Tanggapan PIC Career\nCenter'}
                </Text>
              </View>
              <Text style={s.picTime}>{'Hari ini, 09:30\nWIB'}</Text>
            </View>
            <Text style={s.picBody}>
              "Tim Mediasi telah menghubungi Dosen Pembimbing mahasiswa
              bersangkutan. Mahasiswa sedang dalam pendampingan perbaikan file
              dan dijadwalkan sesi klarifikasi daring besok pukul 14:00 WIB."
            </Text>
            <Text style={s.picAuthor}>
              — Dr. Ir. Hendra S., M.T. (Koordinator Mediasi Kemitraan
              Polinela)
            </Text>
          </View>

          <View style={s.caseBtnRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleOpenEditReport}
              style={s.editCaseBtn}>
              <Image
                source={ASSETS.editPencil}
                style={s.editBtnIcon}
                resizeMode="contain"
              />
              <Text style={s.editCaseBtnText}>Edit Laporan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() =>
                Alert.alert(
                  'Batalkan Laporan',
                  'Apakah Anda yakin ingin membatalkan laporan ini?',
                )
              }
              style={s.cancelCaseBtn}>
              <Image
                source={ASSETS.cancelCircleRed}
                style={s.cancelBtnIcon}
                resizeMode="contain"
              />
              <Text style={s.cancelCaseBtnText}>Batalkan Laporan</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Riwayat Pengaduan */}
        <View style={s.historyHeaderRow}>
          <View>
            <Text style={s.sectionTitle}>Riwayat Pengaduan</Text>
            <Text style={s.historySub}>
              Arsip mediasi dan keputusan mufakat
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setHistoryFilter('Semua (4)')}>
            <Text style={s.linkSmall}>Semua Terselesaikan</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.filterChipsRow}>
          {(
            [
              'Semua (4)',
              'Dalam Proses (1)',
              'Selesai Mufakat (3)',
            ] as const
          ).map(chip => {
            const active = historyFilter === chip;
            return (
              <TouchableOpacity
                key={chip}
                activeOpacity={0.85}
                onPress={() => setHistoryFilter(chip)}
                style={[s.filterChip, active && s.filterChipActive]}>
                <Text
                  style={[
                    s.filterChipText,
                    active && s.filterChipTextActive,
                  ]}>
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {visibleHistory.map(item => (
          <View key={item.id} style={s.historyCard}>
            <View style={s.historyTopRow}>
              <Text style={s.historyMetaText}>
                {item.id} • {item.date}
              </Text>
              <View style={s.historyStatusPill}>
                <Text style={s.historyStatusPillText}>{item.badge}</Text>
              </View>
            </View>

            <Text numberOfLines={1} style={s.historyCardTitle}>
              {item.title}
            </Text>
            <Text style={s.historyCardFreelancer}>{item.freelancer}</Text>
            <Text style={s.historyCardDesc}>{item.desc}</Text>

            <View style={s.historyFooterBanner}>
              <View style={s.historyFooterLeftGroup}>
                <Image
                  source={item.footerIcon}
                  style={s.historyFooterIcon}
                  resizeMode="contain"
                />
                <Text style={s.historyFooterText}>{item.footerLeft}</Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleOpenStatusReport}>
                <Text style={s.beritaAcaraLink}>
                  {item.id === '#LAP-2024-012'
                    ? 'Berita\nAcara  >'
                    : 'Berita Acara >'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Emergency Hotline Card */}
        <View style={s.emergencyBanner}>
          <View style={s.emergencyTextCol}>
            <Text style={s.emergencyTitle}>Butuh Pendampingan Darurat?</Text>
            <Text style={s.emergencyDesc}>
              {'Hubungi Hotline Mediasi\nKemahasiswaan Polinela via WhatsApp\nresmi.'}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() =>
              Alert.alert(
                'Hotline Mediasi Polinela',
                'Menghubungkan ke WhatsApp resmi Kemahasiswaan Polinela.',
              )
            }
            style={s.emergencyBtn}>
            <Image
              source={ASSETS.headsetDark}
              style={s.emergencyBtnIcon}
              resizeMode="contain"
            />
            <Text style={s.emergencyBtnText}>Bantuan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <KlienBottomNav navigation={navigation} active="KlienLaporan" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  headerWrapper: {
    paddingTop: Platform.OS === 'android' ? 0 : 4,
    backgroundColor: COLORS.white,
  },
  headerTitleLarge: {
    fontSize: 21,
    fontWeight: '800',
  },
  listScroll: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 30,
    gap: 15,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  linkSmall: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },

  mediationHero: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    shadowColor: COLORS.navy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  mediationTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  mediationTextCol: {
    flex: 1,
  },
  eyebrowShieldIcon: {
    width: 14.5,
    height: 14.5,
    tintColor: COLORS.blueAccent,
  },
  mediationEyebrow: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.blueAccent,
    letterSpacing: 0.5,
  },
  mediationTitle: {
    marginTop: 5,
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
    letterSpacing: -0.2,
  },
  mediationDesc: {
    marginTop: 6,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20.5,
  },
  mediationIconSquare: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scaleBalanceIcon: {
    width: 23,
    height: 23,
    tintColor: COLORS.blueAccent,
  },
  createReportBtn: {
    marginTop: 16,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  plusCircleIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.white,
  },
  createReportBtnText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.white,
  },

  kpiRow: {
    flexDirection: 'row',
    gap: 10,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  kpiCardActive: {
    backgroundColor: '#F2F8FD',
    borderColor: COLORS.blueBorder,
    borderWidth: 1.5,
  },
  kpiCaption: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  kpiNum: {
    marginTop: 3,
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.navy,
  },
  kpiNumBlue: {
    color: COLORS.blueAccent,
  },
  kpiSubRow: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  kpiDotGrey: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.textMuted,
  },
  kpiDotRed: {
    width: 6.5,
    height: 6.5,
    borderRadius: 3.5,
    backgroundColor: COLORS.redDot,
  },
  kpiDotGreen: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.greenDot,
  },
  kpiSub: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  kpiSubDark: {
    color: COLORS.textPrimary,
    fontWeight: '600',
  },

  activeSectionHeader: {
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  liveRedDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.redDot,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
  },
  openCasePill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 4.5,
  },
  openCaseText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },

  caseCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    shadowColor: COLORS.navy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  caseTopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  caseIdPill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4.5,
  },
  caseIdText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.blueBadgeText,
  },
  caseDateText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  caseTitle: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 24,
  },
  caseFreelancer: {
    marginTop: 4,
    fontSize: 13.5,
    color: COLORS.blueAccent,
    fontWeight: '500',
  },

  stepperBox: {
    marginTop: 14,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 14,
    padding: 14,
  },
  stepperTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  stepperLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  stageBadge: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  stageBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
    textAlign: 'center',
    lineHeight: 17.5,
  },
  stepBarRow: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 8,
  },
  stepItem: {
    flex: 1,
  },
  stepBarDone: {
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.blueAccent,
  },
  stepBarPending: {
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D6E4F0',
  },
  stepCaptionDone: {
    marginTop: 7,
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  stepCaptionActive: {
    marginTop: 7,
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.navy,
  },
  stepCaptionPending: {
    marginTop: 7,
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textMuted,
  },

  miniBlockLabel: {
    marginTop: 14,
    marginBottom: 8,
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
  },
  quoteBox: {
    backgroundColor: '#F3F7FB',
    borderRadius: 12,
    padding: 13,
  },
  quoteText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20.5,
  },

  evidenceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  evidenceChip: {
    backgroundColor: COLORS.blueSoft,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  evidenceChipIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  evidenceChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.navyDeep,
  },

  picBox: {
    marginTop: 14,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 14,
    padding: 14,
  },
  picHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  picTitleGroup: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    flex: 1,
  },
  picGradIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navy,
    marginTop: 2,
  },
  picTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 19.5,
  },
  picTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'right',
    lineHeight: 16.5,
  },
  picBody: {
    marginTop: 9,
    fontSize: 13.5,
    color: COLORS.textPrimary,
    lineHeight: 20.5,
  },
  picAuthor: {
    marginTop: 9,
    fontSize: 12.5,
    fontStyle: 'italic',
    color: COLORS.textSecondary,
    lineHeight: 18.5,
  },

  caseBtnRow: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  editCaseBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EBF3FA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  editBtnIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.navy,
  },
  editCaseBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navy,
  },
  cancelCaseBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.redSoftBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  cancelBtnIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.redText,
  },
  cancelCaseBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.redText,
  },

  historyHeaderRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  historySub: {
    marginTop: 3,
    fontSize: 13.5,
    color: COLORS.textSecondary,
  },
  filterChipsRow: {
    gap: 8,
    paddingVertical: 2,
  },
  filterChip: {
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EBF3FA',
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: COLORS.navyDeep,
  },
  filterChipText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  filterChipTextActive: {
    color: COLORS.white,
  },

  historyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  historyTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  historyMetaText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  historyStatusPill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 4.5,
  },
  historyStatusPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  historyCardTitle: {
    marginTop: 9,
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  historyCardFreelancer: {
    marginTop: 3,
    fontSize: 13.5,
    color: COLORS.blueAccent,
    fontWeight: '500',
  },
  historyCardDesc: {
    marginTop: 9,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 19.5,
  },
  historyFooterBanner: {
    marginTop: 12,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  historyFooterLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  historyFooterIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.blueAccent,
  },
  historyFooterText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navyDeep,
    lineHeight: 17.5,
  },
  beritaAcaraLink: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueAccent,
    textAlign: 'right',
    lineHeight: 17.5,
  },

  emergencyBanner: {
    backgroundColor: COLORS.navyDeep,
    borderRadius: 18,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  emergencyTextCol: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  emergencyDesc: {
    marginTop: 5,
    fontSize: 13,
    color: '#A6BAC9',
    lineHeight: 18.5,
  },
  emergencyBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  emergencyBtnIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navyDeep,
  },
  emergencyBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navyDeep,
  },
});