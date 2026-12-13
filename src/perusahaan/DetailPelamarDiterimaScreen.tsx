import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';

/* =========================================================
   SCREEN
========================================================= */

const {width: SCREEN_WIDTH} = Dimensions.get('window');

/* =========================================================
   ASSETS
   Semua icon/logo bisa lo ganti dari folder assets
========================================================= */

// AVATAR
const avaBagusPratama = require('../assets/kandidat/avaBagusPratama.png');

// HEADER
const iconBack = require('../assets/perusahaan/iconBack.png');

// STATUS & GENERAL
const iconStatus = require('../assets/perusahaan/iconStatus.png');
const iconVerified = require('../assets/perusahaan/iconVerified.png');
const iconDownload1 = require('../assets/perusahaan/iconDownload1.png');

// LOWONGAN
const iconLowonganCode =
  require('../assets/perusahaan/iconLowonganCode.png');

// TAB
const iconCurriculumVitae =
  require('../assets/perusahaan/iconCurriculumVitae.png');

const iconPortfolio =
  require('../assets/perusahaan/iconPortfolio.png');

const iconTranscript =
  require('../assets/perusahaan/iconTranscript.png');

// CV / FILE
const iconPdf =
  require('../assets/perusahaan/iconPdf.png');

const iconExpand =
  require('../assets/perusahaan/iconExpand.png');

// DOKUMEN
const iconDocumentTranscript =
  require('../assets/perusahaan/iconDocumentTranscript.png');

const iconLink =
  require('../assets/perusahaan/iconLink.png');

const iconRecommendation =
  require('../assets/perusahaan/iconRecommendation.png');

const iconChecklist =
  require('../assets/perusahaan/iconChecklist.png');

const iconEye =
  require('../assets/perusahaan/iconEye.png');

const iconExternal =
  require('../assets/perusahaan/iconExternal.png');

// CATATAN HRD
const iconNote =
  require('../assets/perusahaan/iconNote.png');

// CHAT
const iconChat =
  require('../assets/perusahaan/iconChat.png');

// KMIPN
const iconKMIPN =
  require('../assets/perusahaan/iconKMIPN.png');


/* =========================================================
   COMPONENT
========================================================= */

import { applicationsApi } from '../services/applications.api';

