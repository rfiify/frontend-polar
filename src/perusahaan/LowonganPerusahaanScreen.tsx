import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { jobsApi } from '../services/jobs.api';

import PerusahaanNavbar from './PerusahaanNavbar';

/* ============================================================
  ASSETS
============================================================ */

const iconCompany = require('../assets/perusahaan/lowongan/iconCompany.png');
const iconVerified = require('../assets/perusahaan/lowongan/iconVerified.png');

const iconApplicant = require('../assets/perusahaan/lowongan/iconApplicant.png');
const iconVerification = require('../assets/perusahaan/lowongan/iconVerification.png');
const iconClock = require('../assets/perusahaan/lowongan/iconClock.png');
const iconCheck = require('../assets/perusahaan/iconCheck.png');
const iconSalary = require('../assets/perusahaan/iconSalary.png');
const iconLocation = require('../assets/perusahaan/iconLocation.png');
const iconPriority = require('../assets/perusahaan/iconPriority.png');
const iconBriefcase = require('../assets/perusahaan/iconBriefcase.png');

/* ============================================================
  ICON ASSETS
============================================================ */

const iconBack = require('../assets/perusahaan/lowongan/iconBack.png');
const iconSearch = require('../assets/perusahaan/iconSearch.png');
const iconMore = require('../assets/perusahaan/iconMore.png');

/*
  LOGO KHUSUS VERIFIKASI LOWONGAN 3
  Ganti nama file/path kalau nama asset lo berbeda.
*/
const iconVerification3 = require(
  '../assets/perusahaan/lowongan/iconVerification3.png',
);

/*
  LOGO KHUSUS TOMBOL CEK VALIDASI
  Ganti nama file/path kalau nama asset lo berbeda.
*/
const iconCekValidasi = require(
  '../assets/perusahaan/lowongan/iconCekValidasi.png',
);

/* ============================================================
  COMPONENT
============================================================ */

