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
import Clipboard from '@react-native-clipboard/clipboard';
import { profileApi } from '../services/profile.api';

type Props = {
  navigation?: any;
  route?: any;
};

type MediaSlide = {
  id: string;
  image: ImageSourcePropType;
  badgeText?: string;
  caption: string;
  isVideo?: boolean;
  duration?: string;
};

const MEDIA_SLIDES: MediaSlide[] = [
  {
    id: '1',
    image: require('../assets/Mahasiswa/portfolio-smart-farming.png'),
    badgeText: 'Foto Utama',
    caption: 'Teaching Factory Agribisnis: Rak Sensor & Node ESP32',
  },
  {
    id: '2',
    image: require('../assets/Mahasiswa/portfolio-uiux-tani.png'),
    badgeText: 'Dashboard UI',
    caption: 'Antarmuka Monitoring Suhu, Kelembapan & Nutrisi Realtime',
  },
  {
    id: '3',
    image: require('../assets/Mahasiswa/portfolio-rekam-medis.png'),
    badgeText: 'Video Demo',
    caption: 'Demonstrasi Otomasi Fertigasi Greenhouse Polinela',
    isVideo: true,
    duration: '01:15',
  },
];

const TECH_TAGS = [
  'ESP32',
  'React.js',
  'Node.js',
  'MQTT Broker',
  'TailwindCSS',
  'Sensors DHT22 & Capacitive Soil',
];