const DetailPelamarDiterimaScreen = ({navigation, route}: any) => {
  const applicationId = route?.params?.applicationId;
  const [detail, setDetail] = useState<any>(route?.params?.detail || null);

  useEffect(() => {
    if (!applicationId) return;
    let mounted = true;
    applicationsApi
      .detail(applicationId)
      .then(res => {
        if (mounted && res?.data) setDetail(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [applicationId]);

  return (
    <SafeAreaView style={styles.safeArea}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7F9FC"
      />

      <View style={styles.container}>

        {/* =====================================================
            HEADER
        ===================================================== */}

        <View style={styles.header}>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => navigation.goBack()}>

            <Image
              source={iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />

          </TouchableOpacity>

          <View style={styles.headerTextContainer}>

            <Text style={styles.headerTitle}>
              Notifikasi
            </Text>

            <Text style={styles.headerSubtitle}>
              POLAR Perusahaan
            </Text>

          </View>

        </View>


        {/* =====================================================
            MAIN SCROLL
        ===================================================== */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>

          {/* ===================================================
              STATUS
          =================================================== */}

          <View style={styles.statusRow}>

            <View style={styles.statusBadge}>

              <Image
                source={iconStatus}
                style={styles.statusIcon}
                resizeMode="contain"
              />

              <Text style={styles.statusText}>
                Status: Diterima • Siap Magang
              </Text>

            </View>


            <View style={styles.validBadge}>

              <Image
                source={iconVerified}
                style={styles.validIcon}
                resizeMode="contain"
              />

              <Text style={styles.validText}>
                SHA-256 Valid
              </Text>

            </View>


            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.downloadCircle}>

              <Image
                source={iconDownload1}
                style={styles.downloadCircleIcon}
                resizeMode="contain"
              />

            </TouchableOpacity>

          </View>


          {/* ===================================================
              PROFILE CARD
          =================================================== */}

          <View style={styles.profileCard}>

            <View style={styles.profileTop}>

              <Image
                source={detail?.profile_photo ? { uri: detail.profile_photo } : avaBagusPratama}
                style={styles.avatar}
                resizeMode="cover"
              />

              <View style={styles.profileInfo}>

                <View style={styles.nameRow}>

                  <Text style={styles.name}>
                    {detail?.student_name || detail?.name || 'Pelamar Diterima'}
                  </Text>

                  <View style={styles.nimBadge}>

                    <Text style={styles.nimText}>
                      {detail?.student_number ? `NIM ${detail.student_number}` : 'ACCEPTED'}
                    </Text>

                  </View>

                </View>


                <Text style={styles.profileDetail}>
                  {detail?.student_major || detail?.study_program || '-'}
                  {detail?.student_semester ? ` • Smt ${detail.student_semester}` : ''}
                </Text>


                <Text style={styles.campus}>
                  {detail?.job_title || 'Politeknik Negeri Lampung (Polinela)'}
                </Text>

              </View>

            </View>


            {/* BADGES */}

            <View style={styles.badgeRow}>

              <View style={styles.acceptBadge}>

                <Text style={styles.acceptIcon}>
                  ✓
                </Text>

                <Text style={styles.acceptText}>
                  Lolos Seleksi & Diterima
                </Text>

              </View>


              <View style={styles.ipkBadge}>

                <Text style={styles.ipkIcon}>
                  ✦
                </Text>

                <Text style={styles.ipkText}>
                  {detail?.student_gpa ? `IPK: ${detail.student_gpa}` : 'Terverifikasi'}
                </Text>

              </View>

            </View>


            <View style={styles.mbkmBadge}>

              <Text style={styles.mbkmIcon}>
                ⚡
              </Text>

              <Text style={styles.mbkmText}>
                MBKM 20 SKS Siap
              </Text>

            </View>


            {/* POSITION */}

            <View style={styles.positionBox}>

              <View style={styles.positionIconBox}>

                <Image
                  source={iconLowonganCode}
                  style={styles.positionIcon}
                  resizeMode="contain"
                />

              </View>


              <View style={styles.positionInfo}>

                <Text style={styles.positionLabel}>
                  Melamar Posisi:
                </Text>

                <Text
                  style={styles.positionTitle}
                  numberOfLines={1}>

                  {detail?.job_title || 'Posisi Lowongan'}

                </Text>

              </View>


              <View style={styles.pddiktiBadge}>

                <Text style={styles.pddiktiCheck}>
                  ✓
                </Text>

                <Text style={styles.pddiktiText}>
                  Valid PDDIKTI
                </Text>

              </View>

            </View>

          </View>


          {/* ===================================================
              TABS
          =================================================== */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabScroll}
            contentContainerStyle={styles.tabContainer}>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.tabActive}>

              <Image
                source={iconCurriculumVitae}
                style={styles.tabIcon}
                resizeMode="contain"
              />

              <Text style={styles.tabActiveText}>
                Curriculum Vitae
              </Text>

              <View style={styles.tabDot} />

            </TouchableOpacity>


            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.tabInactive}>

              <Image
                source={iconPortfolio}
                style={styles.tabInactiveIcon}
                resizeMode="contain"
              />

              <Text style={styles.tabInactiveText}>
                Portofolio (5)
              </Text>

            </TouchableOpacity>


            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.tabInactive}>

              <Image
                source={iconTranscript}
                style={styles.tabInactiveIcon}
                resizeMode="contain"
              />

              <Text style={styles.tabInactiveText}>
                Transkrip
              </Text>

            </TouchableOpacity>

          </ScrollView>


          {/* ===================================================
              CV CARD
          =================================================== */}

          <View style={styles.cvCard}>

            {/* FILE HEADER */}

            <View style={styles.pdfRow}>

              <View style={styles.pdfIconBox}>

                <Image
                  source={iconPdf}
                  style={styles.pdfIcon}
                  resizeMode="contain"
                />

              </View>


              <View style={styles.pdfInfo}>

                <Text
                  style={styles.pdfName}
                  numberOfLines={1}>

                  CV_Bagus_Pratama_Frontend_TRPL.pdf

                </Text>

                <Text style={styles.pdfDetail}>
                  2.4 MB • Diunggah 10 menit lalu
                </Text>

              </View>

            </View>


            {/* FILE ACTION */}

            <View style={styles.pdfActionRow}>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.fullscreenButton}>

                <Image
                  source={iconExpand}
                  style={styles.fullscreenIcon}
                  resizeMode="contain"
                />

              </TouchableOpacity>


              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.downloadButton}>

                <Image
                  source={iconDownload1}
                  style={styles.downloadButtonIcon}
                  resizeMode="contain"
                />

                <Text style={styles.downloadButtonText}>
                  Unduh
                </Text>

              </TouchableOpacity>

            </View>


            {/* =================================================
                CV PREVIEW
            ================================================= */}

            <View style={styles.cvPreview}>

              <View style={styles.cvHeaderRow}>

                <View style={styles.cvMainInfo}>

                  <Text style={styles.cvName}>
                    {(detail?.student_name || detail?.name || 'Pelamar Diterima').toUpperCase()}
                  </Text>

                  <Text style={styles.cvJob}>
                    {detail?.job_title || 'Kandidat Diterima'}
                  </Text>

                  <Text style={styles.cvJob}>
                    {detail?.student_major || detail?.study_program || 'Politeknik Negeri Lampung'}
                  </Text>

                  <View style={styles.locationGithubRow}>

                    <View style={styles.locationContainer}>

                      <Text style={styles.cvLocation}>
                        Bandar
                      </Text>

                      <Text style={styles.cvLocation}>
                        Lampung, Indonesia
                      </Text>

                    </View>

                    <Text style={styles.githubText}>
                      • github.com/baguspratama
                    </Text>

                  </View>

                </View>


                <View style={styles.initialBadge}>

                  <Text style={styles.initialText}>
                    BP
                  </Text>

                </View>

              </View>


              {/* =================================================
                  SKILLS
              ================================================= */}

              <Text style={styles.sectionBlueTitle}>
                KEAHLIAN UTAMA & ALAT
              </Text>


              <View style={styles.skillRow}>

                <View style={styles.skill}>
                  <Text style={styles.skillText}>
                    React.js
                  </Text>
                </View>

                <View style={styles.skill}>
                  <Text style={styles.skillText}>
                    Tailwind CSS
                  </Text>
                </View>

                <View style={styles.skill}>
                  <Text style={styles.skillText}>
                    TypeScript
                  </Text>
                </View>

              </View>


              <View style={styles.skillRow}>

                <View style={styles.skill}>
                  <Text style={styles.skillText}>
                    Next.js 14
                  </Text>
                </View>

                <View style={styles.skill}>
                  <Text style={styles.skillText}>
                    REST API Integration
                  </Text>
                </View>

                <View style={styles.skill}>
                  <Text style={styles.skillText}>
                    Git & GitHub
                  </Text>
                </View>

              </View>


              <View style={styles.skillRow}>

                <View style={styles.skill}>
                  <Text style={styles.skillText}>
                    Figma to Code
                  </Text>
                </View>

              </View>


              {/* =================================================
                  PROJECT
              ================================================= */}

              <Text style={styles.sectionBlueTitle}>
                PENGALAMAN PROYEK UNGGULAN
              </Text>


              <View style={styles.projectCard}>

                <View style={styles.projectHeader}>

                  <Text style={styles.projectTitle}>
                    Platform E-Commerce Kopi
                    {'\n'}
                    Krakatau Tefactory
                  </Text>

                  <Text style={styles.projectYear}>
                    2024 •{'\n'}
                    Polinela
                  </Text>

                </View>


                <Text style={styles.projectDescription}>
                  Mengembangkan UI katalog produk dan
                  checkout responsif menggunakan React &
                  Tailwind CSS untuk Teaching Factory Polinela.
                  Meningkatkan kecepatan loading 42%.
                </Text>

              </View>


              <View style={styles.projectCard}>

                <View style={styles.projectHeader}>

                  <Text style={styles.projectTitle}>
                    Sistem Informasi Rekam Medis
                    {'\n'}
                    Klinik Kampus
                  </Text>

                  <Text style={styles.projectYear}>
                    2023 •{'\n'}
                    Proyek Tim
                  </Text>

                </View>


                <Text style={styles.projectDescription}>
                  Merancang arsitektur komponen frontend
                  berbasis role akses dokter, perawat, dan staf
                  farmasi dengan integrasi token JWT aman.
                </Text>

              </View>


              {/* =================================================
                  EDUCATION
              ================================================= */}

              <Text style={styles.sectionBlueTitle}>
                PENDIDIKAN & PRESTASI VOKASI
              </Text>


              <View style={styles.educationCard}>

                <Image
                  source={iconKMIPN}
                  style={styles.trophy}
                  resizeMode="contain"
                />

                <View style={styles.educationInfo}>

                  <Text style={styles.educationTitle}>
                    Finalis KMIPN V 2023 - Kategori
                    {'\n'}
                    Pengembangan Web
                  </Text>

                  <Text style={styles.educationDescription}>
                    Kompetisi Mahasiswa Informatika Politeknik
                    Nasional se-Indonesia
                  </Text>

                </View>

              </View>

            </View>


            {/* =================================================
                PAGINATION
            ================================================= */}

            <View style={styles.pagination}>

              <Text style={styles.pageText}>
                Halaman 1 dari 2
              </Text>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.pageButton}>

                <Text style={styles.pageButtonText}>
                  ‹
                </Text>

              </TouchableOpacity>


              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.pageButtonActive}>

                <Text style={styles.pageButtonTextActive}>
                  ›
                </Text>

              </TouchableOpacity>

            </View>

          </View>


          {/* ===================================================
              DOKUMEN PELENGKAP
          =================================================== */}

          <View style={styles.documentsSection}>

            <View style={styles.documentsHeader}>

              <Text style={styles.documentsTitle}>
                Dokumen Pelengkap
                {'\n'}
                Terverifikasi
              </Text>

              <View style={styles.documentsCountContainer}>

                <Text style={styles.documentsCount}>
                  4 Terverifikasi
                </Text>

                <Text style={styles.documentsCampus}>
                  Polinela
                </Text>

              </View>

            </View>


            {/* DOCUMENT 1 */}

            <View style={styles.documentCard}>

              <View style={styles.documentIconBox}>

                <Image
                  source={iconDocumentTranscript}
                  style={styles.documentIcon}
                  resizeMode="contain"
                />

              </View>


              <View style={styles.documentInfo}>

                <View style={styles.documentTitleRow}>

                  <Text
                    style={styles.documentTitle}
                    numberOfLines={1}>

                    Transkrip Nilai Semester 1-6 Resmi

                  </Text>

                  <Image
                    source={iconVerified}
                    style={styles.documentVerified}
                    resizeMode="contain"
                  />

                </View>

                <Text style={styles.documentDescription}>
                  {detail?.student_gpa ? `IPK Kumulatif ${detail.student_gpa}` : 'Tervalidasi Sistem POLAR'}
                </Text>

              </View>


              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.documentAction}>

                <Image
                  source={iconEye}
                  style={styles.documentActionIcon}
                  resizeMode="contain"
                />

              </TouchableOpacity>

            </View>


            {/* DOCUMENT 2 */}

            <View style={styles.documentCard}>

              <View style={styles.documentIconBox}>

                <Image
                  source={iconLink}
                  style={styles.documentIcon}
                  resizeMode="contain"
                />

              </View>


              <View style={styles.documentInfo}>

                <Text
                  style={styles.documentTitle}
                  numberOfLines={1}>

                  Live Demo & Repositori Proyek

                </Text>

                <Text
                  style={styles.documentDescription}
                  numberOfLines={1}>

                  vercel.app/bagus-showcase • GitHub Aktif

                </Text>

              </View>


              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.documentAction}>

                <Image
                  source={iconExternal}
                  style={styles.documentActionIcon}
                  resizeMode="contain"
                />

              </TouchableOpacity>

            </View>


            {/* DOCUMENT 3 */}

            <View style={styles.documentCard}>

              <View style={styles.documentIconBox}>

                <Image
                  source={iconRecommendation}
                  style={styles.documentIcon}
                  resizeMode="contain"
                />

              </View>


              <View style={styles.documentInfo}>

                <View style={styles.documentTitleRow}>

                  <Text
                    style={styles.documentTitle}
                    numberOfLines={1}>

                    Surat Rekomendasi DPL Magang

                  </Text>

                  <Image
                    source={iconVerified}
                    style={styles.documentVerified}
                    resizeMode="contain"
                  />

                </View>

                <Text
                  style={styles.documentDescription}
                  numberOfLines={1}>

                  Ditandatangani Dr. Hendra, S.Kom., M.T.

                </Text>

              </View>


              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.documentAction}>

                <Image
                  source={iconEye}
                  style={styles.documentActionIcon}
                  resizeMode="contain"
                />

              </TouchableOpacity>

            </View>


            {/* DOCUMENT 4 */}

            <View style={styles.documentCard}>

              <View style={styles.documentIconBox}>

                <Image
                  source={iconChecklist}
                  style={styles.documentIcon}
                  resizeMode="contain"
                />

              </View>


              <View style={styles.documentInfo}>

                <Text
                  style={styles.documentTitle}
                  numberOfLines={1}>

                  Pakta Kesiapan Magang Penuh (6 Bulan)

                </Text>

                <Text style={styles.documentDescription}>
                  Konversi MBKM Vokasi 20 SKS Disetujui
                </Text>

                <Text style={styles.documentDescription}>
                  Jurusan TI
                </Text>

              </View>


              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.documentAction}>

                <Image
                  source={iconEye}
                  style={styles.documentActionIcon}
                  resizeMode="contain"
                />

              </TouchableOpacity>

            </View>

          </View>


          {/* ===================================================
              CATATAN HRD
          =================================================== */}

          <View style={styles.noteCard}>

            <View style={styles.noteHeader}>

              <View style={styles.noteTitleRow}>

                <Image
                  source={iconNote}
                  style={styles.noteIcon}
                  resizeMode="contain"
                />

                <Text style={styles.noteTitle}>
                  Catatan Internal Rekruter
                  {'\n'}
                  (HRD)
                </Text>

              </View>


              <View style={styles.savedContainer}>

                <Text style={styles.savedText}>
                  Tersimpan
                </Text>

                <Text style={styles.savedText}>
                  otomatis
                </Text>

              </View>

            </View>


            <View style={styles.noteContent}>

              <Text style={styles.noteText}>
                Portfolio React & Tailwind sangat relevan dengan
                stack proyek ERP web kita. Nilai algoritma TRPL bagus
                (IPK 3.82). Rekomendasikan wawancara teknis 30
                menit.
              </Text>

            </View>


            <View style={styles.noteFooter}>

              <View style={styles.noteTags}>

                <View style={styles.noteTag}>

                  <Text style={styles.noteTagText}>
                    + Prioritas Kuat
                  </Text>

                </View>


                <View style={styles.noteTag}>

                  <Text style={styles.noteTagText}>
                    + Tes Koding
                  </Text>

                </View>

              </View>


              <Text style={styles.draftText}>
                ☁ Draft Tersimpan
              </Text>

            </View>

          </View>


          {/* BOTTOM SPACE */}

          <View style={styles.bottomSpace} />

        </ScrollView>


        {/* =====================================================
            BOTTOM CHAT
        ===================================================== */}

        <View style={styles.bottomAction}>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.chatButton}
            onPress={() =>
              navigation.navigate('ChatDetail', {
                nama: 'Bagus Pratama',
              })
            }>

            <Image
              source={iconChat}
              style={styles.chatIcon}
              resizeMode="contain"
            />

            <Text style={styles.chatButtonText}>
              Chat Mahasiswa
            </Text>

          </TouchableOpacity>

        </View>

      </View>

    </SafeAreaView>
  );
};


