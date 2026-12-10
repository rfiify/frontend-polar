import React, {useCallback, useEffect, useMemo, useState} from 'react';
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

/* ============================================================
  ASSETS
============================================================ */

const iconApplicant = require('../assets/perusahaan/iconApplicant.png');
const iconVerificationn = require('../assets/perusahaan/iconVerificationn.png');
const iconChat = require('../assets/perusahaan/iconChat.png');
const iconVerified = require('../assets/perusahaan/iconVerified.png');

const fotoBagus = require('../assets/kandidat/bagusPratama.png');
const fotoSiti = require('../assets/kandidat/sitiRahmawati.png');
const fotoDimas = require('../assets/kandidat/dimasAryaSaputra.png');
const fotoNanda = require('../assets/kandidat/nandaPutriLestari.png');

/* ============================================================
  TYPES & DATA KANDIDAT
============================================================ */

type FilterKey = 'all' | 'needs_verification';

export interface CandidateItem {
  id: string;
  name: string;
  major: string;
  semester: string;
  photo: any;
  needsVerification: boolean;
}

const INITIAL_CANDIDATES: CandidateItem[] = [
  {
    id: 'cand-1',
    name: 'Bagus Pratama',
    major: 'D4 Rekayasa Perangkat Lunak',
    semester: 'Semester 7',
    photo: fotoBagus,
    needsVerification: true,
  },
  {
    id: 'cand-2',
    name: 'Siti Rahmawati',
    major: 'D3 Manajemen Informatika',
    semester: 'Semester 5',
    photo: fotoSiti,
    needsVerification: true,
  },
  {
    id: 'cand-3',
    name: 'Dimas Arya Saputra',
    major: 'D4 TRPL Polinela',
    semester: 'Semester 7',
    photo: fotoDimas,
    needsVerification: false,
  },
  {
    id: 'cand-4',
    name: 'Nanda Putri Lestari',
    major: 'D3 Sistem Informasi Akuntansi',
    semester: 'Semester 7',
    photo: fotoNanda,
    needsVerification: true,
  },
];

/* ============================================================
  COMPONENT
============================================================ */