export default function DetailPortofolioMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const paramPortfolio = route?.params?.portfolio;
  const portfolioId =
    route?.params?.portfolioId || paramPortfolio?.id_portfolio || paramPortfolio?.id;
  const [portfolio, setPortfolio] = useState<any>(paramPortfolio || null);
  const [student, setStudent] = useState<any>(null);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);

  useEffect(() => {
    let mounted = true;
    if (portfolioId && !isNaN(Number(portfolioId))) {
      profileApi
        .getStudentPortfolio(portfolioId)
        .then((res: any) => {
          if (mounted && res?.data) setPortfolio(res.data);
        })
        .catch(() => {});
    }
    profileApi
      .getStudentProfile()
      .then((res: any) => {
        if (mounted && res?.data) setStudent(res.data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [portfolioId]);

  const projectTitle: string =
    portfolio?.title || route?.params?.title || 'Portofolio Mahasiswa';
  const categoryLabel: string = String(
    portfolio?.category || 'PORTOFOLIO KARYA',
  ).toUpperCase();
  const studentName = student?.name || 'Mahasiswa POLAR';
  const studentNpm = student?.npm || '-';
  const recordCode = portfolio?.id_portfolio
    ? `PORT-POLAR-${portfolio.id_portfolio}`
    : 'PORT-POLAR';
  const techList = portfolio?.tech_stack
    ? String(portfolio.tech_stack)
        .split(',')
        .map((s: string) => s.trim())
        .filter(Boolean)
    : TECH_TAGS;

  const activeSlide = MEDIA_SLIDES[selectedSlideIndex];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={require('../assets/Mahasiswa/ic-back.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Detail Portofolio</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Hero Header Card */}
        <View style={styles.heroHeaderCard}>
          <View style={styles.statusPillsRow}>
            <View style={styles.skpiVerifiedPill}>
              <View style={styles.skpiGreenDot} />
              <Text style={styles.skpiVerifiedText}>
                Terverifikasi Kampus / SKPI
              </Text>
            </View>

            <View style={styles.publicStatusPill}>
              <Image
                source={require('../assets/Mahasiswa/globe.png')}
                style={styles.publicGlobeAsset}
                resizeMode="contain"
              />
              <Text style={styles.publicStatusText}>Aktif & Publik</Text>
            </View>
          </View>

          <View style={styles.categoryBadgePill}>
            <Text style={styles.categoryBadgeText}>{categoryLabel}</Text>
          </View>

          <Text style={styles.heroProjectTitle}>{projectTitle}</Text>

          <View style={styles.authorRow}>
            <View style={styles.authorAvatarCircle}>
              <Image
                source={require('../assets/Mahasiswa/user-badge.png')}
                style={styles.authorAvatarAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.authorMetaCol}>
              <Text style={styles.authorName}>{studentName}</Text>
              <Text style={styles.authorSub}>
                NPM {studentNpm} • {portfolio?.responsibilities || portfolio?.execution_type || 'Mahasiswa Polinela'}
              </Text>
            </View>
          </View>

          <View style={styles.recordIdBox}>
            <View style={styles.recordIdCol}>
              <Text style={styles.recordIdLabel}>ID REKAM PORTOFOLIO</Text>
              <Text style={styles.recordIdValue}>{recordCode}</Text>
            </View>

            <TouchableOpacity
              style={styles.copyIdBtn}
              activeOpacity={0.8}
              onPress={() => {
                Clipboard.setString(recordCode);
                Alert.alert(
                  'ID Disalin',
                  `${recordCode} berhasil disalin ke clipboard.`,
                );
              }}>
              <Image
                source={require('../assets/Mahasiswa/copy.png')}
                style={styles.copyIdAsset}
                resizeMode="contain"
              />
              <Text style={styles.copyIdText}>Salin</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.updatedMetaRow}>
            <Image
              source={require('../assets/Mahasiswa/calendar.png')}
              style={styles.updatedCalendarAsset}
              resizeMode="contain"
            />
            <Text style={styles.updatedMetaText} numberOfLines={1}>
              Diperbarui 14 Feb 2025 • Teaching Factory Agribisnis
            </Text>
          </View>
        </View>

        {/* 1. Foto & Video Dokumentasi */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeaderSplit}>
            <View style={styles.sectionTitleWithBar}>
              <View style={styles.navyVerticalBar} />
              <Text style={styles.sectionHeading}>
                1. Foto & Video{'\n'}Dokumentasi
              </Text>
            </View>

            <View style={styles.mediaCountPill}>
              <Text style={styles.mediaCountText}>3 Media{'\n'}Terlampir</Text>
            </View>
          </View>

          <View style={styles.mainShowcaseCard}>
            <Image
              source={activeSlide.image}
              style={styles.mainShowcaseImg}
              resizeMode="cover"
            />

            <View style={styles.showcaseGradientOverlay}>
              {activeSlide.badgeText && (
                <View style={styles.showcaseBadgePill}>
                  <Text style={styles.showcaseBadgeText}>
                    {activeSlide.badgeText}
                  </Text>
                </View>
              )}
              <Text style={styles.showcaseCaptionText}>
                {activeSlide.caption}
              </Text>
            </View>
          </View>

          <View style={styles.thumbStripRow}>
            {MEDIA_SLIDES.map((slide, idx) => {
              const isSelected = idx === selectedSlideIndex;
              return (
                <TouchableOpacity
                  key={slide.id}
                  style={[
                    styles.thumbItemCard,
                    isSelected && styles.thumbItemCardActive,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => setSelectedSlideIndex(idx)}>
                  <Image
                    source={slide.image}
                    style={styles.thumbItemImg}
                    resizeMode="cover"
                  />

                  {slide.isVideo && (
                    <View style={styles.videoThumbOverlay}>
                      <View style={styles.playCircleMini}>
                        <Image
                          source={require('../assets/Mahasiswa/vidio.png')}
                          style={styles.playMiniAsset}
                          resizeMode="contain"
                        />
                      </View>
                      <View style={styles.videoDurationTag}>
                        <Text style={styles.videoDurationText}>
                          {slide.duration}
                        </Text>
                      </View>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.youtubeLinkCard}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Video Demonstrasi',
                'Membuka https://youtube.com/watch?v=demo-greenhouse',
              )
            }>
            <View style={styles.youtubeRedSquare}>
              <Image
                source={require('../assets/Mahasiswa/vidio.png')}
                style={styles.youtubeRedAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.youtubeTextCol}>
              <Text style={styles.youtubeTitle} numberOfLines={1}>
                Video Demonstrasi Sistem IoT Greenhous
              </Text>
              <Text style={styles.youtubeUrl} numberOfLines={1}>
                youtube.com/watch?v=demo-greenhouse
              </Text>
            </View>

            <Image
              source={require('../assets/Mahasiswa/external-link.png')}
              style={styles.youtubeExtAsset}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionDivider} />

        {/* 2. Curriculum Vitae (CV) Terkait */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeaderSplit}>
            <View style={styles.sectionTitleWithBar}>
              <View style={styles.navyVerticalBar} />
              <Text style={styles.sectionHeading}>
                2. Curriculum Vitae (CV){'\n'}Terkait
              </Text>
            </View>

            <View style={styles.siakadMintPill}>
              <Text style={styles.siakadMintText}>
                Tersinkronisasi{'\n'}SIAKAD
              </Text>
            </View>
          </View>

          <View style={styles.cvContainerCard}>
            <View style={styles.cvFileTopRow}>
              <View style={styles.cvPdfRedSquare}>
                <Image
                  source={require('../assets/Mahasiswa/document.png')}
                  style={styles.cvPdfRedAsset}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.cvFileInfoCol}>
                <Text style={styles.cvFileName}>
                  CV_Rayhan_Pratama_Fullstack_2025.{'\n'}pdf
                </Text>
                <Text style={styles.cvFileMeta}>
                  1.4 MB • Terverifikasi Resmi SIAKAD Polinela
                </Text>

                <View style={styles.cvArchiveRow}>
                  <Image
                    source={require('../assets/Mahasiswa/checkbox.png')}
                    style={styles.cvArchiveCheck}
                    resizeMode="contain"
                  />
                  <Text style={styles.cvArchiveText}>
                    Tercatat pada Arsip Kemahasiswaan
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.cvButtonsRow}>
              <TouchableOpacity
                style={styles.cvPreviewOutlineBtn}
                activeOpacity={0.8}
                onPress={() =>
                  Alert.alert(
                    'Pratinjau CV',
                    'Menampilkan CV_Rayhan_Pratama_Fullstack_2025.pdf',
                  )
                }>
                <Image
                  source={require('../assets/Mahasiswa/eye-open.png')}
                  style={styles.cvPreviewAsset}
                  resizeMode="contain"
                />
                <Text style={styles.cvPreviewText}>Pratinjau CV</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cvDownloadDarkBtn}
                activeOpacity={0.85}
                onPress={() =>
                  Alert.alert(
                    'Unduh CV',
                    'Mengunduh CV_Rayhan_Pratama_Fullstack_2025.pdf...',
                  )
                }>
                <Image
                  source={require('../assets/Mahasiswa/upload.png')}
                  style={styles.cvDownloadAsset}
                  resizeMode="contain"
                />
                <Text style={styles.cvDownloadText}>Unduh CV</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.sectionDivider} />

        {/* 3. Karya, Luaran & Repositori */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionTitleWithBar}>
            <View style={styles.navyVerticalBar} />
            <Text style={styles.sectionHeading}>
              3. Karya, Luaran & Repositori
            </Text>
          </View>

          <View style={[styles.repoCard, styles.repoCardFirst]}>
            <View style={styles.repoTopRow}>
              <View style={styles.repoDarkSquare}>
                <Text style={styles.repoCodeText}>{'<>'}</Text>
              </View>

              <View style={styles.repoInfoCol}>
                <View style={styles.repoTitleBadgeRow}>
                  <Text style={styles.repoTitle}>Repositori Sumber Kode</Text>
                  <View style={styles.publicGrayBadge}>
                    <Text style={styles.publicGrayText}>Publik</Text>
                  </View>
                </View>
                <Text style={styles.repoUrlText} numberOfLines={1}>
                  github.com/rayhan-pratama/iot-smart-greenhouse
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.repoActionPill}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Kunjungi Repositori',
                  'Membuka github.com/rayhan-pratama/iot-smart-greenhouse',
                )
              }>
              <Text style={styles.repoActionText}>Kunjungi Repo →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.repoCard}>
            <View style={styles.repoTopRow}>
              <View style={styles.demoBlueSquare}>
                <Image
                  source={require('../assets/Mahasiswa/globe.png')}
                  style={styles.demoBlueAsset}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.repoInfoCol}>
                <View style={styles.repoTitleBadgeRow}>
                  <Text style={styles.repoTitle}>Live Demo / Web Telemetri</Text>
                  <View style={styles.onlineMintBadge}>
                    <Text style={styles.onlineMintText}>Aktif Online</Text>
                  </View>
                </View>
                <Text style={styles.repoUrlText} numberOfLines={1}>
                  https://greenhouse-polinela.web.id
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.demoActionPill}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Buka Web Demo',
                  'Membuka https://greenhouse-polinela.web.id',
                )
              }>
              <Text style={styles.demoActionText}>Buka Web Demo</Text>
              <Image
                source={require('../assets/Mahasiswa/external-link.png')}
                style={styles.demoExtAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.zipDownloadCard}>
            <View style={styles.zipSquareIcon}>
              <Image
                source={require('../assets/Mahasiswa/document.png')}
                style={styles.zipSquareAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.zipInfoCol}>
              <Text style={styles.zipFileName} numberOfLines={1}>
                Laporan_Akhir_TEFA_Greenhouse.zip
              </Text>
              <Text style={styles.zipFileMeta} numberOfLines={1}>
                18.2 MB • Dokumen Terverifikasi Dosen
              </Text>
            </View>

            <TouchableOpacity
              style={styles.zipDownloadBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Mengunduh Berkas',
                  'Laporan_Akhir_TEFA_Greenhouse.zip (18.2 MB)',
                )
              }>
              <Image
                source={require('../assets/Mahasiswa/upload.png')}
                style={styles.zipDownloadAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionDivider} />

        {/* 4. Rincian & Deskripsi Lengkap */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionTitleWithBar}>
            <View style={styles.navyVerticalBar} />
            <Text style={styles.sectionHeading}>
              4. Rincian & Deskripsi Lengkap
            </Text>
          </View>

          <View style={styles.metaGrid}>
            <View style={styles.metaGridCard}>
              <Text style={styles.metaGridLabel}>Kategori Proyek</Text>
              <Text style={styles.metaGridValue}>IoT & Hardware</Text>
            </View>

            <View style={styles.metaGridCard}>
              <Text style={styles.metaGridLabel}>Peran Mahasiswa</Text>
              <Text style={styles.metaGridValue}>Lead Dev & Integrator</Text>
            </View>

            <View style={styles.metaGridCard}>
              <Text style={styles.metaGridLabel}>Dosen Pembimbing</Text>
              <Text style={styles.metaGridValue}>
                Dr. Ir. Bambang{'\n'}Harmanto, M.T.
              </Text>
            </View>

            <View style={styles.metaGridCardMint}>
              <Text style={styles.metaGridLabel}>Dampak Terukur</Text>
              <Text style={styles.metaGridValueGreen}>
                ~35% Hemat{'\n'}Konsumsi Air
              </Text>
            </View>
          </View>

          <Text style={styles.microSectionLabel}>TEKNOLOGI & KOMPONEN</Text>
          <View style={styles.techChipsWrap}>
            {TECH_TAGS.map((tag, idx) => (
              <View key={idx} style={styles.techChipPill}>
                <Text style={styles.techChipText}>{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.microDivider} />

          <Text style={styles.microSectionLabel}>
            URAIAN TEKNIS & IMPLEMENTASI
          </Text>
          <Text style={styles.descriptionParagraph}>
            Sistem kendali otomatis mikroklimat rumah kaca hidroponik berbasis
            ESP32 dan dashboard Web Realtime. Menghemat konsumsi air hingga 35%
            dan teruji pada Teaching Factory Agribisnis Kampus Polinela.
            Implementasi menggunakan sensor kelembapan tanah kapasitif, suhu
            DHT22, dan otomasi penyiraman fertigasi presisi berbasis prakiraan
            cuaca lokal, terhubung via protokol MQTT.
          </Text>

          <View style={styles.skpiNoticeBox}>
            <View style={styles.skpiShieldCircle}>
              <Image
                source={require('../assets/Mahasiswa/tamengceklis.png')}
                style={styles.skpiNoticeAsset}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.skpiNoticeText}>
              Data portofolio ini diverifikasi langsung oleh Unit Registrasi &
              Penjaminan Mutu Akademik POLAR Polinela untuk kelayakan Surat
              Keterangan Pendamping Ijazah (SKPI).
            </Text>
          </View>
        </View>

        {/* Bottom Action Footer (ikut di-scroll sampai paling bawah) */}
        <View style={styles.bottomFooter}>
          <View style={styles.footerButtonsRow}>
            <TouchableOpacity
              style={styles.editPrimaryBtn}
              activeOpacity={0.85}
              onPress={() =>
                navigation?.navigate('EditPortofolioMahasiswa', {
                  portfolioId,
                  portfolio,
                  title: projectTitle,
                })
              }>
              <Image
                source={require('../assets/Mahasiswa/edit-doc.png')}
                style={styles.editPrimaryAsset}
                resizeMode="contain"
              />
              <Text style={styles.editPrimaryText}>Edit Portofolio Ini</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shareSecondaryBtn}
              activeOpacity={0.8}
              onPress={() =>
                navigation?.navigate('BagikanPortofolioMahasiswa', {
                  title: projectTitle,
                })
              }>
              <Image
                source={require('../assets/Mahasiswa/share.png')}
                style={styles.shareSecondaryAsset}
                resizeMode="contain"
              />
              <Text style={styles.shareSecondaryText}>Bagikan</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footerRegistryCaption}>
            Terdaftar dalam Pangkalan Data Prestasi Mahasiswa POLAR Polinela.
          </Text>
        </View>
      </ScrollView>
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
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 13,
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
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  heroHeaderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginBottom: 18,
  },
  statusPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  skpiVerifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 10,
    paddingVertical: 4.5,
    borderRadius: 14,
    gap: 5,
  },
  skpiGreenDot: {
    width: 6.5,
    height: 6.5,
    borderRadius: 3.25,
    backgroundColor: '#10B981',
  },
  skpiVerifiedText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#059669',
  },
  publicStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 10,
    paddingVertical: 4.5,
    borderRadius: 14,
    gap: 5,
  },
  publicGlobeAsset: {
    width: 12,
    height: 12,
    tintColor: '#0369A1',
  },
  publicStatusText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0369A1',
  },

  categoryBadgePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 7,
    marginBottom: 8,
  },
  categoryBadgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 0.35,
  },
  heroProjectTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    fontWeight: '800',
    color: '#0A2942',
    lineHeight: 27,
    letterSpacing: -0.2,
    marginBottom: 14,
  },

  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 14,
  },
  authorAvatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorAvatarAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  authorMetaCol: {
    flex: 1,
  },
  authorName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  authorSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
    marginTop: 2,
  },

  recordIdBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 10,
    marginBottom: 12,
  },
  recordIdCol: {
    flex: 1,
  },
  recordIdLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.45,
  },
  recordIdValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 2,
  },
  copyIdBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  copyIdAsset: {
    width: 13,
    height: 13,
    tintColor: '#06263D',
  },
  copyIdText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#06263D',
  },

  updatedMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  updatedCalendarAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  updatedMetaText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    flex: 1,
  },

  sectionBlock: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 16,
  },
  sectionHeaderSplit: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 14,
  },
  sectionTitleWithBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flex: 1,
  },
  navyVerticalBar: {
    width: 4,
    height: 26,
    borderRadius: 2,
    backgroundColor: '#06263D',
  },
  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 17.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 23,
  },
  sectionDivider: {
    height: 14,
  },

  mediaCountPill: {
    backgroundColor: '#EBF2FA',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 11,
  },
  mediaCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4E6E',
    textAlign: 'center',
    lineHeight: 14.5,
  },

  mainShowcaseCard: {
    width: '100%',
    height: 205,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    position: 'relative',
    marginBottom: 11,
  },
  mainShowcaseImg: {
    width: '100%',
    height: '100%',
  },
  showcaseGradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.66)',
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  showcaseBadgePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
    marginBottom: 5,
  },
  showcaseBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  showcaseCaptionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#FFFFFF',
    lineHeight: 17.5,
  },

  thumbStripRow: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 12,
  },
  thumbItemCard: {
    flex: 1,
    height: 68,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  thumbItemCardActive: {
    borderColor: '#06263D',
  },
  thumbItemImg: {
    width: '100%',
    height: '100%',
  },
  videoThumbOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircleMini: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playMiniAsset: {
    width: 11,
    height: 11,
    tintColor: '#06263D',
  },
  videoDurationTag: {
    position: 'absolute',
    right: 5,
    bottom: 5,
    backgroundColor: '#DC2626',
    paddingHorizontal: 5.5,
    paddingVertical: 2,
    borderRadius: 5,
  },
  videoDurationText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  youtubeLinkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    padding: 12,
    gap: 11,
  },
  youtubeRedSquare: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  youtubeRedAsset: {
    width: 17,
    height: 17,
    tintColor: '#DC2626',
  },
  youtubeTextCol: {
    flex: 1,
  },
  youtubeTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  youtubeUrl: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  youtubeExtAsset: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
  },

  siakadMintPill: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 11,
  },
  siakadMintText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
    textAlign: 'center',
    lineHeight: 14.5,
  },
  cvContainerCard: {
    backgroundColor: '#F3F7FB',
    borderRadius: 16,
    padding: 14,
  },
  cvFileTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 14,
  },
  cvPdfRedSquare: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cvPdfRedAsset: {
    width: 19,
    height: 19,
    tintColor: '#DC2626',
  },
  cvFileInfoCol: {
    flex: 1,
  },
  cvFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 18.5,
  },
  cvFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },
  cvArchiveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  cvArchiveCheck: {
    width: 12,
    height: 12,
    tintColor: '#059669',
  },
  cvArchiveText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },
  cvButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cvPreviewOutlineBtn: {
    flex: 1,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#DCEBFA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cvPreviewAsset: {
    width: 14,
    height: 14,
    tintColor: '#06263D',
  },
  cvPreviewText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#06263D',
  },
  cvDownloadDarkBtn: {
    flex: 1,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#06263D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cvDownloadAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  cvDownloadText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  repoCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 13,
    marginBottom: 11,
  },
  repoCardFirst: {
    marginTop: 14,
  },
  repoTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 11,
  },
  repoDarkSquare: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  repoCodeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  demoBlueSquare: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#0369A1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoBlueAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  repoInfoCol: {
    flex: 1,
  },
  repoTitleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
    flexWrap: 'wrap',
  },
  repoTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  publicGrayBadge: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 7,
  },
  publicGrayText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#334155',
  },
  onlineMintBadge: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 7,
  },
  onlineMintText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#059669',
  },
  repoUrlText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  repoActionPill: {
    alignSelf: 'flex-end',
    backgroundColor: '#EBF1F7',
    paddingHorizontal: 13,
    paddingVertical: 7.5,
    borderRadius: 9,
  },
  repoActionText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#06263D',
  },
  demoActionPill: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 13,
    paddingVertical: 7.5,
    borderRadius: 9,
    gap: 6,
  },
  demoActionText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#0369A1',
  },
  demoExtAsset: {
    width: 12,
    height: 12,
    tintColor: '#0369A1',
  },

  zipDownloadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 15,
    padding: 12,
    gap: 11,
  },
  zipSquareIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zipSquareAsset: {
    width: 18,
    height: 18,
    tintColor: '#1D70B8',
  },
  zipInfoCol: {
    flex: 1,
  },
  zipFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },
  zipFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  zipDownloadBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zipDownloadAsset: {
    width: 15,
    height: 15,
    tintColor: '#06263D',
  },

  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginTop: 14,
    marginBottom: 16,
  },
  metaGridCard: {
    width: '48.6%',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    padding: 12,
  },
  metaGridCardMint: {
    width: '48.6%',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 14,
    padding: 12,
  },
  metaGridLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 4,
  },
  metaGridValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 18.5,
  },
  metaGridValueGreen: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#059669',
    lineHeight: 18.5,
  },

  microSectionLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.45,
    marginBottom: 9,
  },
  techChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  techChipPill: {
    backgroundColor: '#EBF2FA',
    paddingHorizontal: 12,
    paddingVertical: 6.5,
    borderRadius: 10,
  },
  techChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4E6E',
  },
  microDivider: {
    height: 1,
    backgroundColor: '#EEF2F6',
    marginVertical: 16,
  },
  descriptionParagraph: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#334155',
    lineHeight: 21,
    marginBottom: 16,
  },

  skpiNoticeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 15,
    padding: 13,
    gap: 11,
  },
  skpiShieldCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skpiNoticeAsset: {
    width: 17,
    height: 17,
    tintColor: '#0369A1',
  },
  skpiNoticeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#334155',
    lineHeight: 17.5,
    flex: 1,
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginTop: 14,
  },
  footerButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  editPrimaryBtn: {
    flex: 0.62,
    height: 48,
    borderRadius: 13,
    backgroundColor: '#06263D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  editPrimaryAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  editPrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  shareSecondaryBtn: {
    flex: 0.38,
    height: 48,
    borderRadius: 13,
    backgroundColor: '#EBF1F7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  shareSecondaryAsset: {
    width: 15,
    height: 15,
    tintColor: '#0F172A',
  },
  shareSecondaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  footerRegistryCaption: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
  },
});