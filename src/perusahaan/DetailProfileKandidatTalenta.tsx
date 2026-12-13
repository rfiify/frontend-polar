import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { gigsApi } from '../services/gigs.api';
import { reviewsApi } from '../services/reviews.api';

// ============================================================
// ASSETS
// ============================================================

// PROFILE
const profileBagus = require('../assets/kandidat/bagusPratama.png');

// PROJECT IMAGES
const projectMedical = require('../assets/perusahaan/detailProfileTalenta/projectMedical.png');
const projectCoffee = require('../assets/perusahaan/detailProfileTalenta/projectCoffee.png');
const projectRfid = require('../assets/perusahaan/detailProfileTalenta/projectRfid.png');

// ICONS
const iconBack = require('../assets/perusahaan/iconBack.png');
const iconVerified = require('../assets/perusahaan/iconVerified.png');
const iconTrophy = require('../assets/perusahaan/detailProfileTalenta/iconTrophy.png');
const iconBriefcase = require('../assets/perusahaan/detailProfileTalenta/iconBriefcase.png');
const iconLocation = require('../assets/perusahaan/detailProfileTalenta/iconLocation.png');
const iconPortfolio = require('../assets/perusahaan/detailProfileTalenta/iconPortfolio.png');
const iconExperience = require('../assets/perusahaan/detailProfileTalenta/iconExperience.png');
const iconReview = require('../assets/perusahaan/detailProfileTalenta/iconReview.png');
const iconGithub = require('../assets/perusahaan/detailProfileTalenta/iconGithub.png');
const iconExternal = require('../assets/perusahaan/detailProfileTalenta/iconExternal.png');
const iconBuilding = require('../assets/perusahaan/detailProfileTalenta/iconBuilding.png');
const iconEye = require('../assets/perusahaan/iconEye.png');
const iconInfo = require('../assets/perusahaan/detailProfileTalenta/iconInfo.png');

// ============================================================
// COMPONENT
// ============================================================

