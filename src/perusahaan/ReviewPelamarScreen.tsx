import React, { useEffect, useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { applicationsApi } from '../services/applications.api';
import { chatApi } from '../services/chat.api';

/* ============================================================
  ASSETS
============================================================ */

const iconApplicant = require('../assets/perusahaan/iconApplicant.png');
const iconVerificationn = require('../assets/perusahaan/iconVerificationn.png');
const iconProfile = require('../assets/iconProfile.png');
const iconChat = require('../assets/perusahaan/iconChat.png');
const iconVerified = require('../assets/perusahaan/iconVerified.png');

const fotoBagus = require('../assets/kandidat/bagusPratama.png');

/* ============================================================
  COMPONENT
============================================================ */

const ReviewPelamarScreen = ({ navigation, route }: any) => {
  const jobId = route?.params?.jobId;
  const jobTitle = route?.params?.jobTitle || 'Lowongan Kerja';
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadApplicants = async () => {
    if (!jobId) {
      setError('Pilih lowongan terlebih dahulu.');
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const result = await applicationsApi.jobApplications(jobId);
      setCandidates(
        (result.data || []).map((app: any) => ({
          id: app.id_application || app.id,
          studentUserId: app.student_user_id,
          nim: app.student_number || '-',
          name: app.full_name || app.student_name || app.name || 'Mahasiswa POLAR',
          major: app.major || app.student_major || '-',
          semester:
            app.semester || app.student_semester ? `Semester ${app.semester || app.student_semester}` : '-',
          photo: app.photo_url || app.profile_photo ? { uri: app.photo_url || app.profile_photo } : fotoBagus,
          status: app.status,
        })),
      );
    } catch (err: any) {
      setCandidates([]);
      setError(err?.message || 'Gagal memuat pelamar.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplicants();
  }, [jobId]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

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

              <Text style={styles.activeText}>
                Lowongan Aktif
              </Text>
            </View>

            <Text style={styles.jobTitle}>
              {jobTitle}
            </Text>

            <View style={styles.totalApplicantBox}>
              <Image
                source={iconApplicant}
                style={styles.totalApplicantIcon}
                resizeMode="contain"
              />

              <View>
                <Text style={styles.totalLabel}>
                  Total Masuk
                </Text>

                <Text style={styles.totalNumber}>
                  {candidates.length} Pelamar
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
              style={styles.filterActive}>
              <Text style={styles.filterActiveText}>
                Semua
              </Text>

              <View style={styles.filterNumber}>
                <Text style={styles.filterNumberText}>{candidates.length}</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.filterInactive}>
              <Text style={styles.filterInactiveText}>
                Perlu Verifikasi
              </Text>

              <View style={styles.verificationNumber}>
                <Text style={styles.verificationNumberText}>{candidates.filter(c => ['SUBMITTED', 'REVIEWING'].includes(String(c.status))).length}</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* ==================================================
              HEADER DAFTAR KANDIDAT
          ================================================== */}

          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>
              Daftar Kandidat Polinela
            </Text>

            <View style={styles.verifiedPolorow}>
              <Image
                source={iconVerified}
                style={styles.verifiedSmallIcon}
                resizeMode="contain"
              />

              <Text style={styles.verifiedText}>
                Terverifikasi POLAR
              </Text>
            </View>
          </View>

          {/* ==================================================
              LIST KANDIDAT
          ================================================== */}

          {loading ? (
            <Text style={styles.emptyCandidateText}>Memuat pelamar...</Text>
          ) : error ? (
            <View>
              <Text style={styles.emptyCandidateText}>{error}</Text>
              <TouchableOpacity style={styles.verifyButton} onPress={loadApplicants}><Text style={styles.verifyButtonText}>Coba Lagi</Text></TouchableOpacity>
            </View>
          ) : candidates.length === 0 ? (
            <Text style={styles.emptyCandidateText}>Belum ada pelamar.</Text>
          ) : candidates.map(candidate => (
            <View
              key={String(candidate.id)}
              style={styles.candidateCard}>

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
                      applicationId: candidate.id,
                      jobId,
                      jobTitle,
                      applicantName: candidate.name,
                      nim: candidate.nim,
                      major: candidate.major,
                      studentUserId: candidate.studentUserId,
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
                  onPress={async () => {
                    let convId: string | number | undefined;
                    if (candidate.studentUserId) {
                      try {
                        const res = await chatApi.createConversation(candidate.studentUserId);
                        convId = res?.data?.id_conversation || (res as any)?.conversation_id;
                      } catch { }
                    }
                    navigation.navigate('ChatDetail', {
                      conversationId: convId,
                      recipientId: candidate.studentUserId,
                      title: candidate.name,
                      subtitle: `${candidate.major} • ${jobTitle}`,
                    });
                  }}>
                  <Image
                    source={iconChat}
                    style={styles.chatIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))}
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

  filterNumberText: {
    color: '#143C53',

    fontSize: 11,

    fontWeight: '800',
  },

  filterInactive: {
    height: 34,

    paddingHorizontal: 10,

    flexDirection: 'row',

    alignItems: 'center',

    marginLeft: 7,
  },

  filterInactiveText: {
    color: '#4E555B',

    fontSize: 12,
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
     LOADING & ERROR
  ========================================================== */

  loadingText: {
    textAlign: 'center',

    color: '#58646C',

    fontSize: 14,

    lineHeight: 18,

    marginTop: 20,
  },

  errorText: {
    textAlign: 'center',

    color: '#C8282E',

    fontSize: 14,

    lineHeight: 18,

    marginTop: 20,
  },

  emptyCandidateText: {
    textAlign: 'center',

    color: '#58646C',

    fontSize: 14,

    lineHeight: 18,

    marginTop: 20,
  },
});

export default ReviewPelamarScreen;