const LowonganPerusahaanScreen = ({ navigation }: any) => {
  const [jobs, setJobs] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'published' | 'draft' | 'closed'>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* ==========================================================
    BACKEND
    MENGUBAH TAMPILAN UI
  ========================================================== */

  const loadLowongan = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await jobsApi.myJobs();
      setJobs(Array.isArray(result?.data) ? result.data : []);
    } catch (err: any) {
      setError(err?.message || 'Gagal memuat lowongan');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLowongan();
    const unsub = navigation?.addListener?.('focus', loadLowongan);
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const getJobBucket = (job: any): 'published' | 'draft' | 'closed' => {
    const st = String(job?.status || '').toUpperCase();
    if (['CLOSED', 'ARCHIVED', 'COMPLETED'].includes(st)) return 'closed';
    if (
      ['DRAFT', 'PENDING', 'SUBMITTED', 'PENDING_REVIEW', 'UNDER_REVIEW', 'PENDING_VERIFICATION', 'PENDING_ADMIN', 'IN_REVIEW', 'REVISION_REQUESTED'].includes(st)
    ) {
      return 'draft';
    }
    return 'published';
  };

  const activeOrDraftJobs = jobs.filter(
    job => getJobBucket(job) !== 'closed',
  );

  const filteredJobs =
    activeFilter === 'all'
      ? activeOrDraftJobs
      : jobs.filter(job => getJobBucket(job) === activeFilter);

  /* ==========================================================
    RENDER
  ========================================================== */

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="dark-content"
        />

        <View style={styles.container}>
          <ActivityIndicator
            size="large"
            color="#34749A"
            style={styles.loader}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="dark-content"
        />

        <View style={styles.container}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* ====================================================
            HEADER
        ==================================================== */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}>
            <Image
              source={iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Lowongan</Text>

          <TouchableOpacity
            style={styles.searchButton}
            activeOpacity={0.7}>
            <Image
              source={iconSearch}
              style={styles.searchIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* ==================================================
              FILTER TABS
          ================================================== */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterContainer}>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setActiveFilter('all')}
              style={[
                styles.filterTab,
                activeFilter === 'all' && styles.filterTabActive,
              ]}>
              <Text style={activeFilter === 'all' ? styles.filterTextActive : styles.filterText}>
                Semua ({activeOrDraftJobs.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setActiveFilter('published')}
              style={[
                styles.filterTab,
                activeFilter === 'published' && styles.filterTabActive,
              ]}>
              <Text style={activeFilter === 'published' ? styles.filterTextActive : styles.filterText}>
                Aktif ({jobs.filter(job => getJobBucket(job) === 'published').length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setActiveFilter('draft')}
              style={[
                styles.filterTab,
                activeFilter === 'draft' && styles.filterTabActive,
              ]}>
              <Text style={activeFilter === 'draft' ? styles.filterTextActive : styles.filterText}>
                Review ({jobs.filter(job => getJobBucket(job) === 'draft').length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setActiveFilter('closed')}
              style={[
                styles.filterTab,
                activeFilter === 'closed' && styles.filterTabActive,
              ]}>
              <Text style={activeFilter === 'closed' ? styles.filterTextActive : styles.filterText}>
                Ditutup ({jobs.filter(job => getJobBucket(job) === 'closed').length})
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* ==================================================
              LOWONGAN
          ================================================== */}

          {filteredJobs.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateTitle}>Belum ada lowongan</Text>
              <Text style={styles.emptyStateText}>Lowongan yang Anda buat akan tampil di sini.</Text>
            </View>
          ) : filteredJobs.map((job: any) => {
            const bucket = getJobBucket(job);
            const status = bucket === 'closed'
              ? 'Ditutup'
              : bucket === 'draft'
                ? 'Menunggu Review'
                : 'Aktif Tayang';
            const salary = job.salary_min || job.salary_max
              ? `Rp ${Number(job.salary_min || 0).toLocaleString('id-ID')} - Rp ${Number(job.salary_max || 0).toLocaleString('id-ID')}`
              : 'Gaji tidak dicantumkan';

            const resolvedJobId = job.id_job || job.id;
            return (
              <JobCard
                key={String(resolvedJobId)}
                jobId={resolvedJobId}
                status={status}
                statusType={String(job.status || '').toLowerCase() === 'draft' ? 'review' : 'active'}
                partner={job.category_name || job.category || 'Lowongan Perusahaan'}
                title={job.title}
                subtitle={job.job_type || undefined}
                salary={salary}
                applicants={`${Number(job.applicants_count ?? job.total_applicants ?? 0)} Pelamar`}
                deadline={job.deadline ? `Batas: ${new Date(job.deadline).toLocaleDateString('id-ID')}` : undefined}
                navigation={navigation}
                onPress={() => navigation.navigate('DetailLowongan', { jobId: resolvedJobId })}
              />
            );
          })}

          {/* ==================================================
              LOWONGAN 4 - REVIEW KAMPUS
          ================================================== */}

          <View style={styles.bottomSpace} />
        </ScrollView>

        {/* ====================================================
            BOTTOM NAVIGATION
        ==================================================== */}

        <PerusahaanNavbar
          navigation={navigation}
          activeScreen="LowonganPerusahaan"
        />
      </View>
    </SafeAreaView>
  );
};

/* ============================================================
  JOB CARD COMPONENT
============================================================ */

type JobCardProps = {
  jobId?: number | string;
  status: string;
  statusType?: 'active' | 'review';
  partner: string;
  title: string;
  subtitle?: string;
  salary: string;
  applicants: string;
  candidate?: string;
  verification?: string;
  verificationType?: 'normal' | 'third';
  deadline?: string;
  remaining?: string;
  manageCount?: string;
  navigation?: any;
  onPress?: () => void;
};