const DetailProfileKandidatTalenta = ({navigation, route}: any) => {
  const kandidatParam = route?.params?.kandidat;
  const gigId = kandidatParam?.gigId || kandidatParam?.id;
  const [gigDetail, setGigDetail] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    if (!gigId) return;
    let mounted = true;
    Promise.all([
      gigsApi.detail(gigId).catch(() => null),
      reviewsApi.gigReviews(gigId).catch(() => null),
    ]).then(([gigRes, revRes]) => {
      if (!mounted) return;
      if (gigRes?.data) setGigDetail(gigRes.data);
      if (Array.isArray(revRes?.data)) setReviews(revRes.data);
    });
    return () => {
      mounted = false;
    };
  }, [gigId]);

  const displayName = gigDetail?.student_name || kandidatParam?.nama || 'Bagus Pratama';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7F9FC"
      />

      <View style={styles.container}>

        {/* ==================================================
            HEADER
            ================================================== */}

        <View style={styles.header}>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Image
              source={iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Detail Profile
          </Text>

        </View>

        {/* ==================================================
            CONTENT
            ================================================== */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* ==================================================
              PROFILE CARD
              ================================================== */}

          <View style={styles.profileCard}>

            <View style={styles.profileTop}>

              <Image
                source={
                  gigDetail?.profile_photo
                    ? { uri: gigDetail.profile_photo }
                    : kandidatParam?.foto || profileBagus
                }
                style={styles.profileImage}
                resizeMode="cover"
              />

              <View style={styles.profileInfo}>

                <Text style={styles.profileName}>
                  {displayName}
                </Text>

                <Text style={styles.nim}>
                  {gigDetail?.student_number ? `NIM: ${gigDetail.student_number}` : kandidatParam?.jurusan || 'Mahasiswa POLAR'}
                </Text>

                <Text style={styles.studyProgram}>
                  {gigDetail?.student_major || gigDetail?.category || kandidatParam?.jurusan || '-'}
                </Text>

                <View style={styles.profileTags}>

                  <View style={styles.blueTag}>
                    <Text style={styles.blueTagText}>
                      {gigDetail?.student_semester ? `Semester ${gigDetail.student_semester}` : kandidatParam?.status || 'Tersedia'}
                    </Text>
                  </View>

                  <View style={styles.blueTag}>
                    <Text style={styles.blueTagText}>
                      ★ {gigDetail?.average_rating || kandidatParam?.rating || '0'} ({gigDetail?.total_reviews || reviews.length || 0} ulasan)
                    </Text>
                  </View>

                </View>

              </View>

            </View>

            {/* VERIFIED */}
            <View style={styles.verificationTag}>

              <Image
                source={iconVerified}
                style={styles.smallIcon}
                resizeMode="contain"
              />

              <Text style={styles.verificationText}>
                Terverifikasi Jurusan TI Polinela
              </Text>

            </View>

            {/* ACHIEVEMENT */}
            <View style={styles.achievementTag}>

              <Image
                source={iconTrophy}
                style={styles.smallIcon}
                resizeMode="contain"
              />

              <Text style={styles.achievementText}>
                Finalis KMIPN 2023
              </Text>

            </View>

            {/* ==================================================
                WORK READINESS + DOMICILE
                ================================================== */}

            <View style={styles.infoRow}>

              {/* WORK */}
              <View style={styles.infoBox}>

                <View style={styles.infoIconBox}>
                  <Image
                    source={iconBriefcase}
                    style={styles.infoIcon}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.infoTextContainer}>

                  <Text style={styles.infoLabel}>
                    Kesiapan Kerja
                  </Text>

                  <Text style={styles.infoValue}>
                    Magang MBKM
                  </Text>

                </View>

              </View>

              {/* DOMICILE */}
              <View style={styles.infoBox}>

                <View style={styles.infoIconBox}>
                  <Image
                    source={iconLocation}
                    style={styles.infoIcon}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.infoTextContainer}>

                  <Text style={styles.infoLabel}>
                    Domisili
                  </Text>

                  <Text style={styles.infoValue}>
                    Bandar Lampung
                  </Text>

                </View>

              </View>

            </View>

          </View>

          {/* ==================================================
              TAB
              ================================================== */}

          <View style={styles.tabContainer}>

            {/* PORTOFOLIO */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.tab, styles.activeTab]}
            >
              <Image
                source={iconPortfolio}
                style={styles.tabIcon}
                resizeMode="contain"
              />

              <Text style={styles.activeTabText}>
                Portofolio
              </Text>

            </TouchableOpacity>

            {/* PENGALAMAN */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.tab}
            >
              <Image
                source={iconExperience}
                style={styles.tabIcon}
                resizeMode="contain"
              />

              <Text style={styles.tabText}>
                Pengalaman
              </Text>

            </TouchableOpacity>

            {/* ULASAN */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.tab}
            >
              <Image
                source={iconReview}
                style={styles.tabIcon}
                resizeMode="contain"
              />

              <Text style={styles.tabText}>
                Ulasan (12)
              </Text>

            </TouchableOpacity>

          </View>

          {/* ==================================================
              PROJECT HEADER
              ================================================== */}

          <View style={styles.sectionHeader}>

            <View>

              <Text style={styles.sectionTitle}>
                Proyek Unggulan
              </Text>

              <Text style={styles.sectionSubtitle}>
                Hasil implementasi nyata di Polinela & Industri
              </Text>

            </View>

            <View style={styles.projectCount}>

              <Text style={styles.projectCountText}>
                3 Proyek
              </Text>

            </View>

          </View>

          {/* ==================================================
              PROJECT 1
              ================================================== */}

          <View style={styles.projectCard}>

            <View style={styles.projectImageContainer}>

              <Image
                source={projectMedical}
                style={styles.projectImage}
                resizeMode="cover"
              />

              <View style={styles.projectCategory}>

                <Text style={styles.projectCategoryText}>
                  Web Application
                </Text>

              </View>

              <View style={styles.liveBadge}>

                <View style={styles.liveDot} />

                <Text style={styles.liveText}>
                  Live Demo
                </Text>

              </View>

            </View>

            <Text style={styles.projectTitle}>
              Sistem Manajemen Rekam Medis Klinik Polinela
            </Text>

            <Text style={styles.projectDescription}>
              Dashboard antrean pasien interaktif, rekam medis digital
              terintegrasi, integrasi dokter dan apotek kampus.
            </Text>

            <View style={styles.techRow}>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  React.js
                </Text>
              </View>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  Tailwind CSS
                </Text>
              </View>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  REST API
                </Text>
              </View>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  JWT Auth
                </Text>
              </View>

            </View>

            <View style={styles.projectFooter}>

              <View style={styles.projectClient}>

                <Image
                  source={iconBuilding}
                  style={styles.footerIcon}
                  resizeMode="contain"
                />

                <Text style={styles.footerText}>
                  Klinik Polinela
                </Text>

              </View>

              <View style={styles.projectActions}>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.githubButton}
                >

                  <Image
                    source={iconGithub}
                    style={styles.actionIcon}
                    resizeMode="contain"
                  />

                  <Text style={styles.githubText}>
                    GitHub
                  </Text>

                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.visitButton}
                >

                  <Image
                    source={iconExternal}
                    style={styles.actionIconWhite}
                    resizeMode="contain"
                  />

                  <Text style={styles.visitText}>
                    Kunjungi
                  </Text>

                </TouchableOpacity>

              </View>

            </View>

          </View>

          {/* ==================================================
              PROJECT 2
              ================================================== */}

          <View style={styles.projectCard}>

            <View style={styles.projectImageContainer}>

              <Image
                source={projectCoffee}
                style={styles.projectImage}
                resizeMode="cover"
              />

              <View style={styles.projectCategory}>

                <Text style={styles.projectCategoryText}>
                  Mobile Responsive Web
                </Text>

              </View>

              <View style={styles.factoryBadge}>

                <View style={styles.liveDot} />

                <Text style={styles.liveText}>
                  Teaching Factory
                </Text>

              </View>

            </View>

            <Text style={styles.projectTitle}>
              E-Commerce Produk Tefa Kopi Krakatau Polinela
            </Text>

            <Text style={styles.projectDescription}>
              Platform katalog & transaksi daring produk olahan biji kopi
              mahasiswa perkebunan Polinela terintegrasi Mitrans.
            </Text>

            <View style={styles.techRow}>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  Next.js 14
                </Text>
              </View>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  Midtrans PG
                </Text>
              </View>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  Prisma ORM
                </Text>
              </View>

            </View>

            <View style={styles.projectFooter}>

              <View style={styles.projectClient}>

                <Image
                  source={iconBuilding}
                  style={styles.footerIcon}
                  resizeMode="contain"
                />

                <Text style={styles.footerText}>
                  Tefa Polinela Client
                </Text>

              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.detailButton}
              >

                <Image
                  source={iconEye}
                  style={styles.detailIcon}
                  resizeMode="contain"
                />

                <Text style={styles.detailText}>
                  Lihat Detail
                </Text>

              </TouchableOpacity>

            </View>

          </View>

          {/* ==================================================
              PROJECT 3
              ================================================== */}

          <View style={styles.projectCard}>

            <View style={styles.projectImageContainer}>

              <Image
                source={projectRfid}
                style={styles.projectImage}
                resizeMode="cover"
              />

              <View style={styles.projectCategory}>

                <Text style={styles.projectCategoryText}>
                  IoT & Frontend Admin
                </Text>

              </View>

            </View>

            <Text style={styles.projectTitle}>
              Sistem Presensi RFID & Geofencing Mahasiswa
            </Text>

            <Text style={styles.projectDescription}>
              Sistem presensi kelas cerdas berbasis kartu tap RFID dan
              deteksi radius lokasi kampus secara realtime.
            </Text>

            <View style={styles.techRow}>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  Vue.js
                </Text>
              </View>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  ESP32
                </Text>
              </View>

              <View style={styles.techTag}>
                <Text style={styles.techText}>
                  WebSocket
                </Text>
              </View>

            </View>

            <View style={styles.projectFooter}>

              <View style={styles.projectClient}>

                <Image
                  source={iconBuilding}
                  style={styles.footerIcon}
                  resizeMode="contain"
                />

                <Text style={styles.footerText}>
                  Riset TA Terapan
                </Text>

              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.detailButton}
              >

                <Image
                  source={iconInfo}
                  style={styles.detailIcon}
                  resizeMode="contain"
                />

                <Text style={styles.detailText}>
                  Dokumentasi
                </Text>

              </TouchableOpacity>

            </View>

          </View>

          <View style={styles.bottomSpace} />

        </ScrollView>

      </View>
    </SafeAreaView>
  );
};

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  scrollContent: {
    paddingBottom: 30,
  },

  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    height: 78,

    paddingHorizontal: 20,
    paddingTop: 50,

    backgroundColor: '#F7F9FC',

    flexDirection: 'row',
    alignItems: 'center',

    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F5',
  },

  backButton: {
    width: 32,
    height: 32,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 8,
  },

  backIcon: {
    width: 22,
    height: 22,
  },

  headerTitle: {
    color: '#142F42',

    fontSize: 18,
    fontWeight: '700',
  },

  // ==========================================================
  // PROFILE CARD
  // ==========================================================

  profileCard: {
    marginHorizontal: 20,
    marginTop: 18,

    padding: 14,

    backgroundColor: '#FFFFFF',

    borderRadius: 14,

    borderWidth: 1,
    borderColor: '#F0F2F5',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.03,
    shadowRadius: 6,

    elevation: 1,
  },

  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileImage: {
    width: 84,
    height: 84,

    borderRadius: 42,

    backgroundColor: '#E8EEF2',
  },

  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },

  profileName: {
    color: '#142F42',

    fontSize: 18,
    fontWeight: '800',

    marginBottom: 2,
  },

  nim: {
    color: '#31769A',

    fontSize: 13,
    fontWeight: '600',

    marginBottom: 1,
  },

  studyProgram: {
    color: '#59636D',

    fontSize: 12,

    marginBottom: 6,
  },

  profileTags: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  blueTag: {
    backgroundColor: '#DCEFFC',

    paddingHorizontal: 9,
    paddingVertical: 4,

    borderRadius: 12,

    marginRight: 5,
  },

  blueTagText: {
    color: '#205A7C',

    fontSize: 11,
    fontWeight: '700',
  },

  verificationTag: {
    alignSelf: 'flex-start',

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#DCEFFC',

    paddingHorizontal: 9,
    paddingVertical: 5,

    borderRadius: 13,

    marginTop: 12,
  },

  verificationText: {
    color: '#31769A',

    fontSize: 11,
    fontWeight: '600',

    marginLeft: 4,
  },

  achievementTag: {
    alignSelf: 'flex-start',

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#DCEFFC',

    paddingHorizontal: 9,
    paddingVertical: 5,

    borderRadius: 13,

    marginTop: 6,
  },

  achievementText: {
    color: '#59636D',

    fontSize: 11,
    fontWeight: '600',

    marginLeft: 4,
  },

  smallIcon: {
    width: 14,
    height: 14,
  },

  // ==========================================================
  // INFO BOX
  // ==========================================================

  infoRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },

  infoBox: {
    flex: 1,

    minHeight: 54,

    paddingHorizontal: 8,

    backgroundColor: '#EAF4FD',

    borderRadius: 10,

    flexDirection: 'row',
    alignItems: 'center',
  },

  infoIconBox: {
    width: 34,
    height: 34,

    borderRadius: 8,

    backgroundColor: '#D6EBFA',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 7,
  },

  infoIcon: {
    width: 19,
    height: 19,
  },

  infoTextContainer: {
    flex: 1,
  },

  infoLabel: {
    color: '#59636D',

    fontSize: 10,
    fontWeight: '600',
  },

  infoValue: {
    color: '#142F42',

    fontSize: 13,
    fontWeight: '800',

    marginTop: 1,
  },

  // ==========================================================
  // TABS
  // ==========================================================

  tabContainer: {
    marginHorizontal: 20,
    marginTop: 14,

    padding: 4,

    backgroundColor: '#DDEDFB',

    borderRadius: 11,

    flexDirection: 'row',
  },

  tab: {
    flex: 1,

    height: 42,

    borderRadius: 9,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeTab: {
    backgroundColor: '#FFFFFF',
  },

  tabIcon: {
    width: 17,
    height: 17,

    marginRight: 5,
  },

  activeTabText: {
    color: '#173B57',

    fontSize: 13,
    fontWeight: '700',
  },

  tabText: {
    color: '#59636D',

    fontSize: 13,
    fontWeight: '600',
  },

  // ==========================================================
  // SECTION
  // ==========================================================

  sectionHeader: {
    marginHorizontal: 20,
    marginTop: 18,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    color: '#142F42',

    fontSize: 18,
    fontWeight: '800',
  },

  sectionSubtitle: {
    color: '#59636D',

    fontSize: 12,

    marginTop: 2,
  },

  projectCount: {
    backgroundColor: '#DCEFFC',

    paddingHorizontal: 11,
    paddingVertical: 6,

    borderRadius: 14,
  },

  projectCountText: {
    color: '#31769A',

    fontSize: 11,
    fontWeight: '700',
  },

  // ==========================================================
  // PROJECT CARD
  // ==========================================================

  projectCard: {
    marginHorizontal: 20,
    marginTop: 16,

    backgroundColor: '#FFFFFF',

    borderRadius: 12,

    borderWidth: 1,
    borderColor: '#F0F2F5',

    overflow: 'hidden',
  },

  projectImageContainer: {
    height: 154,

    position: 'relative',
  },

  projectImage: {
    width: '100%',
    height: '100%',
  },

  projectCategory: {
    position: 'absolute',

    left: 10,
    top: 10,

    backgroundColor: '#173B57',

    paddingHorizontal: 9,
    paddingVertical: 5,

    borderRadius: 12,
  },

  projectCategoryText: {
    color: '#FFFFFF',

    fontSize: 10,
    fontWeight: '700',
  },

  liveBadge: {
    position: 'absolute',

    right: 10,
    top: 10,

    backgroundColor: '#FFFFFF',

    paddingHorizontal: 8,
    paddingVertical: 5,

    borderRadius: 12,

    flexDirection: 'row',
    alignItems: 'center',
  },

  factoryBadge: {
    position: 'absolute',

    right: 10,
    top: 10,

    backgroundColor: '#DCEFFC',

    paddingHorizontal: 8,
    paddingVertical: 5,

    borderRadius: 12,

    flexDirection: 'row',
    alignItems: 'center',
  },

  liveDot: {
    width: 6,
    height: 6,

    borderRadius: 3,

    backgroundColor: '#35A86B',

    marginRight: 4,
  },

  liveText: {
    color: '#31769A',

    fontSize: 10,
    fontWeight: '700',
  },

  projectTitle: {
    color: '#142F42',

    fontSize: 17,
    fontWeight: '800',

    lineHeight: 22,

    marginHorizontal: 12,
    marginTop: 10,
  },

  projectDescription: {
    color: '#59636D',

    fontSize: 12,

    lineHeight: 17,

    marginHorizontal: 12,
    marginTop: 4,
  },

  // ==========================================================
  // TECH
  // ==========================================================

  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    marginHorizontal: 12,
    marginTop: 9,
  },

  techTag: {
    backgroundColor: '#DCEFFC',

    paddingHorizontal: 8,
    paddingVertical: 4,

    borderRadius: 6,

    marginRight: 5,
    marginBottom: 5,
  },

  techText: {
    color: '#173B57',

    fontSize: 10,
    fontWeight: '700',
  },

  // ==========================================================
  // PROJECT FOOTER
  // ==========================================================

  projectFooter: {
    minHeight: 58,

    marginTop: 8,
    marginBottom: 0,

    paddingHorizontal: 10,

    backgroundColor: '#EAF4FD',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  projectClient: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },

  footerIcon: {
    width: 16,
    height: 16,

    marginRight: 5,
  },

  footerText: {
    color: '#59636D',

    fontSize: 11,
    fontWeight: '600',
  },

  projectActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  githubButton: {
    height: 42,

    paddingHorizontal: 12,

    borderRadius: 9,

    backgroundColor: '#D6EBFA',

    flexDirection: 'row',
    alignItems: 'center',

    marginRight: 6,
  },

  githubText: {
    color: '#173B57',

    fontSize: 12,
    fontWeight: '700',

    marginLeft: 5,
  },

  visitButton: {
    height: 42,

    paddingHorizontal: 12,

    borderRadius: 9,

    backgroundColor: '#173B57',

    flexDirection: 'row',
    alignItems: 'center',
  },

  visitText: {
    color: '#FFFFFF',

    fontSize: 12,
    fontWeight: '700',

    marginLeft: 5,
  },

  actionIcon: {
    width: 15,
    height: 15,
  },

  actionIconWhite: {
    width: 15,
    height: 15,

    tintColor: '#FFFFFF',
  },

  detailButton: {
    height: 42,

    paddingHorizontal: 12,

    borderRadius: 9,

    backgroundColor: '#D6EBFA',

    flexDirection: 'row',
    alignItems: 'center',
  },

  detailIcon: {
    width: 16,
    height: 16,

    marginRight: 5,
  },

  detailText: {
    color: '#173B57',

    fontSize: 12,
    fontWeight: '700',
  },

  bottomSpace: {
    height: 20,
  },

});

export default DetailProfileKandidatTalenta;