const ReviewPelamarScreen = ({navigation, route}: any) => {
  const initialList: CandidateItem[] =
    route?.params?.candidates ?? INITIAL_CANDIDATES;

  const [candidates, setCandidates] =
    useState<CandidateItem[]>(initialList);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [rejectedIds, setRejectedIds] = useState<string[]>([]);

  // Selisih jumlah dummy (14 - 4 = 10) agar angka total tetap konsisten
  // sebelum tersambung penuh ke endpoint API backend.
  const baseExtraCount = useMemo(() => {
    if (typeof route?.params?.totalApplicants === 'number') {
      return null;
    }
    return Math.max(0, 14 - initialList.length);
  }, [initialList.length, route?.params?.totalApplicants]);

  const removeCandidateLocally = useCallback((candidateId: string) => {
    setCandidates(prev => prev.filter(item => item.id !== candidateId));
    setRejectedIds(prev => (prev.includes(candidateId) ? prev : [...prev, candidateId]));
  }, []);

  // Nanti pas connect backend, panggil endpoint tolak lamaran di sini
  // lalu baru update state lokal / refetch daftar pelamar dari server.
  const handleRejectCandidate = useCallback(
    async (candidateId: string) => {
      // contoh:
      // await api.post(`/applications/${candidateId}/reject`);
      removeCandidateLocally(candidateId);
    },
    [removeCandidateLocally],
  );

  useEffect(() => {
    const rejectedCandidateId: string | undefined =
      route?.params?.rejectedCandidateId;

    if (!rejectedCandidateId) {
      return;
    }

    removeCandidateLocally(rejectedCandidateId);
    navigation.setParams({rejectedCandidateId: undefined});
  }, [route?.params?.rejectedCandidateId, removeCandidateLocally, navigation]);

  const totalApplicantsCount: number =
    typeof route?.params?.totalApplicants === 'number'
      ? Math.max(
          candidates.length,
          route.params.totalApplicants - rejectedIds.length,
        )
      : candidates.length + (baseExtraCount ?? 0);

  const verificationBadgeCount: number =
    typeof route?.params?.verificationCount === 'number'
      ? route.params.verificationCount
      : candidates.filter(item => item.needsVerification).length;

  const filteredCandidates = useMemo(() => {
    if (activeFilter === 'needs_verification') {
      return candidates.filter(item => item.needsVerification);
    }
    return candidates;
  }, [candidates, activeFilter]);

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
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Review Pelamar</Text>

          <View style={styles.headerRight} />
        </View>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {/* ==================================================
              LOWONGAN AKTIF
          ================================================== */}

          <View style={styles.jobCard}>
            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />

              <Text style={styles.activeText}>Lowongan Aktif</Text>
            </View>

            <Text style={styles.jobTitle}>Frontend Web Developer</Text>

            <View style={styles.totalApplicantBox}>
              <Image
                source={iconApplicant}
                style={styles.totalApplicantIcon}
                resizeMode="contain"
              />

              <View>
                <Text style={styles.totalLabel}>Total Masuk</Text>

                <Text style={styles.totalNumber}>
                  {totalApplicantsCount} Pelamar
                </Text>
              </View>
            </View>

            <View style={styles.decorCircle} />
          </View>

          {/* ==================================================
              FILTER
          ================================================== */}

          <View style={styles.filterRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={
                activeFilter === 'all'
                  ? styles.filterActive
                  : styles.filterInactive
              }
              onPress={() => setActiveFilter('all')}>
              <Text
                style={
                  activeFilter === 'all'
                    ? styles.filterActiveText
                    : styles.filterInactiveText
                }>
                Semua
              </Text>

              <View
                style={
                  activeFilter === 'all'
                    ? styles.filterNumber
                    : styles.filterInactiveNumber
                }>
                <Text style={styles.filterNumberText}>
                  {totalApplicantsCount}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={
                activeFilter === 'needs_verification'
                  ? styles.filterActive
                  : styles.filterInactive
              }
              onPress={() => setActiveFilter('needs_verification')}>
              <Text
                style={
                  activeFilter === 'needs_verification'
                    ? styles.filterActiveText
                    : styles.filterInactiveText
                }>
                Perlu Verifikasi
              </Text>

              <View style={styles.verificationNumber}>
                <Text style={styles.verificationNumberText}>
                  {verificationBadgeCount}
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* ==================================================
              HEADER DAFTAR KANDIDAT
          ================================================== */}

          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Daftar Kandidat Polinela</Text>

            <View style={styles.verifiedPolorow}>
              <Image
                source={iconVerified}
                style={styles.verifiedSmallIcon}
                resizeMode="contain"
              />

              <Text style={styles.verifiedText}>Terverifikasi POLAR</Text>
            </View>
          </View>

          {/* ==================================================
              LIST KANDIDAT
          ================================================== */}

          {filteredCandidates.map(candidate => (
            <View key={candidate.id} style={styles.candidateCard}>
              {/* INFO KANDIDAT */}

              <View style={styles.candidateInfo}>
                <Image
                  source={candidate.photo}
                  style={styles.candidatePhoto}
                  resizeMode="cover"
                />

                <View style={styles.candidateTextContainer}>
                  <Text style={styles.candidateName}>
                    {candidate.name}
                  </Text>

                  <Text style={styles.candidateMajor}>
                    {candidate.major}
                  </Text>

                  <Text style={styles.candidateSemester}>
                    {candidate.semester}
                  </Text>
                </View>
              </View>

              {/* BUTTON AREA */}

              <View style={styles.candidateActionRow}>
                {/* ==================================================
                    BUTTON VERIFIKASI
                ================================================== */}

                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.verifyButton}
                  onPress={() =>
                    navigation.navigate('VerifikasiPelamar', {
                      candidate,
                      fromReview: true,
                      onRejectCandidate: handleRejectCandidate,
                    })
                  }>
                  <Image
                    source={iconVerificationn}
                    style={styles.verifyIcon}
                    resizeMode="contain"
                  />

                  <Text style={styles.verifyButtonText}>
                    Verifikasi Pelamar
                  </Text>
                </TouchableOpacity>

                {/* ==================================================
                    BUTTON CHAT
                ================================================== */}

                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.chatButton}
                  onPress={() =>
                    navigation.navigate('Chat', {
                      candidate,
                    })
                  }>
                  <Image
                    source={iconChat}
                    style={styles.chatIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {filteredCandidates.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                {activeFilter === 'needs_verification'
                  ? 'Tidak ada kandidat yang perlu diverifikasi saat ini.'
                  : 'Belum ada kandidat yang ditampilkan pada daftar ini.'}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

/* ============================================================
  STYLES
============================================================ */

const styles = StyleSheet.create({
  /* ==========================================================
     BASE
  ========================================================== */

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
    height: 102,
    backgroundColor: '#F8FAFD',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 18,
    paddingBottom: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 0,
  },

  backIcon: {
    color: '#082F47',
    fontSize: 38,
    lineHeight: 38,
    fontWeight: '300',
    marginTop: -2,
  },

  headerTitle: {
    flex: 1,
    marginLeft: 8,
    color: '#082F47',
    fontSize: 21,
    fontWeight: '700',
    marginBottom: 6,
  },

  headerRight: {
    width: 32,
    height: 40,
  },

  /* ==========================================================
     SCROLL
  ========================================================== */

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 12,
    paddingTop: 20,
    paddingBottom: 24,
  },

  /* ==========================================================
     JOB CARD
  ========================================================== */

  jobCard: {
    height: 125,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingTop: 12,
    borderWidth: 1,
    borderColor: '#EEF1F4',
    overflow: 'hidden',
    position: 'relative',
  },

  activeBadge: {
    alignSelf: 'flex-start',
    height: 25,
    paddingHorizontal: 10,
    borderRadius: 13,
    backgroundColor: '#DDF3F8',
    flexDirection: 'row',
    alignItems: 'center',
  },

  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#14758B',
    marginRight: 5,
  },

  activeText: {
    color: '#17465A',
    fontSize: 12,
    fontWeight: '700',
  },

  jobTitle: {
    color: '#102C3E',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 7,
  },

  totalApplicantBox: {
    width: 136,
    height: 48,
    borderRadius: 7,
    backgroundColor: '#F0F7FC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    marginTop: 6,
  },

  totalApplicantIcon: {
    width: 23,
    height: 23,
    marginRight: 7,
  },

  totalLabel: {
    color: '#58646C',
    fontSize: 11,
    lineHeight: 13,
  },

  totalNumber: {
    color: '#102C3E',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 1,
  },

  decorCircle: {
    position: 'absolute',
    width: 83,
    height: 83,
    borderRadius: 42,
    backgroundColor: '#F0F1F2',
    right: -8,
    bottom: -18,
  },

  /* ==========================================================
     FILTER
  ========================================================== */

  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 15,
  },

  filterActive: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: 17,
    backgroundColor: '#06374F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterActiveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  filterNumber: {
    minWidth: 22,
    height: 21,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  filterInactiveNumber: {
    minWidth: 22,
    height: 21,
    borderRadius: 11,
    backgroundColor: '#E4EEF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  filterNumberText: {
    color: '#143C53',
    fontSize: 11,
    fontWeight: '800',
  },

  filterInactive: {
    height: 34,
    paddingHorizontal: 10,
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 7,
  },

  filterInactiveText: {
    color: '#4E555B',
    fontSize: 12,
    fontWeight: '500',
  },

  verificationNumber: {
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: '#C8282E',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
  },

  verificationNumberText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },

  /* ==========================================================
     LIST HEADER
  ========================================================== */

  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  listTitle: {
    color: '#152D3D',
    fontSize: 15,
    fontWeight: '800',
  },

  verifiedPolorow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  verifiedSmallIcon: {
    width: 15,
    height: 15,
    marginRight: 4,
  },

  verifiedText: {
    color: '#4E555B',
    fontSize: 11,
  },

  /* ==========================================================
     CANDIDATE CARD
  ========================================================== */

  candidateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#EEF1F3',
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 10,
    marginBottom: 8,
  },

  candidateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  candidatePhoto: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#E5E8EA',
  },

  candidateTextContainer: {
    flex: 1,
    marginLeft: 10,
  },

  candidateName: {
    color: '#102C3E',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 1,
  },

  candidateMajor: {
    color: '#394E5B',
    fontSize: 11,
    lineHeight: 14,
  },

  candidateSemester: {
    color: '#394E5B',
    fontSize: 11,
    lineHeight: 14,
  },

  /* ==========================================================
     CANDIDATE BUTTON
  ========================================================== */

  candidateActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  verifyButton: {
    flex: 1,
    height: 38,
    borderRadius: 6,
    backgroundColor: '#06374F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  verifyIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },

  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  chatButton: {
    width: 38,
    height: 38,
    borderRadius: 6,
    backgroundColor: '#DCEEFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  chatIcon: {
    width: 19,
    height: 19,
  },

  /* ==========================================================
     EMPTY STATE
  ========================================================== */

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#EEF1F3',
    padding: 18,
    alignItems: 'center',
    marginTop: 4,
  },

  emptyText: {
    color: '#4E555B',
    fontSize: 12.5,
    fontWeight: '500',
  },
});

export default ReviewPelamarScreen;