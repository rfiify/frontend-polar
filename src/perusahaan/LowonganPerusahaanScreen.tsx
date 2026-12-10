import React, {useEffect, useMemo, useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import PerusahaanNavbar from './PerusahaanNavbar';

/* ============================================================
  BACKEND
============================================================ */

const API_URL = 'http://10.0.2.2:5000';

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
const iconMore = require('../assets/perusahaan/iconMore.png');

const iconVerification3 = require(
  '../assets/perusahaan/lowongan/iconVerification3.png',
);

const iconCekValidasi = require(
  '../assets/perusahaan/lowongan/iconCekValidasi.png',
);

/* ============================================================
  TYPES & INITIAL DATA
============================================================ */

type FilterKey = 'all' | 'active' | 'review' | 'closed';
type JobStatusType = 'active' | 'review' | 'closed';

interface LowonganItem {
  id: string;
  statusType: JobStatusType;
  statusLabel: string;
  partner?: string;
  title: string;
  subtitle?: string;
  locationSubtitle?: string;
  salary: string;
  applicants?: string;
  candidate?: string;
  verification?: string;
  verificationType?: 'normal' | 'third';
  deadline?: string;
  remaining?: string;
  manageCount?: string;
  validationTitle?: string;
  validationDescription?: string;
  noApplicantText?: string;
  targetScreen?: string;
}

const INITIAL_LOWONGAN: LowonganItem[] = [
  {
    id: 'job-1',
    statusType: 'active',
    statusLabel: 'Aktif Tayang',
    partner: 'Mitra Polinela',
    title: 'Frontend Web Developer (React / Tailwind)',
    salary: 'Rp 2.500.000 - Rp 3.800.000 / bln',
    applicants: '14 Pelamar',
    candidate: 'Kuota: 3 Mahasiswa',
    verification: '4 Verifikasi Berkas',
    deadline: 'Batas: 30 Nov 2024',
    remaining: '(12 hari lagi)',
    manageCount: '14',
    targetScreen: 'DetailLowongan',
  },
  {
    id: 'job-2',
    statusType: 'active',
    statusLabel: 'Aktif Tayang',
    partner: 'Remote Polinela',
    title: 'UI/UX Designer & Product Researcher',
    subtitle: 'Magang Industri • Penuh Daring (Remote WFH)',
    salary: 'Rp 2.000.000 - Rp 3.000.000 / bln',
    applicants: '8 Pelamar',
    candidate: 'Kuota: 2 Mahasiswa',
    verification: '3 Verifikasi',
  },
  {
    id: 'job-3',
    statusType: 'active',
    statusLabel: 'Aktif Tayang',
    partner: 'Full-time Rekrut',
    title: 'Mobile App Developer (Flutter / Kotlin)',
    subtitle: 'Full-time (Fresh Graduate D3/D4) • On-site Kantor',
    salary: 'Rp 4.500.000 - Rp 6.000.000 / bln',
    applicants: '5 Pelamar',
    verification: '1 Verifikasi',
    verificationType: 'third',
  },
  {
    id: 'job-4',
    statusType: 'review',
    statusLabel: 'Meninjau Kurikulum Jurusan',
    title: 'IoT Engineer & Smart Agriculture',
    locationSubtitle: 'Riset Vokasi • Teaching Factory Lab Pertanian Polinela',
    salary: 'Rp 3.500.000 / proyek riset',
    validationTitle: 'Sedang divalidasi oleh Unit Kerja Sama Polinela',
    validationDescription:
      'Penyesuaian bobot 20 SKS MBKM Terapan mahasiswa jurusan Teknologi Pertanian & Rekayasa Perangkat Lunak.',
    noApplicantText: '0 Pelamar (Belum dibuka publik)',
  },
];

/* ============================================================
  COMPONENT
============================================================ */

const LowonganPerusahaanScreen = ({navigation}: any) => {
  const [lowonganList, setLowonganList] =
    useState<LowonganItem[]>(INITIAL_LOWONGAN);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  useEffect(() => {
    const loadLowongan = async () => {
      try {
        const token = await AsyncStorage.getItem('accessToken');

        if (!token) {
          console.log('accessToken tidak ditemukan');
          return;
        }

        const response = await fetch(`${API_URL}/jobs/company`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        const result = await response.json();

        console.log('LOWONGAN BACKEND:', result);

        if (!response.ok) {
          console.log('Gagal mengambil lowongan:', result);
          return;
        }

        if (Array.isArray(result?.data) && result.data.length > 0) {
          setLowonganList(result.data);
        }
      } catch (error) {
        console.log('ERROR GET LOWONGAN:', error);
      }
    };

    loadLowongan();
  }, []);

  const activeCount = useMemo(
    () => lowonganList.filter(item => item.statusType === 'active').length,
    [lowonganList],
  );

  const reviewCount = useMemo(
    () => lowonganList.filter(item => item.statusType === 'review').length,
    [lowonganList],
  );

  const closedCount = useMemo(
    () => lowonganList.filter(item => item.statusType === 'closed').length,
    [lowonganList],
  );

  const filteredLowongan = useMemo(() => {
    if (activeFilter === 'all') {
      return lowonganList;
    }
    return lowonganList.filter(item => item.statusType === activeFilter);
  }, [lowonganList, activeFilter]);

  const filterTabs: {key: FilterKey; label: string; count?: number}[] = [
    {key: 'all', label: 'Semua', count: lowonganList.length},
    {key: 'active', label: 'Aktif', count: activeCount},
    {key: 'review', label: 'Review Kampus', count: reviewCount},
    {key: 'closed', label: 'Ditutup', count: closedCount > 0 ? closedCount : undefined},
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFD"
        translucent={false}
      />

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

            {filterTabs.map(tab => {
              const isSelected = activeFilter === tab.key;
              const labelText =
                typeof tab.count === 'number'
                  ? `${tab.label} (${tab.count})`
                  : tab.label;

              return (
                <TouchableOpacity
                  key={tab.key}
                  activeOpacity={0.8}
                  style={[
                    styles.filterTab,
                    isSelected && styles.filterTabActive,
                  ]}
                  onPress={() => setActiveFilter(tab.key)}>
                  <Text
                    style={
                      isSelected ? styles.filterTextActive : styles.filterText
                    }>
                    {labelText}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* ==================================================
              LIST LOWONGAN TERFILTER
          ================================================== */}

          {filteredLowongan.map(item => {
            if (item.statusType === 'review') {
              return (
                <View key={item.id} style={styles.reviewCard}>
                  <View style={styles.reviewTopRow}>
                    <View style={styles.reviewStatusBadge}>
                      <Text style={styles.reviewStatusText}>
                        {item.statusLabel}
                      </Text>
                    </View>

                    <Image
                      source={iconMore}
                      style={styles.moreIcon}
                      resizeMode="contain"
                    />
                  </View>

                  <Text style={styles.reviewTitle}>{item.title}</Text>

                  {item.locationSubtitle && (
                    <View style={styles.reviewSubtitleRow}>
                      <Image
                        source={iconLocation}
                        style={styles.smallLocationIcon}
                        resizeMode="contain"
                      />

                      <Text style={styles.reviewSubtitle}>
                        {item.locationSubtitle}
                      </Text>
                    </View>
                  )}

                  <View style={styles.salaryBadge}>
                    <Image
                      source={iconSalary}
                      style={styles.salaryIcon}
                      resizeMode="contain"
                    />

                    <Text style={styles.salaryText}>{item.salary}</Text>
                  </View>

                  <View style={styles.validationBox}>
                    <Image
                      source={iconPriority}
                      style={styles.validationIcon}
                      resizeMode="contain"
                    />

                    <View style={styles.validationTextContainer}>
                      <Text style={styles.validationTitle}>
                        {item.validationTitle}
                      </Text>

                      <Text style={styles.validationDescription}>
                        {item.validationDescription}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.reviewBottom}>
                    <Text style={styles.noApplicant}>
                      {item.noApplicantText ?? '0 Pelamar (Belum dibuka publik)'}
                    </Text>

                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={styles.validationButton}>
                      <Image
                        source={iconCekValidasi}
                        style={styles.validationButtonIcon}
                        resizeMode="contain"
                      />

                      <Text style={styles.validationButtonText}>
                        Cek Validasi
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }

            return (
              <JobCard
                key={item.id}
                status={item.statusLabel}
                statusType={item.statusType}
                partner={item.partner ?? 'Mitra Polinela'}
                title={item.title}
                subtitle={item.subtitle}
                salary={item.salary}
                applicants={item.applicants ?? '0 Pelamar'}
                candidate={item.candidate}
                verification={item.verification}
                verificationType={item.verificationType}
                deadline={item.deadline}
                remaining={item.remaining}
                manageCount={item.manageCount}
                navigation={navigation}
                onPress={
                  item.targetScreen
                    ? () => navigation.navigate(item.targetScreen)
                    : undefined
                }
              />
            );
          })}

          {filteredLowongan.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                Belum ada lowongan pada status ini.
              </Text>
            </View>
          )}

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
  status: string;
  statusType?: JobStatusType;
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
  const isClosed = statusType === 'closed';

  return (
    <TouchableOpacity
      activeOpacity={0.95}
      style={styles.jobCard}
      onPress={onPress}
      disabled={!onPress}>

      <View style={styles.jobTopRow}>
        <View style={styles.badgeGroup}>
          <View
            style={[
              styles.activeBadge,
              isClosed && styles.closedBadge,
            ]}>
            <View
              style={[
                styles.activeDot,
                isClosed && styles.closedDot,
              ]}
            />

            <Text
              style={[
                styles.activeBadgeText,
                isClosed && styles.closedBadgeText,
              ]}>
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
              verificationType === 'third'
                ? styles.verificationThird
                : verification.includes('4') ||
                    verification.includes('3')
                  ? styles.verificationDanger
                  : styles.verificationNormal,
            ]}>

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

              navigation?.navigate('ReviewPelamar');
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

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingTop: 6,
    paddingHorizontal: 14,
    paddingBottom: 16,
  },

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

  closedBadge: {
    backgroundColor: '#E9EEF2',
  },

  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#34749A',
    marginRight: 5,
  },

  closedDot: {
    backgroundColor: '#6A757D',
  },

  activeBadgeText: {
    color: '#34749A',
    fontSize: 11,
    fontWeight: '600',
  },

  closedBadgeText: {
    color: '#566068',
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

  moreIcon: {
    width: 13,
    height: 18,
    marginLeft: 6,
  },

  jobTitle: {
    marginTop: 12,
    color: '#102A3D',
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '800',
  },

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

  verificationBadge: {
    minHeight: 27,
    paddingHorizontal: 7,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: 155,
  },

  verificationDanger: {
    backgroundColor: '#FFD6D5',
  },

  verificationNormal: {
    backgroundColor: '#DCEFFC',
  },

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

  verificationTextThird: {
    color: '#245E7D',
  },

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

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 10,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF2F5',
  },

  emptyText: {
    color: '#53636E',
    fontSize: 13,
    fontWeight: '500',
  },

  bottomSpace: {
    height: 8,
  },
});

export default LowonganPerusahaanScreen;