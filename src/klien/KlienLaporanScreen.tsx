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
  TextInput,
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
  briefcase: require('../assets/klien/laporan/iconBriefcase.png'),
  alertTriangle: require('../assets/klien/laporan/iconAlertTriangle.png'),
  uploadCloud: require('../assets/klien/laporan/iconUploadCloud.png'),
  closeX: require('../assets/klien/laporan/iconClose.png'),
  sendPlane: require('../assets/klien/laporan/iconSend.png'),
  clockSmall: require('../assets/klien/laporan/iconClock.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0D2C42',
  navyMid: '#123850',
  blue: '#1E6E9E',
  blueAccent: '#1B689B',
  blueSoft: '#EEF6FC',
  blueBadgeBg: '#C7E7FC',
  blueBadgeText: '#175D8B',
  redSoftBg: '#FDEAEA',
  redText: '#D63638',
  redDot: '#E03131',
  greenSoftBg: '#E6F6EC',
  greenText: '#1D8350',
  greenDot: '#1E9E5E',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  textMuted: '#8696A2',
  border: '#E5ECF1',
  blueBorder: '#97C8EC',
};

type ScreenMode = 'list' | 'create' | 'status';

type IssueCategory = {
  id: string;
  title: string;
  desc: string;
};

const ISSUE_CATEGORIES: IssueCategory[] = [
  {
    id: 'deadline',
    title: 'Keterlambatan Pengerjaan & Deadlock',
    desc: 'Mahasiswa tidak menyerahkan deliverable melewati deadline SPK tanpa kejelasan.',
  },
  {
    id: 'quality',
    title: 'Kualitas Tidak Sesuai Brief / SPK',
    desc: 'Revisi berulang tanpa perbaikan nyata atau melanggar kesepakatan spesifikasi teknis.',
  },
  {
    id: 'communication',
    title: 'Kendala Komunikasi / Tidak Responsif',
    desc: 'Freelancer tidak merespons saluran komunikasi resmi > 3 hari kerja berturut-turut.',
  },
  {
    id: 'refund',
    title: 'Permintaan Pembatalan & Pengembalian Dana',
    desc: 'Penghentian kontrak sepihak atau kegagalan penyelesaian total seluruh tonggak capaian.',
  },
  {
    id: 'other',
    title: 'Lainnya',
    desc: 'Masalah etika, orisinalitas/plagiarisme karya, atau kendala non-teknis lainnya.',
  },
];

const HISTORY_ITEMS = [
  {
    id: '#LAP-2024-055',
    date: '28 Sep 2024',
    title: 'Koreksi Format Penulisan Laporan',
    freelancer: 'Freelancer: Anisa Tri (D3 Akuntansi)',
    badge: 'Selesai Mufakat',
    badgeType: 'info' as const,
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
    badgeType: 'neutral' as const,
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
    badgeType: 'info' as const,
    desc: 'Tambahan waktu pengerjaan 3 hari disetujui tanpa penalti\nsetelah kendala sandbox API dari pihak ketiga...',
    footerLeft: 'Adendum SPK Perpanjangan Waktu',
    footerIcon: ASSETS.handshake,
  },
];