const JobCard = ({
  jobId,
  status,
  statusType = 'active',
  partner,
  title,
  subtitle,
  salary,
  applicants,
  candidate,
  verification,
  verificationType = 'normal',
  deadline,
  remaining,
  manageCount,
  navigation,
  onPress,
}: JobCardProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.95}
      style={styles.jobCard}
      onPress={onPress}
      disabled={!onPress}>

      <View style={styles.jobTopRow}>
        <View style={styles.badgeGroup}>
          <View style={styles.activeBadge}>
            <View style={styles.activeDot} />

            <Text style={styles.activeBadgeText}>
              {status}
            </Text>
          </View>

          <View style={styles.partnerBadge}>
            {partner === 'Mitra Polinela' && (
              <Image
                source={iconVerified}
                style={styles.partnerIcon}
                resizeMode="contain"
              />
            )}

            <Text style={styles.partnerText}>
              {partner}
            </Text>
          </View>
        </View>

        {/* MORE ICON DIPERKECIL */}
        <Image
          source={iconMore}
          style={styles.moreIcon}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.jobTitle}>
        {title}
      </Text>

      {subtitle && (
        <View style={styles.subtitleRow}>
          <Image
            source={iconBriefcase}
            style={styles.subtitleIcon}
            resizeMode="contain"
          />

          <Text style={styles.subtitleText}>
            {subtitle}
          </Text>
        </View>
      )}

      <View style={styles.salaryBadge}>
        <Image
          source={iconSalary}
          style={styles.salaryIcon}
          resizeMode="contain"
        />

        <Text style={styles.salaryText}>
          {salary}
        </Text>
      </View>

      <View style={styles.applicantBox}>
        <View style={styles.applicantLeft}>
          <View style={styles.applicantIconBox}>
            <Image
              source={iconApplicant}
              style={styles.applicantIcon}
              resizeMode="contain"
            />
          </View>

          <View style={styles.applicantInformation}>
            <Text style={styles.applicantTitle}>
              {applicants}
            </Text>

            {candidate && (
              <Text style={styles.candidateText}>
                {candidate}
              </Text>
            )}
          </View>
        </View>

        {verification && (
          <View
            style={[
              styles.verificationBadge,

              /*
                LOWONGAN 1 + LOWONGAN 2
                = MERAH

                LOWONGAN 3
                = BIRU AGAK GELAP
              */

              verificationType === 'third'
                ? styles.verificationThird
                : verification.includes('4') ||
                  verification.includes('3')
                  ? styles.verificationDanger
                  : styles.verificationNormal,
            ]}>

            {/* LOGO LOWONGAN 3 PUNYA IMPORT SENDIRI */}
            {verificationType === 'third' ? (
              <Image
                source={iconVerification3}
                style={styles.verificationIcon}
                resizeMode="contain"
              />
            ) : (
              <Image
                source={iconVerification}
                style={styles.verificationIcon}
                resizeMode="contain"
              />
            )}

            <Text
              style={[
                styles.verificationText,

                verificationType === 'third'
                  ? styles.verificationTextThird
                  : verification.includes('4') ||
                    verification.includes('3')
                    ? styles.verificationTextDanger
                    : styles.verificationTextNormal,
              ]}>
              {verification}
            </Text>
          </View>
        )}
      </View>

      {deadline && (
        <View style={styles.jobBottomRow}>
          <View style={styles.deadlineContainer}>
            <Image
              source={iconClock}
              style={styles.clockIcon}
              resizeMode="contain"
            />

            <Text style={styles.deadlineText}>
              {deadline}
            </Text>

            {remaining && (
              <Text style={styles.remainingText}>
                {' '}{remaining}
              </Text>
            )}
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.manageButton}
            onPress={event => {
              event.stopPropagation();

              navigation?.navigate('ReviewPelamar', { jobId, jobTitle: title });
            }}>

            <Text style={styles.manageText}>
              Kelola
              {'\n'}
              Pelamar
            </Text>

            {manageCount && (
              <View style={styles.manageCountCircle}>
                <Text style={styles.manageCountText}>
                  {manageCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
};

/* ============================================================
  STYLES
============================================================ */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFD',
  },

  container: {
    flex: 1,
    backgroundColor: '#F8FAFD',
  },

  /* ==========================================================
     HEADER
  ========================================================== */

  header: {
    height: 96,
    backgroundColor: '#F8FAFD',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 18,
    paddingBottom: 9,
    paddingTop: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },

  backButton: {
    width: 32,
    height: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  backIcon: {
    width: 22,
    height: 22,
  },

  headerTitle: {
    flex: 1,
    marginLeft: 8,
    fontSize: 21,
    fontWeight: '800',
    color: '#062D47',
  },

  searchButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchIcon: {
    width: 22,
    height: 22,
  },

  /* ==========================================================
     SCROLL
  ========================================================== */

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingTop: 6,
    paddingHorizontal: 14,
    paddingBottom: 16,
  },

  /* ==========================================================
     FILTER
  ========================================================== */

  filterScroll: {
    flexGrow: 0,
  },

  filterContainer: {
    paddingHorizontal: 2,
    paddingVertical: 5,
    gap: 5,
  },

  filterTab: {
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#EEF2F5',
    flexDirection: 'row',
    alignItems: 'center',
  },

  filterTabActive: {
    backgroundColor: '#163F5A',
    borderColor: '#163F5A',
  },

  filterText: {
    fontSize: 12.5,
    color: '#4D5660',
    fontWeight: '500',
  },

  filterTextActive: {
    fontSize: 12.5,
    color: '#FFFFFF',
    fontWeight: '600',
  },

  /* ==========================================================
     JOB CARD
  ========================================================== */

  jobCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 9,
    paddingHorizontal: 13,
    paddingTop: 11,
    paddingBottom: 11,
    borderWidth: 1,
    borderColor: '#EEF2F5',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },

  jobTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  badgeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },

  activeBadge: {
    height: 23,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: '#DDEFFB',
    flexDirection: 'row',
    alignItems: 'center',
  },

  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#34749A',
    marginRight: 5,
  },

  activeBadgeText: {
    color: '#34749A',
    fontSize: 11,
    fontWeight: '600',
  },

  partnerBadge: {
    height: 23,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: '#D5ECFC',
    flexDirection: 'row',
    alignItems: 'center',
  },

  partnerIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
  },

  partnerText: {
    color: '#2D678B',
    fontSize: 11,
    fontWeight: '600',
  },

  /*
    MORE / TITIK TIGA DIPERKECIL
  */
  moreIcon: {
    width: 13,
    height: 18,
    marginLeft: 6,
  },

  /* ==========================================================
     JOB TITLE
  ========================================================== */

  jobTitle: {
    marginTop: 12,
    color: '#102A3D',
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '800',
  },

  /* ==========================================================
     SUBTITLE
  ========================================================== */

  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  subtitleIcon: {
    width: 14,
    height: 14,
    marginRight: 5,
  },

  subtitleText: {
    color: '#2D668C',
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },

  /* ==========================================================
     SALARY
  ========================================================== */

  salaryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E7F2FC',
    borderRadius: 9,
    minHeight: 28,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  salaryIcon: {
    width: 15,
    height: 15,
    marginRight: 5,
  },

  salaryText: {
    color: '#123C58',
    fontSize: 12,
    fontWeight: '600',
  },

  /* ==========================================================
     APPLICANT
  ========================================================== */

  applicantBox: {
    marginTop: 8,
    minHeight: 56,
    borderRadius: 13,
    backgroundColor: '#E7F3FD',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },

  applicantLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  applicantIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#123E5C',
    alignItems: 'center',
    justifyContent: 'center',
  },

  applicantIcon: {
    width: 22,
    height: 22,
  },

  applicantInformation: {
    marginLeft: 8,
  },

  applicantTitle: {
    color: '#102A3D',
    fontSize: 15,
    fontWeight: '800',
  },

  candidateText: {
    color: '#707A82',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1,
  },

  /* ==========================================================
     VERIFICATION
  ========================================================== */

  verificationBadge: {
    minHeight: 27,
    paddingHorizontal: 7,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: 155,
  },

  /*
    LOWONGAN 1 DAN LOWONGAN 2
    MERAH
  */
  verificationDanger: {
    backgroundColor: '#FFD6D5',
  },

  /*
    DEFAULT / NORMAL
  */
  verificationNormal: {
    backgroundColor: '#DCEFFC',
  },

  /*
    LOWONGAN 3
    BIRU AGAK LEBIH GELAP
  */
  verificationThird: {
    backgroundColor: '#C6E2F5',
  },

  verificationIcon: {
    width: 13,
    height: 13,
    marginRight: 3,
  },

  verificationText: {
    fontSize: 11,
    fontWeight: '700',
  },

  verificationTextDanger: {
    color: '#B62828',
  },

  verificationTextNormal: {
    color: '#397295',
  },

  /*
    TEXT LOWONGAN 3
  */
  verificationTextThird: {
    color: '#245E7D',
  },

  /* ==========================================================
     BOTTOM JOB
  ========================================================== */

  jobBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  deadlineContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 7,
  },

  clockIcon: {
    width: 15,
    height: 15,
    marginTop: 1,
    marginRight: 4,
  },

  deadlineText: {
    color: '#555D65',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15,
  },

  remainingText: {
    color: '#D72E32',
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
  },

  /* ==========================================================
     KELOLA PELAMAR
  ========================================================== */

  manageButton: {
    minWidth: 124,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#073651',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
  },

  manageText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 14,
    textAlign: 'center',
  },

  manageCountCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#45657A',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 7,
  },

  manageCountText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },

  /* ==========================================================
     REVIEW CARD
  ========================================================== */

  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EEF2F5',
    borderLeftWidth: 4,
    borderLeftColor: '#8ACCF3',
  },

  reviewTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  reviewStatusBadge: {
    minHeight: 25,
    borderRadius: 16,
    paddingHorizontal: 9,
    backgroundColor: '#A9DDFC',
    flexDirection: 'row',
    alignItems: 'center',
  },

  reviewStatusText: {
    color: '#347293',
    fontSize: 11,
    fontWeight: '700',
  },

  reviewTitle: {
    marginTop: 12,
    color: '#102A3D',
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '800',
  },

  reviewSubtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  smallLocationIcon: {
    width: 15,
    height: 15,
    marginRight: 5,
  },

  reviewSubtitle: {
    color: '#286489',
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },

  validationBox: {
    backgroundColor: '#DDEFFC',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    marginTop: 8,
  },

  validationIcon: {
    width: 20,
    height: 20,
    marginRight: 7,
    marginTop: 1,
  },

  validationTextContainer: {
    flex: 1,
  },

  validationTitle: {
    color: '#19384C',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },

  validationDescription: {
    color: '#53636E',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 3,
  },

  reviewBottom: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  noApplicant: {
    color: '#7B7F84',
    fontSize: 11,
    fontStyle: 'italic',
    fontWeight: '600',
    flex: 1,
  },

  validationButton: {
    height: 45,
    borderRadius: 13,
    paddingHorizontal: 11,
    backgroundColor: '#D8ECFD',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /*
    LOGO CEK VALIDASI SEKARANG PUNYA IMPORT SENDIRI
  */
  validationButtonIcon: {
    width: 17,
    height: 17,
    marginRight: 5,
  },

  validationButtonText: {
    color: '#173D56',
    fontSize: 12,
    fontWeight: '700',
  },

  /* ==========================================================
     BOTTOM SPACE
  ========================================================== */

  bottomSpace: {
    height: 8,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  errorText: {
    color: '#D72E32',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 20,
  },

  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  emptyStateTitle: {
    color: '#102A3D',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },

  emptyStateText: {
    color: '#A1A1A1',
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  },
});

export default LowonganPerusahaanScreen;