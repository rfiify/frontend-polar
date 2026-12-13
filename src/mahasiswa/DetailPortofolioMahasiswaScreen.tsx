import React, { useEffect, useState } from 'react';
import { gigsApi } from '../services/gigs.api';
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
  ImageSourcePropType,
} from 'react-native';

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
    duration: '04:15',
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
  const gigId = route?.params?.gigId || route?.params?.id;
  const [gigDetail, setGigDetail] = useState<any>(null);
  const [studentName, setStudentName] = useState<string>('Mahasiswa POLAR');

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (mounted && res?.data?.name) setStudentName(String(res.data.name));
      })
      .catch(() => null);
    if (!gigId) {
      return () => {
        mounted = false;
      };
    }
    gigsApi
      .detail(gigId)
      .then(res => {
        if (mounted && res?.data) setGigDetail(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [gigId]);

  const projectTitle =
    gigDetail?.title ||
    route?.params?.title ||
    'Sistem Monitoring IoT Smart Greenhouse Polinela';
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);

  const activeSlide = MEDIA_SLIDES[selectedSlideIndex];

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
        <Text style={styles.topHeaderTitle}>Detail Portofolio</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroHeaderCard}>
          <View style={styles.statusPillsRow}>
            <View style={styles.skpiVerifiedPill}>
              <Text style={styles.skpiStar}>★</Text>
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
            <Text style={styles.categoryBadgeText}>
              IOT & WEB APPLICATION
            </Text>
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

            <View style={{ flex: 1 }}>
              <Text style={styles.authorName}>{gigDetail?.student_name || studentName}</Text>
              <Text style={styles.authorSub}>
                NPM: 21753024 • Lead Frontend & IoT Integrator
              </Text>
            </View>
          </View>

          <View style={styles.recordIdBox}>
            <View style={{ flex: 1 }}>
              <Text style={styles.recordIdLabel}>ID REKAM PORTOFOLIO</Text>
              <Text style={styles.recordIdValue}>
                PORT-POLINELA-2024-8842
              </Text>
            </View>

            <TouchableOpacity
              style={styles.copyIdBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'ID Disalin',
                  'PORT-POLINELA-2024-8842 berhasil disalin ke clipboard.',
                )
              }>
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

            <View style={{ flex: 1 }}>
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

              <View style={{ flex: 1 }}>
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
                  source={require('../assets/Mahasiswa/download.png')}
                  style={styles.cvDownloadAsset}
                  resizeMode="contain"
                />
                <Text style={styles.cvDownloadText}>Unduh CV</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.sectionDivider} />

        <View style={styles.sectionBlock}>
          <View style={styles.sectionTitleWithBar}>
            <View style={styles.navyVerticalBar} />
            <Text style={styles.sectionHeading}>
              3. Karya, Luaran & Repositori
            </Text>
          </View>

          <View style={[styles.repoCard, { marginTop: 12 }]}>
            <View style={styles.repoTopRow}>
              <View style={styles.repoDarkSquare}>
                <Text style={styles.repoCodeText}>{'<>'}</Text>
              </View>

              <View style={{ flex: 1 }}>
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

              <View style={{ flex: 1 }}>
                <View style={styles.repoTitleBadgeRow}>
                  <Text style={styles.repoTitle}>
                    Live Demo / Web Telemetri
                  </Text>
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

            <View style={{ flex: 1 }}>
              <Text style={styles.zipFileName} numberOfLines={1}>
                Laporan_Akhir_TEFA_Greenhouse.zip
              </Text>
              <Text style={styles.zipFileMeta} numberOfLines={1}>
                18.2 MB • Dokumen Teknis & Skema Desain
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
                source={require('../assets/Mahasiswa/download.png')}
                style={styles.zipDownloadAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionDivider} />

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

          <Text style={[styles.microSectionLabel, { marginTop: 14 }]}>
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
            <Image
              source={require('../assets/Mahasiswa/tamengceklis.png')}
              style={styles.skpiNoticeAsset}
              resizeMode="contain"
            />
            <Text style={styles.skpiNoticeText}>
              Data portofolio ini diverifikasi langsung oleh Unit Registrasi &
              Penjaminan Mutu Akademik POLAR Polinela untuk keabsahan Surat
              Keterangan Pendamping Ijazah (SKPI).
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomFooter}>
        <View style={styles.footerButtonsRow}>
          <TouchableOpacity
            style={styles.editPrimaryBtn}
            activeOpacity={0.85}
            onPress={() =>
              navigation?.navigate('EditPortofolioMahasiswa', {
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },

  heroHeaderCard: {
    backgroundColor: '#F4F8FC',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2EDF7',
    marginBottom: 20,
  },
  statusPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 10,
  },
  skpiVerifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 12,
    gap: 4,
  },
  skpiStar: {
    fontSize: 10,
    color: '#15803D',
  },
  skpiVerifiedText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#166534',
  },
  publicStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 12,
    gap: 4,
  },
  publicGlobeAsset: {
    width: 11,
    height: 11,
    tintColor: '#0369A1',
  },
  publicStatusText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#0369A1',
  },

  categoryBadgePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 7,
  },
  categoryBadgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    color: '#1D4E6E',
    letterSpacing: 0.3,
  },
  heroProjectTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 17.5,
    color: '#0A2942',
    lineHeight: 24,
    marginBottom: 12,
  },

  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  authorAvatarCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorAvatarAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  authorName: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  authorSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#475569',
    marginTop: 1,
  },

  recordIdBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE9F5',
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
    marginBottom: 10,
  },
  recordIdLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9,
    color: '#64748B',
    letterSpacing: 0.4,
  },
  recordIdValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0A2942',
    marginTop: 1,
  },
  copyIdBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 5,
  },
  copyIdAsset: {
    width: 12,
    height: 12,
    tintColor: '#0A2942',
  },
  copyIdText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0A2942',
  },

  updatedMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  updatedCalendarAsset: {
    width: 12,
    height: 12,
    tintColor: '#64748B',
  },
  updatedMetaText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    flex: 1,
  },

  sectionBlock: {
    marginBottom: 2,
  },
  sectionHeaderSplit: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitleWithBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  navyVerticalBar: {
    width: 3.5,
    height: 22,
    borderRadius: 2,
    backgroundColor: '#0A2942',
  },
  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
    lineHeight: 20,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 20,
  },

  mediaCountPill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  mediaCountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#286184',
    textAlign: 'center',
    lineHeight: 13.5,
  },

  mainShowcaseCard: {
    width: '100%',
    height: 184,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    position: 'relative',
    marginBottom: 10,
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
    backgroundColor: 'rgba(15, 23, 42, 0.62)',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  showcaseBadgePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 6,
    marginBottom: 4,
  },
  showcaseBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#FFFFFF',
  },
  showcaseCaptionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#FFFFFF',
    lineHeight: 16,
  },

  thumbStripRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  thumbItemCard: {
    flex: 1,
    height: 62,
    borderRadius: 11,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  thumbItemCardActive: {
    borderColor: '#0A2942',
  },
  thumbItemImg: {
    width: '100%',
    height: '100%',
  },
  videoThumbOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircleMini: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playMiniAsset: {
    width: 11,
    height: 11,
    tintColor: '#0A2942',
  },
  videoDurationTag: {
    position: 'absolute',
    right: 4,
    bottom: 4,
    backgroundColor: '#DC2626',
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  videoDurationText: {
    fontFamily: 'Inter-Bold',
    fontSize: 8.5,
    color: '#FFFFFF',
  },

  youtubeLinkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 11,
    gap: 10,
  },
  youtubeRedSquare: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  youtubeRedAsset: {
    width: 16,
    height: 16,
    tintColor: '#DC2626',
  },
  youtubeTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0F172A',
  },
  youtubeUrl: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 1,
  },
  youtubeExtAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },

  siakadMintPill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  siakadMintText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#166534',
    textAlign: 'center',
    lineHeight: 13.5,
  },
  cvContainerCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
  },
  cvFileTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 14,
  },
  cvPdfRedSquare: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cvPdfRedAsset: {
    width: 18,
    height: 18,
    tintColor: '#DC2626',
  },
  cvFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
    lineHeight: 16.5,
  },
  cvFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 2,
  },
  cvArchiveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },
  cvArchiveCheck: {
    width: 11,
    height: 11,
    tintColor: '#15803D',
  },
  cvArchiveText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#15803D',
  },
  cvButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cvPreviewOutlineBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cvPreviewAsset: {
    width: 13,
    height: 13,
    tintColor: '#0A2942',
  },
  cvPreviewText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0A2942',
  },
  cvDownloadDarkBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#0A2942',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  cvDownloadAsset: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  cvDownloadText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#FFFFFF',
  },

  repoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    marginBottom: 10,
  },
  repoTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  repoDarkSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  repoCodeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#FFFFFF',
  },
  demoBlueSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoBlueAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  repoTitleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  repoTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  publicGrayBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  publicGrayText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#475569',
  },
  onlineMintBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  onlineMintText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#166534',
  },
  repoUrlText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },
  repoActionPill: {
    alignSelf: 'flex-end',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6.5,
    borderRadius: 8,
  },
  repoActionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0F172A',
  },
  demoActionPill: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 12,
    paddingVertical: 6.5,
    borderRadius: 8,
    gap: 5,
  },
  demoActionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0369A1',
  },
  demoExtAsset: {
    width: 11,
    height: 11,
    tintColor: '#0369A1',
  },

  zipDownloadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    gap: 10,
  },
  zipSquareIcon: {
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zipSquareAsset: {
    width: 17,
    height: 17,
    tintColor: '#286184',
  },
  zipFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0F172A',
  },
  zipFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  zipDownloadBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zipDownloadAsset: {
    width: 14,
    height: 14,
    tintColor: '#0A2942',
  },

  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 14,
  },
  metaGridCard: {
    width: '48.5%',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 11,
  },
  metaGridCardMint: {
    width: '48.5%',
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    padding: 11,
  },
  metaGridLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    marginBottom: 3,
  },
  metaGridValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
    lineHeight: 16.5,
  },
  metaGridValueGreen: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#15803D',
    lineHeight: 16.5,
  },

  microSectionLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#64748B',
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  techChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  techChipPill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  techChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#1D4E6E',
  },
  descriptionParagraph: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#334155',
    lineHeight: 19,
    marginBottom: 14,
  },

  skpiNoticeBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F4F8FC',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#DCE9F5',
    padding: 12,
    gap: 9,
  },
  skpiNoticeAsset: {
    width: 16,
    height: 16,
    tintColor: '#286184',
    marginTop: 2,
  },
  skpiNoticeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#334155',
    lineHeight: 16.5,
    flex: 1,
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  footerButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  editPrimaryBtn: {
    flex: 0.62,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0A2942',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  editPrimaryAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  editPrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#FFFFFF',
  },
  shareSecondaryBtn: {
    flex: 0.38,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  shareSecondaryAsset: {
    width: 14,
    height: 14,
    tintColor: '#0F172A',
  },
  shareSecondaryText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  footerRegistryCaption: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#94A3B8',
    textAlign: 'center',
  },
});