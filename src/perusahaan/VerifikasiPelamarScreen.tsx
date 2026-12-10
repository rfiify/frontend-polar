import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
  Modal,
  Alert,
  Linking,
  DeviceEventEmitter,
} from 'react-native';

/* ============================================================
  ASSETS
  ============================================================ */

const iconVerified = require('../assets/perusahaan/iconVerified.png');
const iconCV = require('../assets/perusahaan/iconCV.png');
const iconRecommendation = require('../assets/perusahaan/iconRecommendation.png');
const iconEye = require('../assets/perusahaan/iconEye.png');
const iconPortofolio = require('../assets/perusahaan/iconPortofolio.png');
const iconAccept = require('../assets/perusahaan/iconAccept.png');
const iconChat = require('../assets/perusahaan/iconChat.png');

const fotoBagus = require('../assets/kandidat/bagusPratama.png');

const portfolioAkademik = require('../assets/perusahaan/portfolioAkademik.png');
const portfolioEcommerce = require('../assets/perusahaan/portfolioEcommerce.png');

interface DocumentPreviewState {
  visible: boolean;
  title: string;
  subtitle: string;
  fileName: string;
  url?: string;
  summary: string;
}

/* ============================================================
  COMPONENT
  ============================================================ */

const VerifikasiPelamarScreen = ({navigation, route}: any) => {
  const candidate = route?.params?.candidate;
  const fromReview: boolean = Boolean(route?.params?.fromReview);
  const onRejectCandidate:
    | ((candidateId: string) => void | Promise<void>)
    | undefined = route?.params?.onRejectCandidate;

  const [isSubmittingReject, setIsSubmittingReject] = useState(false);

  const [documentPreview, setDocumentPreview] =
    useState<DocumentPreviewState>({
      visible: false,
      title: '',
      subtitle: '',
      fileName: '',
      url: undefined,
      summary: '',
    });

  const candidateId: string = candidate?.id ?? 'cand-1';
  const candidateName: string = candidate?.name ?? 'Bagus Pratama';
  const candidateNim: string = candidate?.nim ?? '221051012';
  const candidateMajor: string =
    candidate?.major ?? 'Teknik Informatika';
  const candidateSemester: string =
    candidate?.semester ?? 'Semester 6';
  const candidatePosition: string =
    candidate?.position ?? 'Frontend Developer';

  const cvFileName: string =
    candidate?.cvFileName ?? 'CV_Bagus_Pratama.pdf';
  const cvUrl: string | undefined = candidate?.cvUrl;

  const recommendationUrl: string | undefined =
    candidate?.recommendationUrl;

  const handleOpenCV = () => {
    setDocumentPreview({
      visible: true,
      title: 'Dokumen CV Pelamar',
      subtitle: `${candidateName} • NIM ${candidateNim}`,
      fileName: cvFileName,
      url: cvUrl,
      summary: `Ringkasan profil kandidat: ${candidateMajor}, ${candidateSemester} • IPK 3.72, berpengalaman membangun aplikasi web React & Next.js.`,
    });
  };

  const handleOpenRecommendation = () => {
    setDocumentPreview({
      visible: true,
      title: 'Surat Rekomendasi Akademik',
      subtitle: 'Dr. Budi Santoso • Dosen Pembimbing',
      fileName: 'Surat_Rekomendasi_Bagus_Pratama.pdf',
      url: recommendationUrl,
      summary:
        '"Bagus merupakan mahasiswa yang memiliki kemampuan teknis yang sangat baik dan memiliki semangat belajar yang tinggi. Saya merekomendasikan Bagus untuk posisi ini."',
    });
  };

  const handleOpenExternalDocument = async (url?: string) => {
    if (!url) {
      Alert.alert(
        'Dokumen Preview',
        'Pratinjau dokumen lokal sedang ditampilkan. Tautan file eksternal akan aktif setelah terhubung dengan penyimpanan backend.',
      );
      return;
    }

    try {
      const supported = await Linking.canOpenURL(url);
      if (!supported) {
        Alert.alert('Tautan Tidak Didukung', 'Tidak dapat membuka dokumen ini.');
        return;
      }
      await Linking.openURL(url);
    } catch {
      Alert.alert('Gagal Membuka', 'Terjadi kesalahan saat membuka dokumen.');
    }
  };

  const handleRejectApplicant = () => {
    if (isSubmittingReject) {
      return;
    }

    Alert.alert(
      'Tolak Lamaran',
      `Yakin ingin menolak lamaran dari ${candidateName}? Kandidat akan dihapus dari daftar review aktif.`,
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Tolak Lamaran',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsSubmittingReject(true);

              // Nanti pas connect backend:
              // await rejectApplicationApi(candidateId);

              if (typeof onRejectCandidate === 'function') {
                await onRejectCandidate(candidateId);
              }

              DeviceEventEmitter.emit('candidateRejected', candidateId);

              if (fromReview) {
                navigation.navigate('ReviewPelamar', {
                  rejectedCandidateId: candidateId,
                });
              } else {
                navigation.navigate('ReviewPelamar');
              }
            } catch {
              Alert.alert(
                'Gagal Memproses',
                'Terjadi kesalahan saat menolak lamaran. Silakan coba lagi.',
              );
            } finally {
              setIsSubmittingReject(false);
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7FAFD"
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
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>
              ‹
            </Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Verifikasi Pelamar
          </Text>

          <View style={styles.headerRight} />

        </View>


        {/* ====================================================
            CONTENT
            ==================================================== */}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >

          {/* PROFILE CARD */}
          <View style={styles.profileCard}>

            <View style={styles.profileTop}>

              <Image
                source={candidate?.photo ?? fotoBagus}
                style={styles.profilePhoto}
                resizeMode="cover"
              />

              <View style={styles.profileInfo}>

                <View style={styles.nameRow}>

                  <Text style={styles.profileName}>
                    {candidateName}
                  </Text>

                  <Image
                    source={iconVerified}
                    style={styles.verifiedIcon}
                    resizeMode="contain"
                  />

                </View>

                <Text style={styles.nim}>
                  NIM {candidateNim}
                </Text>

                <Text style={styles.major}>
                  {candidateMajor}
                </Text>

                <Text style={styles.detailText}>
                  {candidateSemester} • IPK 3.72
                </Text>

              </View>

            </View>


            <View style={styles.statusBox}>

              <View style={styles.statusRow}>

                <Text style={styles.statusLabel}>
                  Status Lamaran
                </Text>

                <View style={styles.waitingBadge}>

                  <View style={styles.waitingDot} />

                  <Text style={styles.waitingText}>
                    Menunggu Review
                  </Text>

                </View>

              </View>


              <View style={styles.statusRow}>

                <Text style={styles.statusLabel}>
                  Posisi
                </Text>

                <Text style={styles.statusValue}>
                  {candidatePosition}
                </Text>

              </View>

            </View>

          </View>


          {/* CV PELAMAR */}
          <View style={styles.section}>

            <View style={styles.sectionTitleRow}>

              <Image
                source={iconCV}
                style={styles.sectionIcon}
                resizeMode="contain"
              />

              <Text style={styles.sectionTitle}>
                CV Pelamar
              </Text>

            </View>


            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.cvCard}
              onPress={handleOpenCV}
            >

              <View style={styles.cvLeft}>

                <Image
                  source={iconCV}
                  style={styles.documentIcon}
                  resizeMode="contain"
                />

                <Text style={styles.cvName} numberOfLines={1}>
                  {cvFileName}
                </Text>

              </View>


              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.downloadButton}
                onPress={handleOpenCV}
              >

                <Text style={styles.downloadText}>
                  Lihat CV
                </Text>

                <Text style={styles.externalIcon}>
                  ↗
                </Text>

              </TouchableOpacity>

            </TouchableOpacity>

          </View>


          {/* SURAT REKOMENDASI */}
          <View style={styles.recommendationCard}>

            <View style={styles.recommendationTop}>

              <View style={styles.recommendationIconBox}>

                <Image
                  source={iconRecommendation}
                  style={styles.recommendationIcon}
                  resizeMode="contain"
                />

              </View>


              <View style={styles.recommendationInfo}>

                <Text style={styles.recommendationTitle}>
                  Surat Rekomendasi
                </Text>

                <Text style={styles.recommendationName}>
                  Dr. Budi Santoso
                </Text>

                <Text style={styles.recommendationRole}>
                  Dosen Pembimbing
                </Text>

              </View>


              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.eyeButton}
                onPress={handleOpenRecommendation}
              >

                <Image
                  source={iconEye}
                  style={styles.eyeIcon}
                  resizeMode="contain"
                />

              </TouchableOpacity>

            </View>


            <View style={styles.quoteBox}>

              <Text style={styles.quoteText}>
                "Bagus merupakan mahasiswa yang memiliki kemampuan
                teknis yang sangat baik dan memiliki semangat belajar
                yang tinggi. Saya merekomendasikan Bagus untuk posisi
                ini."
              </Text>

            </View>

          </View>


          {/* PORTFOLIO HEADER */}
          <View style={styles.portfolioHeader}>

            <View style={styles.portfolioTitleRow}>

              <Image
                source={iconPortofolio}
                style={styles.portfolioIcon}
                resizeMode="contain"
              />

              <Text style={styles.portfolioTitle}>
                Portfolio
              </Text>

            </View>

            <Text style={styles.portfolioCount}>
              2 Project
            </Text>

          </View>


          {/* PORTFOLIO 1 */}
          <View style={styles.portfolioCard}>

            <Image
              source={portfolioAkademik}
              style={styles.portfolioImage}
              resizeMode="cover"
            />

            <View style={styles.portfolioContent}>

              <View style={styles.portfolioNameRow}>

                <Text style={styles.portfolioName}>
                  Sistem Informasi Akademik
                </Text>

                <View style={styles.techBadge}>

                  <Text style={styles.techText}>
                    React
                  </Text>

                </View>

              </View>


              <Text style={styles.portfolioDescription}>
                Sistem informasi akademik untuk mengelola data
                mahasiswa dan nilai.
              </Text>


              <View style={styles.portfolioMeta}>

                <Text style={styles.metaText}>
                  2024
                </Text>

                <Text style={styles.metaText}>
                  •
                </Text>

                <Text style={styles.metaText}>
                  Web Application
                </Text>

              </View>

            </View>

          </View>


          {/* PORTFOLIO 2 */}
          <View style={styles.portfolioCard}>

            <Image
              source={portfolioEcommerce}
              style={styles.portfolioImage}
              resizeMode="cover"
            />

            <View style={styles.portfolioContent}>

              <View style={styles.portfolioNameRow}>

                <Text style={styles.portfolioName}>
                  E-Commerce Platform
                </Text>

                <View style={styles.techBadge}>

                  <Text style={styles.techText}>
                    Next.js
                  </Text>

                </View>

              </View>


              <Text style={styles.portfolioDescription}>
                Platform e-commerce dengan fitur pembayaran dan
                manajemen produk.
              </Text>


              <View style={styles.portfolioMeta}>

                <Text style={styles.metaText}>
                  2024
                </Text>

                <Text style={styles.metaText}>
                  •
                </Text>

                <Text style={styles.metaText}>
                  Web Application
                </Text>

              </View>

            </View>

          </View>


          {/* ====================================================
              BOTTOM ACTION
              ==================================================== */}

          <View style={styles.bottomContainer}>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.acceptButton}
              onPress={() =>
                navigation.navigate('VerifikasiAkademik', {
                  candidate: {
                    id: candidateId,
                    name: candidateName,
                    nim: candidateNim,
                    major: candidateMajor,
                    semester: candidateSemester,
                    position: candidatePosition,
                    photo: candidate?.photo ?? fotoBagus,
                  },
                  onRejectCandidate,
                })
              }
            >

              <Image
                source={iconAccept}
                style={styles.acceptIcon}
                resizeMode="contain"
              />

              <Text style={styles.acceptText}>
                Terima & Loloskan ke Wawancara
              </Text>

            </TouchableOpacity>


            <View style={styles.bottomRow}>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.contactButton}
                onPress={() =>
                  navigation.navigate('ChatDetail', {
                    candidate: candidate ?? {
                      id: candidateId,
                      name: candidateName,
                      nim: candidateNim,
                      major: candidateMajor,
                      semester: candidateSemester,
                      position: candidatePosition,
                      photo: fotoBagus,
                    },
                  })
                }
              >

                <Image
                  source={iconChat}
                  style={styles.bottomIcon}
                  resizeMode="contain"
                />

                <Text style={styles.contactText}>
                  Hubungi
                </Text>

              </TouchableOpacity>


              <TouchableOpacity
                activeOpacity={0.85}
                disabled={isSubmittingReject}
                style={styles.rejectButton}
                onPress={handleRejectApplicant}
              >

                <Text style={styles.rejectX}>
                  ×
                </Text>

                <Text style={styles.rejectText}>
                  {isSubmittingReject ? 'Memproses...' : 'Tolak Lamaran'}
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </ScrollView>

        {/* ====================================================
            MODAL PREVIEW DOKUMEN (CV & SURAT REKOMENDASI)
            ==================================================== */}

        <Modal
          visible={documentPreview.visible}
          transparent
          animationType="fade"
          onRequestClose={() =>
            setDocumentPreview(prev => ({...prev, visible: false}))
          }
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>
                {documentPreview.title}
              </Text>

              <Text style={styles.modalSubtitle}>
                {documentPreview.subtitle}
              </Text>

              <View style={styles.modalDocBox}>
                <Text style={styles.modalFileName}>
                  {documentPreview.fileName}
                </Text>

                <Text style={styles.modalSummary}>
                  {documentPreview.summary}
                </Text>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.modalSecondaryButton}
                  onPress={() =>
                    setDocumentPreview(prev => ({...prev, visible: false}))
                  }
                >
                  <Text style={styles.modalSecondaryText}>
                    Tutup
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.modalPrimaryButton}
                  onPress={() =>
                    handleOpenExternalDocument(documentPreview.url)
                  }
                >
                  <Text style={styles.modalPrimaryText}>
                    Buka Dokumen ↗
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

      </View>

    </SafeAreaView>
  );
};