export default function KlienLaporanScreen({ navigation }: any) {
  const [mode, setMode] = useState<ScreenMode>('list');
  const [historyFilter, setHistoryFilter] = useState<
    'Semua (4)' | 'Dalam Proses (1)' | 'Selesai Mufakat (3)'
  >('Semua (4)');
  const [selectedCategory, setSelectedCategory] = useState<string>('deadline');
  const [chronology, setChronology] = useState(
    'Pekerjaan belum diserahkan hingga batas deadline milestone 2 (Figma Prototype), dan freelancer belum memberikan konfirmasi perbaikan revisi selama 4 hari kerja meskipun sudah dihubungi melalui chat Polinela maupun WhatsApp resmi.',
  );
  const [attachments, setAttachments] = useState([
    {
      id: '1',
      name: 'chat_screenshot_milestone2.png',
      meta: '1.8 MB • Siap dilampirkan',
    },
    {
      id: '2',
      name: 'spk_kesepakatan_krakatau.pdf',
      meta: '2.4 MB • Siap dilampirkan',
    },
  ]);

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(item => item.id !== id));
  };

  const handleAddDummyFile = () => {
    const nextNum = attachments.length + 1;
    setAttachments(prev => [
      ...prev,
      {
        id: String(Date.now()),
        name: `bukti_lampiran_${nextNum}.png`,
        meta: '1.4 MB • Siap dilampirkan',
      },
    ]);
  };

  const handleSubmitReport = () => {
    setMode('status');
  };

  const visibleHistory = HISTORY_ITEMS.filter(item => {
    if (historyFilter === 'Selesai Mufakat (3)') {
      return item.badge === 'Selesai Mufakat';
    }
    if (historyFilter === 'Dalam Proses (1)') {
      return item.badge === 'Ditutup Solusi';
    }
    return true;
  });

  if (mode === 'create') {
    return (
      <SafeAreaView style={s.safeArea}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.white}
          translucent={false}
        />

        <View style={s.plainTopBar}>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setMode('list')}
            style={s.plainActionBtn}>
            <Text style={s.backChevronText}>{'‹'}</Text>
          </TouchableOpacity>
          <Text style={s.plainTopBarTitle}>Laporan</Text>
          <View style={s.plainActionSpacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={s.createScroll}>
          <Text style={s.createMainTitle}>Buat Laporan & Mediasi</Text>
          <Text style={s.createMainSubtitle}>
            Layanan resolusi sengketa akademik terintegrasi Polinela untuk
            memastikan perlindungan hak klien dan mahasiswa.
          </Text>

          <View style={s.blockCard}>
            <View style={s.blockHeaderBetween}>
              <View style={s.rowCenter}>
                <Image
                  source={ASSETS.briefcase}
                  style={s.smallHeaderIcon}
                  resizeMode="contain"
                />
                <Text style={s.blockLabelWithIcon}>
                  Proyek Terkait Masalah *
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.navigate('KlienPesanan')}>
                <Text style={s.linkSmall}>Ganti Proyek</Text>
              </TouchableOpacity>
            </View>

            <View style={s.selectedProjectBox}>
              <View style={s.projectCodeRow}>
                <Text style={s.projectCode}>ID: #PLN-2026-8841</Text>
                <View style={s.milestoneMiniPill}>
                  <Text style={s.milestoneMiniText}>Milestone 2</Text>
                </View>
              </View>

              <Text style={s.selectedProjectTitle}>
                {'Desain UI/UX\nMobile App\nKopi Krakatau'}
              </Text>

              <View style={s.freelancerMiniRow}>
                <View style={s.freelancerAvatarMini}>
                  <Text style={s.freelancerAvatarMiniText}>BP</Text>
                </View>
                <Text style={s.freelancerMiniText}>
                  Freelancer: <Text style={s.boldDark}>Bagus Pratama</Text>{' '}
                  (D4 TRPL Smt 7)
                </Text>
              </View>
            </View>
          </View>

          <View style={s.blockCard}>
            <View style={s.rowCenter}>
              <Image
                source={ASSETS.alertTriangle}
                style={s.smallHeaderIcon}
                resizeMode="contain"
              />
              <Text style={s.blockLabelWithIcon}>
                Jenis Kendala / Pelanggaran *
              </Text>
            </View>
            <Text style={s.blockHint}>
              Pilih kategori utama yang paling sesuai dengan kejadian
            </Text>

            <View style={s.radioList}>
              {ISSUE_CATEGORIES.map(cat => {
                const active = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    activeOpacity={0.85}
                    onPress={() => setSelectedCategory(cat.id)}
                    style={[s.radioCard, active && s.radioCardActive]}>
                    <View
                      style={[s.radioOuter, active && s.radioOuterActive]}>
                      {active && <View style={s.radioInner} />}
                    </View>
                    <View style={s.radioTextCol}>
                      <Text style={s.radioTitle}>{cat.title}</Text>
                      <Text style={s.radioDesc}>{cat.desc}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={s.blockCard}>
            <View style={s.blockHeaderBetween}>
              <View style={s.rowCenter}>
                <Image
                  source={ASSETS.docChip}
                  style={s.smallHeaderIcon}
                  resizeMode="contain"
                />
                <Text style={s.blockLabelWithIcon}>
                  Deskripsi Kronologi Kendala *
                </Text>
              </View>
              <Text style={s.charCounter}>{chronology.length} / 1000</Text>
            </View>

            <TextInput
              multiline
              value={chronology}
              onChangeText={setChronology}
              maxLength={1000}
              style={s.chronologyBox}
              placeholder="Jelaskan kronologi kendala secara objektif..."
              placeholderTextColor={COLORS.textMuted}
              textAlignVertical="top"
            />

            <Text style={s.chronologyFootnote}>
              {
                'Sertakan detail tanggal dan konteks pekerjaan secara objektif.\nMinimum 50 karakter.'
              }
            </Text>
          </View>

          <View style={s.blockCard}>
            <View style={s.rowCenter}>
              <Image
                source={ASSETS.docChip}
                style={s.smallHeaderIcon}
                resizeMode="contain"
              />
              <Text style={s.blockLabelWithIcon}>
                Unggah Bukti Masalah & Dokumen Pendukung
              </Text>
            </View>
            <Text style={s.blockHint}>
              {
                'Tangkapan layar obrolan, draf mockup cacat, invoice, atau\nSPK (.PDF, .PNG, .JPG hingga 15MB)'
              }
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleAddDummyFile}
              style={s.dropzoneBox}>
              <View style={s.uploadIconCircle}>
                <Image
                  source={ASSETS.uploadCloud}
                  style={s.uploadCloudIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={s.dropzoneTitle}>
                Pilih Berkas atau Tarik ke Sini
              </Text>
              <Text style={s.dropzoneSub}>
                Maksimal 5 lampiran, format .pdf, .png, .jpg, .zip
              </Text>
              <View style={s.addFileOutlineBtn}>
                <Text style={s.addFileOutlineText}>
                  + Tambah Bukti Dokumen
                </Text>
              </View>
            </TouchableOpacity>

            <View style={s.fileStack}>
              {attachments.map(file => (
                <View key={file.id} style={s.attachmentRow}>
                  <View style={s.attachmentIconBox}>
                    <Image
                      source={
                        file.name.endsWith('.pdf')
                          ? ASSETS.docChip
                          : ASSETS.imageChip
                      }
                      style={s.attachmentIcon}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={s.attachmentInfo}>
                    <Text numberOfLines={1} style={s.attachmentName}>
                      {file.name}
                    </Text>
                    <Text style={s.attachmentMeta}>{file.meta}</Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => removeAttachment(file.id)}
                    style={s.removeFileBtn}>
                    <Image
                      source={ASSETS.closeX}
                      style={s.closeIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleSubmitReport}
            style={s.submitDarkBtn}>
            <Image
              source={ASSETS.sendPlane}
              style={s.sendIcon}
              resizeMode="contain"
            />
            <Text style={s.submitDarkBtnText}>Kirim Laporan Mediasi</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setMode('list')}
            style={s.cancelSoftBtn}>
            <Text style={s.cancelSoftBtnText}>Batal</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert('Bantuan CS', 'Menghubungkan ke CS Mediasi POLAR.')
            }
            style={s.helpCenterLink}>
            <Text style={s.helpCenterText}>
              Butuh klarifikasi atau penanganan mendesak?
            </Text>
            <View style={s.rowCenter}>
              <Image
                source={ASSETS.headsetDark}
                style={s.helpIcon}
                resizeMode="contain"
              />
              <Text style={s.helpCenterBlue}>Hubungi CS Kami</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (mode === 'status') {
    const chosenCategory =
      ISSUE_CATEGORIES.find(c => c.id === selectedCategory)?.title ||
      'Keterlambatan Pengerjaan & Deadlock';

    return (
      <SafeAreaView style={s.safeArea}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.white}
          translucent={false}
        />

        <View style={s.plainTopBar}>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setMode('list')}
            style={s.plainActionBtn}>
            <Image
              source={ASSETS.closeX}
              style={s.plainCloseIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={s.plainTopBarTitle}>Status Pengajuan Laporan</Text>
          <View style={s.plainActionSpacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={s.statusScroll}>
          <View style={s.statusHeroCard}>
            <View style={s.shieldCircle}>
              <Image
                source={ASSETS.shield}
                style={s.shieldHeroIcon}
                resizeMode="contain"
              />
            </View>

            <View style={s.waitingPill}>
              <Image
                source={ASSETS.clockSmall}
                style={s.waitingClockIcon}
                resizeMode="contain"
              />
              <Text style={s.waitingPillText}>
                Menunggu Tanggapan Admin CS
              </Text>
            </View>

            <Text style={s.statusHeroTitle}>Laporan Berhasil Diajukan!</Text>
            <Text style={s.statusHeroDesc}>
              Pengaduan mediasi untuk proyek{' '}
              <Text style={s.boldDark}>
                Desain UI/UX Mobile App Kopi Krakatau
              </Text>{' '}
              (Freelancer: Bagus Pratama) telah terdaftar di sistem. Tim Mediasi
              Kemahasiswaan Polinela sedang meninjau berkas kronologi kendala
              Anda.
            </Text>

            <View style={s.slaStrip}>
              <Text style={s.slaLabel}>Waktu Pengecekan:</Text>
              <Text style={s.slaValue}>Hari ini, 14:20 WIB</Text>
            </View>
          </View>

          <View style={s.summaryDetailCard}>
            <View style={s.rowCenter}>
              <Image
                source={ASSETS.docChip}
                style={s.smallHeaderIcon}
                resizeMode="contain"
              />
              <Text style={s.blockLabelWithIcon}>
                Ringkasan Informasi Laporan
              </Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Proyek Terkait:</Text>
              <Text style={s.summaryValRight}>
                {'Desain UI/UX Mobile App Kopi Krakatau\n(Milestone 2)'}
              </Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Freelancer:</Text>
              <Text style={s.summaryValRight}>
                Bagus Pratama (D4 TRPL Smt 7)
              </Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Jenis Kendala:</Text>
              <Text style={s.summaryValRight}>{chosenCategory}</Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Tingkat Urgensi:</Text>
              <Text style={s.summaryValRight}>Normal (2–3 hari kerja)</Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Solusi yang Diajukan:</Text>
              <Text style={s.summaryValRight}>
                {'Mediasi Bersama DPL untuk\nPerpanjangan Waktu'}
              </Text>
            </View>

            <View style={[s.summaryRowItem, s.noBorder]}>
              <Text style={s.summaryKey}>Lampiran:</Text>
              <View style={s.attachmentLinksCol}>
                {attachments.map(file => (
                  <View key={file.id} style={s.fileLinkRow}>
                    <Image
                      source={ASSETS.docChip}
                      style={s.linkFileIcon}
                      resizeMode="contain"
                    />
                    <Text style={s.fileLinkText}>{file.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => setMode('list')}
            style={s.submitDarkBtn}>
            <Text style={s.submitDarkBtnText}>Oke</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert('Bantuan CS', 'Menghubungkan ke CS Mediasi POLAR.')
            }
            style={s.helpCenterLink}>
            <Text style={s.helpCenterText}>
              Butuh klarifikasi atau penanganan mendesak?
            </Text>
            <View style={s.rowCenter}>
              <Image
                source={ASSETS.headsetDark}
                style={s.helpIcon}
                resizeMode="contain"
              />
              <Text style={s.helpCenterBlue}>Hubungi CS Kami</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      <View style={s.headerWrapper}>
        <KlienHeader title="Laporan" navigation={navigation} />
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
            onPress={() => setMode('create')}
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

          {/* Stepper Box */}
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

          {/* Reported Issue Quote */}
          <Text style={s.miniBlockLabel}>KENDALA YANG DILAPORKAN</Text>
          <View style={s.quoteBox}>
            <Text style={s.quoteText}>
              "Pekerjaan belum diserahkan hingga batas deadline milestone 2
              (Figma Prototype), dan freelancer belum memberikan konfirmasi
              perbaikan revisi selama 4 hari kerja."
            </Text>
          </View>

          {/* Evidence Chips */}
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

          {/* PIC Response Box */}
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

          {/* Card Buttons */}
          <View style={s.caseBtnRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setMode('create')}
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
                onPress={() => setMode('status')}>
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
    paddingTop: Platform.OS === 'android' ? 44 : 14,
    backgroundColor: COLORS.white,
  },
  plainTopBar: {
    paddingTop: Platform.OS === 'android' ? 44 : 14,
    paddingBottom: 12,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  plainActionBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plainActionSpacer: {
    width: 36,
    height: 36,
  },
  backChevronText: {
    fontSize: 28,
    lineHeight: 30,
    fontWeight: '400',
    color: COLORS.textPrimary,
    marginTop: -2,
  },
  plainCloseIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textPrimary,
  },
  plainTopBarTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginLeft: 6,
  },
  listScroll: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 30,
    gap: 15,
  },
  createScroll: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 34,
    gap: 15,
  },
  statusScroll: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 34,
    gap: 15,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  boldDark: {
    fontWeight: '800',
    color: COLORS.textPrimary,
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

  createMainTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navy,
  },
  createMainSubtitle: {
    marginTop: 5,
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20.5,
  },
  blockCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  blockHeaderBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  smallHeaderIcon: {
    width: 15.5,
    height: 15.5,
    tintColor: COLORS.navy,
  },
  blockLabelWithIcon: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  blockHint: {
    marginTop: 5,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18.5,
  },
  selectedProjectBox: {
    marginTop: 12,
    backgroundColor: COLORS.blueSoft,
    borderRadius: 13,
    padding: 14,
  },
  projectCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  projectCode: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  milestoneMiniPill: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
  },
  milestoneMiniText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  selectedProjectTitle: {
    marginTop: 6,
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 23,
  },
  freelancerMiniRow: {
    marginTop: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  freelancerAvatarMini: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  freelancerAvatarMiniText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.white,
  },
  freelancerMiniText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },

  radioList: {
    marginTop: 12,
    gap: 10,
  },
  radioCard: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  radioCardActive: {
    borderColor: COLORS.blueBorder,
    backgroundColor: COLORS.blueSoft,
  },
  radioOuter: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.8,
    borderColor: COLORS.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  radioOuterActive: {
    borderColor: COLORS.blueAccent,
  },
  radioInner: {
    width: 9.5,
    height: 9.5,
    borderRadius: 5,
    backgroundColor: COLORS.blueAccent,
  },
  radioTextCol: {
    flex: 1,
  },
  radioTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  radioDesc: {
    marginTop: 3,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18.5,
  },

  charCounter: {
    fontSize: 12.5,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  chronologyBox: {
    marginTop: 10,
    minHeight: 128,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#FAFBFD',
    padding: 13,
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 20.5,
  },
  chronologyFootnote: {
    marginTop: 8,
    fontSize: 12.5,
    color: COLORS.textMuted,
    lineHeight: 17.5,
  },

  dropzoneBox: {
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: '#B8D4EA',
    backgroundColor: '#F8FBFE',
    padding: 17,
    alignItems: 'center',
  },
  uploadIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadCloudIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.blueAccent,
  },
  dropzoneTitle: {
    marginTop: 9,
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navy,
  },
  dropzoneSub: {
    marginTop: 3,
    fontSize: 12.5,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  addFileOutlineBtn: {
    marginTop: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  addFileOutlineText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },

  fileStack: {
    marginTop: 12,
    gap: 9,
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 11,
    gap: 10,
  },
  attachmentIconBox: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.blueAccent,
  },
  attachmentInfo: {
    flex: 1,
  },
  attachmentName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  attachmentMeta: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textMuted,
  },
  removeFileBtn: {
    padding: 5,
  },
  closeIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.textSecondary,
  },

  submitDarkBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  sendIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.white,
  },
  submitDarkBtnText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  cancelSoftBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EBF2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelSoftBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  helpCenterLink: {
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  helpCenterText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  helpIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  helpCenterBlue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },

  statusHeroCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 19,
    alignItems: 'center',
  },
  shieldCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldHeroIcon: {
    width: 29,
    height: 29,
    tintColor: COLORS.blueAccent,
  },
  waitingPill: {
    marginTop: 12,
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  waitingClockIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.blueBadgeText,
  },
  waitingPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  statusHeroTitle: {
    marginTop: 11,
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
  },
  statusHeroDesc: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20.5,
  },
  slaStrip: {
    marginTop: 14,
    width: '100%',
    backgroundColor: COLORS.blueSoft,
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slaLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  slaValue: {
    fontSize: 13,
    color: COLORS.navy,
    fontWeight: '800',
  },

  summaryDetailCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 12,
  },
  summaryRowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    paddingBottom: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F8',
  },
  noBorder: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  summaryKey: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  summaryValRight: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'right',
    lineHeight: 19.5,
  },
  attachmentLinksCol: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 5,
  },
  fileLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  linkFileIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.blueAccent,
  },
  fileLinkText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.blueAccent,
  },
});