/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },


  /* =======================================================
     HEADER
  ======================================================= */

  header: {
    height: 112,
    paddingHorizontal: 20,
    paddingTop: 34,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    borderBottomWidth: 1,
    borderBottomColor: '#DDE5EA',
  },

  backButton: {
    width: 38,
    height: 45,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 6,
  },

  backIcon: {
    width: 25,
    height: 25,
  },

  headerTextContainer: {
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#142F42',
  },

  headerSubtitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#31769A',
    marginTop: 2,
  },


  /* =======================================================
     CONTENT
  ======================================================= */

  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 9,
    paddingBottom: 20,
  },


  /* =======================================================
     STATUS
  ======================================================= */

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
    gap: 5,
  },

  statusBadge: {
    minHeight: 34,
    paddingHorizontal: 9,
    borderRadius: 18,
    backgroundColor: '#E5F5F3',
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },

  statusIcon: {
    width: 17,
    height: 17,
    marginRight: 5,
  },

  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#174E5A',
  },

  validBadge: {
    minHeight: 34,
    paddingHorizontal: 9,
    borderRadius: 18,
    backgroundColor: '#E7F1FA',
    flexDirection: 'row',
    alignItems: 'center',
  },

  validIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

  validText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#17445A',
  },

  downloadCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E7F1FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  downloadCircleIcon: {
    width: 17,
    height: 17,
  },


  /* =======================================================
     PROFILE
  ======================================================= */

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E5EBEF',
    padding: 13,
    marginBottom: 11,
  },

  profileTop: {
    flexDirection: 'row',
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 11,
    backgroundColor: '#DCE7EC',
  },

  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172F41',
    marginRight: 7,
  },

  nimBadge: {
    backgroundColor: '#DDEDF8',
    borderRadius: 13,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  nimText: {
    color: '#347092',
    fontSize: 11,
    fontWeight: '700',
  },

  profileDetail: {
    color: '#5E666C',
    fontSize: 13,
    marginTop: 4,
  },

  campus: {
    color: '#26739A',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 3,
  },


  /* =======================================================
     BADGES
  ======================================================= */

  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 7,
  },

  acceptBadge: {
    minHeight: 27,
    paddingHorizontal: 9,
    borderRadius: 14,
    backgroundColor: '#A9E2F8',
    flexDirection: 'row',
    alignItems: 'center',
  },

  acceptIcon: {
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: '#176277',
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '800',
    marginRight: 5,
    lineHeight: 17,
  },

  acceptText: {
    color: '#174C63',
    fontSize: 11,
    fontWeight: '700',
  },

  ipkBadge: {
    minHeight: 27,
    paddingHorizontal: 9,
    borderRadius: 14,
    backgroundColor: '#E4F0FA',
    flexDirection: 'row',
    alignItems: 'center',
  },

  ipkIcon: {
    fontSize: 13,
    color: '#1B5B78',
    marginRight: 4,
  },

  ipkText: {
    color: '#315F78',
    fontSize: 11,
    fontWeight: '700',
  },

  mbkmBadge: {
    alignSelf: 'flex-start',
    minHeight: 27,
    paddingHorizontal: 9,
    borderRadius: 14,
    backgroundColor: '#DDEFFC',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  mbkmIcon: {
    fontSize: 13,
    color: '#1D5C76',
    marginRight: 4,
  },

  mbkmText: {
    color: '#285E78',
    fontSize: 11,
    fontWeight: '700',
  },


  /* =======================================================
     POSITION
  ======================================================= */

  positionBox: {
    marginTop: 10,
    backgroundColor: '#EAF4FC',
    borderRadius: 11,
    padding: 11,
    flexDirection: 'row',
    alignItems: 'center',
  },

  positionIconBox: {
    width: 38,
    height: 38,
    borderRadius: 9,
    backgroundColor: '#174663',
    alignItems: 'center',
    justifyContent: 'center',
  },

  positionIcon: {
    width: 20,
    height: 20,
  },

  positionInfo: {
    flex: 1,
    marginLeft: 9,
  },

  positionLabel: {
    color: '#2C6C8C',
    fontSize: 11,
    fontWeight: '600',
  },

  positionTitle: {
    color: '#142F42',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },

  pddiktiBadge: {
    minHeight: 29,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: '#D9EAF7',
    flexDirection: 'row',
    alignItems: 'center',
  },

  pddiktiCheck: {
    color: '#174D63',
    fontSize: 12,
    marginRight: 4,
  },

  pddiktiText: {
    color: '#315B72',
    fontSize: 11,
    fontWeight: '700',
  },


  /* =======================================================
     TABS
  ======================================================= */

  tabScroll: {
    marginHorizontal: -25,
    marginBottom: 9,
  },

  tabContainer: {
    paddingHorizontal: 25,
    gap: 8,
  },

  tabActive: {
    height: 39,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: '#00334E',
    flexDirection: 'row',
    alignItems: 'center',
  },

  tabIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
    marginRight: 5,
  },

  tabActiveText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  tabDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#A8E3F8',
    marginLeft: 6,
  },

  tabInactive: {
    height: 39,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  tabInactiveIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

  tabInactiveText: {
    color: '#4B5054',
    fontSize: 12,
    fontWeight: '500',
  },


  /* =======================================================
     CV CARD
  ======================================================= */

  cvCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E5EBEF',
    overflow: 'hidden',
  },

  pdfRow: {
    backgroundColor: '#E9F3FD',
    paddingHorizontal: 12,
    paddingTop: 13,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  pdfIconBox: {
    width: 30,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  pdfIcon: {
    width: 26,
    height: 26,
  },

  pdfInfo: {
    flex: 1,
  },

  pdfName: {
    color: '#203546',
    fontSize: 16,
    fontWeight: '800',
  },

  pdfDetail: {
    color: '#2B7094',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },

  pdfActionRow: {
    backgroundColor: '#E9F3FD',
    paddingHorizontal: 12,
    paddingBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
  },

  fullscreenButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#D5EAF9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 7,
  },

  fullscreenIcon: {
    width: 19,
    height: 19,
  },

  downloadButton: {
    height: 40,
    paddingHorizontal: 13,
    borderRadius: 8,
    backgroundColor: '#164965',
    flexDirection: 'row',
    alignItems: 'center',
  },

  downloadButtonIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

  downloadButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },


  /* =======================================================
     CV PREVIEW
  ======================================================= */

  cvPreview: {
    margin: 11,
    padding: 14,
    backgroundColor: '#EFF6FD',
    borderRadius: 11,
  },

  cvHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cvMainInfo: {
    flex: 1,
    paddingRight: 8,
  },

  cvName: {
    color: '#12334B',
    fontSize: 21,
    fontWeight: '900',
  },

  cvJob: {
    color: '#286487',
    fontSize: 15,
    lineHeight: 21,
  },

  locationGithubRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 3,
  },

  locationContainer: {
    flex: 1,
  },

  cvLocation: {
    color: '#5D646A',
    fontSize: 12,
    lineHeight: 18,
  },

  githubText: {
    color: '#5D646A',
    fontSize: 12,
    lineHeight: 18,
    flex: 1.5,
    marginLeft: 8,
  },

  initialBadge: {
    width: 45,
    height: 45,
    borderRadius: 9,
    backgroundColor: '#DCECF9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  initialText: {
    color: '#174664',
    fontSize: 19,
    fontWeight: '800',
  },


  /* =======================================================
     SKILLS
  ======================================================= */

  sectionBlueTitle: {
    color: '#286987',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.4,
    marginTop: 15,
    marginBottom: 8,
  },

  skillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 4,
  },

  skill: {
    backgroundColor: '#CFE7F8',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },

  skillText: {
    color: '#153C53',
    fontSize: 11,
    fontWeight: '600',
  },


  /* =======================================================
     PROJECT
  ======================================================= */

  projectCard: {
    backgroundColor: '#E1F0FC',
    borderRadius: 10,
    padding: 13,
    marginBottom: 9,
  },

  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  projectTitle: {
    flex: 1,
    color: '#173448',
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },

  projectYear: {
    color: '#286B8D',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'right',
    lineHeight: 16,
    marginLeft: 6,
  },

  projectDescription: {
    color: '#59636A',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 7,
  },


  /* =======================================================
     EDUCATION
  ======================================================= */

  educationCard: {
    backgroundColor: '#E9F3FD',
    borderRadius: 9,
    padding: 12,
    flexDirection: 'row',
  },

  trophy: {
    width: 28,
    height: 28,
    marginRight: 8,
  },

  educationInfo: {
    flex: 1,
  },

  educationTitle: {
    color: '#17364A',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },

  educationDescription: {
    color: '#5B656C',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
  },


  /* =======================================================
     PAGINATION
  ======================================================= */

  pagination: {
    height: 47,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  pageText: {
    color: '#4E555A',
    fontSize: 11,
    marginRight: 4,
  },

  pageButton: {
    width: 29,
    height: 29,
    borderRadius: 5,
    backgroundColor: '#E7F2FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageButtonActive: {
    width: 29,
    height: 29,
    borderRadius: 5,
    backgroundColor: '#D8ECFA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageButtonText: {
    color: '#9AA9B4',
    fontSize: 19,
  },

  pageButtonTextActive: {
    color: '#174D68',
    fontSize: 19,
    fontWeight: '700',
  },


  /* =======================================================
     DOKUMEN
  ======================================================= */

  documentsSection: {
    marginTop: 16,
  },

  documentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
    paddingHorizontal: 2,
  },

  documentsTitle: {
    color: '#172F41',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 23,
  },

  documentsCountContainer: {
    alignItems: 'flex-end',
    paddingTop: 2,
  },

  documentsCount: {
    color: '#2C7092',
    fontSize: 12,
    fontWeight: '700',
  },

  documentsCampus: {
    color: '#2C7092',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },


  documentCard: {
    minHeight: 73,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6EBEF',
    padding: 10,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  documentIconBox: {
    width: 47,
    height: 47,
    borderRadius: 10,
    backgroundColor: '#DDEFFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  documentIcon: {
    width: 24,
    height: 24,
  },

  documentInfo: {
    flex: 1,
    minWidth: 0,
  },

  documentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  documentTitle: {
    color: '#173448',
    fontSize: 15,
    fontWeight: '800',
    flexShrink: 1,
  },

  documentVerified: {
    width: 16,
    height: 16,
    marginLeft: 4,
  },

  documentDescription: {
    color: '#59636A',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },

  documentAction: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#E7F2FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 7,
  },

  documentActionIcon: {
    width: 21,
    height: 21,
  },


  /* =======================================================
     CATATAN HRD
  ======================================================= */

  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6EBEF',
    padding: 13,
    marginTop: 4,
  },

  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  noteTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },

  noteIcon: {
    width: 21,
    height: 21,
    marginRight: 7,
    marginTop: 1,
  },

  noteTitle: {
    color: '#173448',
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },

  savedContainer: {
    alignItems: 'flex-end',
  },

  savedText: {
    color: '#2C7092',
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
  },

  noteContent: {
    backgroundColor: '#EAF4FC',
    borderRadius: 9,
    padding: 11,
    marginTop: 11,
  },

  noteText: {
    color: '#344B5A',
    fontSize: 12,
    lineHeight: 18,
  },

  noteFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 9,
  },

  noteTags: {
    flexDirection: 'row',
    gap: 5,
  },

  noteTag: {
    backgroundColor: '#DDEFFC',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  noteTagText: {
    color: '#245B77',
    fontSize: 10,
    fontWeight: '700',
  },

  draftText: {
    color: '#2C7092',
    fontSize: 11,
    fontWeight: '600',
  },


  /* =======================================================
     BOTTOM
  ======================================================= */

  bottomSpace: {
    height: 95,
  },

  bottomAction: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4EAEE',
    paddingHorizontal: 25,
    paddingTop: 11,
    paddingBottom: 13,
  },

  chatButton: {
    height: 53,
    borderRadius: 16,
    backgroundColor: '#003B59',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  chatIcon: {
    width: 21,
    height: 21,
    marginRight: 8,
    tintColor: '#FFFFFF',
  },

  chatButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

});

export default DetailPelamarDiterimaScreen;