/* ============================================================
  STYLES
  ============================================================ */

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F7FAFD',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7FAFD',
  },

  header: {
    height: 102,
    backgroundColor: '#F7FAFD',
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

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 20,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E9EEF2',
    padding: 14,
    marginBottom: 12,
  },

  profileTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  profilePhoto: {
    width: 64,
    height: 64,
    borderRadius: 7,
    backgroundColor: '#E6E9EB',
  },

  profileInfo: {
    flex: 1,
    marginLeft: 11,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  profileName: {
    color: '#102C3E',
    fontSize: 20,
    fontWeight: '800',
  },

  verifiedIcon: {
    width: 19,
    height: 19,
    marginLeft: 5,
  },

  nim: {
    color: '#394C58',
    fontSize: 13,
    marginTop: 3,
  },

  major: {
    color: '#176087',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },

  detailText: {
    color: '#5E686F',
    fontSize: 12,
    marginTop: 3,
  },

  statusBox: {
    marginTop: 11,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#EEF6FD',
  },

  statusRow: {
    minHeight: 31,
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusLabel: {
    width: 91,
    color: '#56636C',
    fontSize: 12,
  },

  statusValue: {
    flex: 1,
    color: '#0E4C6D',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'right',
  },

  waitingBadge: {
    paddingHorizontal: 10,
    height: 27,
    borderRadius: 14,
    backgroundColor: '#B7E3FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  waitingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#267BA5',
    marginRight: 5,
  },

  waitingText: {
    color: '#25627F',
    fontSize: 10.5,
    fontWeight: '600',
  },

  section: {
    marginBottom: 11,
  },

  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 2,
  },

  sectionIcon: {
    width: 19,
    height: 19,
    marginRight: 5,
  },

  sectionTitle: {
    color: '#102C3E',
    fontSize: 19,
    fontWeight: '800',
  },

  cvCard: {
    minHeight: 54,
    backgroundColor: '#DDEFFF',
    borderRadius: 9,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cvLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },

  documentIcon: {
    width: 22,
    height: 22,
    marginRight: 8,
  },

  cvName: {
    flex: 1,
    color: '#16445C',
    fontSize: 15,
    fontWeight: '500',
  },

  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  downloadText: {
    color: '#35647B',
    fontSize: 12,
    fontWeight: '600',
  },

  externalIcon: {
    color: '#35647B',
    fontSize: 19,
    marginLeft: 2,
  },

  recommendationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E9EEF2',
    padding: 12,
    marginBottom: 12,
  },

  recommendationTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  recommendationIconBox: {
    width: 42,
    height: 42,
    borderRadius: 9,
    backgroundColor: '#DDEFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  recommendationIcon: {
    width: 23,
    height: 23,
  },

  recommendationInfo: {
    flex: 1,
    marginLeft: 10,
  },

  recommendationTitle: {
    color: '#102C3E',
    fontSize: 16,
    fontWeight: '800',
  },

  recommendationName: {
    color: '#59656D',
    fontSize: 12,
    marginTop: 3,
  },

  recommendationRole: {
    color: '#667078',
    fontSize: 11,
    marginTop: 2,
  },

  eyeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E1F0FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  eyeIcon: {
    width: 18,
    height: 18,
  },

  quoteBox: {
    backgroundColor: '#E8F3FF',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginTop: 9,
  },

  quoteText: {
    color: '#52616B',
    fontSize: 12,
    lineHeight: 17,
    fontStyle: 'italic',
  },

  portfolioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingHorizontal: 2,
  },

  portfolioTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  portfolioIcon: {
    width: 19,
    height: 19,
    marginRight: 5,
  },

  portfolioTitle: {
    color: '#102C3E',
    fontSize: 19,
    fontWeight: '800',
  },

  portfolioCount: {
    color: '#68747B',
    fontSize: 12,
  },

  portfolioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E9EEF2',
    padding: 10,
    flexDirection: 'row',
    marginBottom: 9,
  },

  portfolioImage: {
    width: 70,
    height: 62,
    borderRadius: 6,
    backgroundColor: '#E6E9EB',
  },

  portfolioContent: {
    flex: 1,
    marginLeft: 10,
  },

  portfolioNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  portfolioName: {
    flex: 1,
    color: '#102C3E',
    fontSize: 15,
    fontWeight: '800',
  },

  techBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: '#DCEEFF',
    marginLeft: 4,
  },

  techText: {
    color: '#25627F',
    fontSize: 9.5,
    fontWeight: '600',
  },

  portfolioDescription: {
    color: '#59656D',
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 4,
  },

  portfolioMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  metaText: {
    color: '#69747B',
    fontSize: 10,
    marginRight: 9,
  },

  bottomContainer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4E9ED',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
  },

  acceptButton: {
    height: 43,
    borderRadius: 8,
    backgroundColor: '#06374F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },

  acceptIcon: {
    width: 18,
    height: 18,
    marginRight: 6,
  },

  acceptText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  bottomRow: {
    flexDirection: 'row',
    gap: 7,
  },

  contactButton: {
    flex: 1,
    height: 37,
    borderRadius: 8,
    backgroundColor: '#DDEFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },

  contactText: {
    color: '#15445E',
    fontSize: 11,
    fontWeight: '700',
  },

  rejectButton: {
    flex: 1,
    height: 37,
    borderRadius: 8,
    backgroundColor: '#E8F3FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  rejectX: {
    color: '#D32F2F',
    fontSize: 19,
    marginRight: 4,
  },

  rejectText: {
    color: '#B62C31',
    fontSize: 11,
    fontWeight: '700',
  },

  /* ==========================================================
     MODAL DOKUMEN
     ========================================================== */

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(16, 44, 62, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },

  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E4EBF1',
  },

  modalTitle: {
    color: '#102C3E',
    fontSize: 17,
    fontWeight: '800',
  },

  modalSubtitle: {
    color: '#5C6972',
    fontSize: 12,
    marginTop: 2,
  },

  modalDocBox: {
    backgroundColor: '#EEF6FD',
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
  },

  modalFileName: {
    color: '#0E4C6D',
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 6,
  },

  modalSummary: {
    color: '#394C58',
    fontSize: 12.5,
    lineHeight: 18,
  },

  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 14,
  },

  modalSecondaryButton: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#EEF2F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalSecondaryText: {
    color: '#394C58',
    fontSize: 12.5,
    fontWeight: '700',
  },

  modalPrimaryButton: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#06374F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalPrimaryText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },

});

export default VerifikasiPelamarScreen;