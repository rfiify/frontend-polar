import { pick, types } from '@react-native-documents/picker';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { applicationsApi } from '../services/applications.api';
import { profileApi } from '../services/profile.api';
import { reviewsApi } from '../services/reviews.api';

type Props = {
  navigation?: any;
  route?: any;
};

export default function LamarLowonganMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [cvFile, setCvFile] = useState<any>(null);
  const [portfolioFile, setPortfolioFile] = useState<any>(null);
  const [githubFile, setGithubFile] = useState<any>(null);
  const [profile, setProfile] = useState<Record<string, any>>({});
  const [reviews, setReviews] = useState<any[]>([]);
  const [averageRating, setAverageRating] = useState(0);

  const job = route?.params?.job || { title: 'Lowongan tidak tersedia', shortCompany: '-', company: '-' };

  React.useEffect(() => {
    Promise.allSettled([profileApi.getAccount(), profileApi.getProfile()]).then(results => {
      const account = results[0].status === 'fulfilled' ? (results[0].value.data as Record<string, any>) : {};
      const student = results[1].status === 'fulfilled' ? ((results[1].value.data as Record<string, any>) || {}) : {};
      setProfile({ ...student, email: account?.email || student?.email });
      const studentId = student.id || student.user_id;
      if (studentId) {
        reviewsApi.studentReviews(studentId).then(result => {
          const rows = Array.isArray(result.data) ? result.data : [];
          setReviews(rows);
          const numeric = rows.map((row: any) => Number(row.rating || 0)).filter((value: number) => value > 0);
          setAverageRating(numeric.length ? numeric.reduce((sum, value) => sum + value, 0) / numeric.length : 0);
        }).catch(() => { setReviews([]); setAverageRating(0); });
      }
    });
  }, []);

  const handleKirimLamaran = async () => {
    const jobId = route?.params?.job?.id;
    if (!jobId) {
      Alert.alert('Lowongan Tidak Valid', 'Buka lamaran ini dari daftar lowongan terlebih dahulu.');
      return;
    }

    if (!cvFile) { Alert.alert('CV Wajib', 'Pilih berkas CV dalam format PDF, DOC, atau DOCX.'); return; }
    if (!coverLetter.trim()) { Alert.alert('Validasi', 'Isi surat lamaran atau ringkasan motivasi Anda.'); return; }
    const form = new FormData();
    form.append('cover_letter', coverLetter.trim());
    form.append('cv', { uri: cvFile.uri, name: cvFile.name || 'CV.pdf', type: cvFile.type || 'application/pdf' } as any);

    try {
      setSubmitting(true);

      // Kirim CV dan surat lamaran melalui endpoint multipart aplikasi
      await applicationsApi.apply(jobId, { cover_letter: coverLetter.trim() }, form);

      setIsSubmitted(true);
    } catch (error: any) {
      Alert.alert('Gagal Mengirim Lamaran', error?.message || 'Lamaran tidak dapat dikirim.');
    } finally {
      setSubmitting(false);
    }
  };

  const pickCv = async () => {
    try {
      const result: any = await pick({ type: [types.pdf, types.doc, types.docx], allowMultiSelection: false, copyTo: 'cachesDirectory' });
      const selected = Array.isArray(result) ? result[0] : result;
      if (!selected) return;
      if (selected.size && Number(selected.size) > 10 * 1024 * 1024) { Alert.alert('Ukuran Terlalu Besar', 'CV maksimal 10 MB.'); return; }
      setCvFile(selected);
    } catch (error: any) {
      const cancelled = error?.code === 'DOCUMENT_PICKER_CANCELED' || error?.code === 'OPERATION_CANCELED' || String(error?.message || '').toLowerCase().includes('cancel');
      if (!cancelled) Alert.alert('Gagal Memilih CV', error?.message || 'CV tidak dapat dipilih.');
    }
  };

  const handleFilePick = async (type: 'cv' | 'portfolio' | 'github') => {
    try {
      const picked: any = await pick({ title: 'Pilih Berkas', type: types.pdf, allowMultiSelection: false, copyTo: 'cachesDirectory' });
      const result: any = Array.isArray(picked) ? picked[0] : picked;

      if (result?.uri) {
        if (type === 'cv') {
          setCvFile(result);
        } else if (type === 'portfolio') {
          setPortfolioFile(result);
        } else if (type === 'github') {
          setGithubFile(result);
        }
      }
    } catch (error) {
      console.log('File picking error: ', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.topBarTextCol}>
          <Text style={styles.topBarTitle}>Lamar Lowongan</Text>
          <Text style={styles.topBarSubtitle} numberOfLines={1}>
            {job.title} - {job.shortCompany || 'Lowongan'}
          </Text>
        </View>
      </View>

      {isSubmitted ? (
        /* ==================== TAMPILAN SETELAH LAMARAN TERKIRIM ==================== */
        <>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Banner Navy: Lamaran Terkirim */}
            <View style={styles.submittedTopBanner}>
              <View style={styles.submittedMintCircle}>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.submittedMintCheckAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.submittedBannerText}>Lamaran Terkirim</Text>
            </View>

            {/* Kartu Ringkasan Lowongan */}
            <View style={styles.jobSummaryCard}>
              <View style={[styles.jobSummaryTop, { marginBottom: 0 }]}>
                <View style={styles.buildingIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/office.png')}
                    style={styles.buildingAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.jobSummaryMeta}>
                  <Text style={styles.jobTitle} numberOfLines={1}>
                    {job.title}
                  </Text>
                  <Text style={styles.jobCompany} numberOfLines={1}>
                    {job.company}
                  </Text>
                </View>
              </View>
            </View>

            {/* Kartu Konfirmasi: Lamaran Berhasil Terkirim! */}
            <View style={styles.successConfirmCard}>
              <View style={styles.successBigCircle}>
                <View style={styles.successInnerRing}>
                  <Image
                    source={require('../assets/Mahasiswa/checkbox.png')}
                    style={styles.successBigCheckAsset}
                    resizeMode="contain"
                  />
                </View>
              </View>

              <View style={styles.successTextCol}>
                <Text style={styles.successTitle}>
                  Lamaran Berhasil Terkirim!
                </Text>
                <Text style={styles.successDesc}>
                  Berkas Anda telah diterima oleh sistem dan lamaran saat ini menunggu proses review {String(job.company || 'perusahaan')}.
                </Text>
              </View>
            </View>

            {/* Kartu: Berkas yang Diserahkan */}
            <View style={styles.cardSection}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionTitleLeft}>
                  <Image
                    source={require('../assets/Mahasiswa/folder.png')}
                    style={styles.sectionHeaderAssetIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionHeaderTitle}>
                    Berkas yang Diserahkan
                  </Text>
                </View>
                <Text style={styles.fourItemsText}>{cvFile ? '1 Berkas Terlampir' : '0 Berkas Terlampir'}</Text>
              </View>

              {/* Item 1: CV */}
              <TouchableOpacity style={styles.docItemBox} activeOpacity={0.8}>
                <View style={styles.docIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/document.png')}
                    style={styles.docAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docMeta}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    {cvFile?.name || 'Belum ada CV dipilih'}
                  </Text>
                  <Text style={styles.docSubtitle}>
                    {cvFile?.size ? `${(Number(cvFile.size) / 1024 / 1024).toFixed(1)} MB` : 'Ukuran tidak tersedia'} • CV Lamaran
                  </Text>
                </View>
                <View style={styles.roundActionCircle}>
                  <Image
                    source={require('../assets/Mahasiswa/eye-open.png')}
                    style={styles.docActionAssetIcon}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity>

              {/* Item 2: 3 Proyek Terverifikasi POLAR */}
              <View style={styles.docItemBox}>
                <View style={styles.docIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/verified.png')}
                    style={styles.docAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docMeta}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    3 Proyek Terverifikasi POLAR
                  </Text>
                  <Text style={styles.docSubtitle}>
                    Rating 5.0 • Web Portal Alumni &{'\n'}AgroTech IoT
                  </Text>
                </View>
                <View style={styles.darkCheckCircle}>
                  <Image
                    source={require('../assets/Mahasiswa/checkbox.png')}
                    style={styles.darkCheckAssetIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* Item 3: Portofolio & GitHub */}
              <TouchableOpacity
                style={[styles.docItemBox, { marginBottom: 0 }]}
                activeOpacity={0.8}
                onPress={() => { const url = profile.portfolio_url || profile.website_url; if (url) Linking.openURL(String(url)); else Alert.alert('Belum Ada Portofolio', 'Lengkapi tautan portofolio pada profil mahasiswa.'); }}
              >
                <View style={styles.docIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/laptop.png')}
                    style={styles.docAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docMeta}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    Portofolio Mahasiswa
                  </Text>
                  <Text style={styles.docSubtitle}>
                    {profile.major || 'Program studi belum diisi'}
                  </Text>
                </View>
                <View style={styles.roundActionCircle}>
                  <Image
                    source={require('../assets/Mahasiswa/external-link.png')}
                    style={styles.docActionAssetIcon}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Bottom Bar: LIHAT STATUS DI MENU PROYEK SAYA */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={styles.submitButton}
              activeOpacity={0.85}
              onPress={() => navigation?.navigate('ProyekMahasiswa')}>
              <Image
                source={require('../assets/Mahasiswa/folder.png')}
                style={styles.submitButtonAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.submitButtonText}>
                LIHAT STATUS DI MENU PROYEK SAYA
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        /* ==================== TAMPILAN FORM LAMAR LOWONGAN ==================== */
        <>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Kartu Ringkasan Lowongan */}
            <View style={styles.jobSummaryCard}>
              <View style={[styles.jobSummaryTop, { marginBottom: 0 }]}>
                <View style={styles.buildingIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/office.png')}
                    style={styles.buildingAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.jobSummaryMeta}>
                  <Text style={styles.jobTitle} numberOfLines={1}>
                    {job.title}
                  </Text>
                  <Text style={styles.jobCompany} numberOfLines={1}>
                    {job.company}
                  </Text>
                </View>
              </View>
            </View>

            {/* Banner Info Sinkronisasi Otomatis */}
            <View style={styles.syncBanner}>
              <View style={styles.syncIconCircle}>
                <Image
                  source={require('../assets/Mahasiswa/laptopceklis.png')}
                  style={styles.syncAssetIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.syncTextCol}>
                <Text style={styles.syncBodyText}>
                  Data diri, portofolio, dan riwayat proyek telah disinkronkan
                  secara otomatis dari profil mahasiswa{' '}
                  <Text style={styles.syncBoldText}>POLAR</Text> Anda.
                </Text>
                <TouchableOpacity
                  activeOpacity={0.75}
                  onPress={() => navigation?.navigate('MenuAkunMahasiswa')}>
                  <Text style={styles.syncLinkText}>
                    Perbarui Data Profil →
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* SECTION: DATA PRIBADI & AKADEMIK */}
            <View style={styles.cardSection}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionTitleLeft}>
                  <Image
                    source={require('../assets/Mahasiswa/id-card.png')}
                    style={styles.sectionHeaderAssetIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionHeaderTitle}>
                    Data Pribadi & Akademik
                  </Text>
                </View>
                <View style={styles.autoFilledBadge}>
                  <Image
                    source={require('../assets/Mahasiswa/checkbox.png')}
                    style={styles.autoFilledCheckAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.autoFilledText}>Otomatis Terisi</Text>
                </View>
              </View>

              <View style={styles.studentInnerCard}>
                <View style={styles.avatarWrapper}>
                  <Image
                    source={profile.profile_photo ? { uri: String(profile.profile_photo) } : require('../assets/Mahasiswa/user-badge.png')}
                    style={styles.avatarImage}
                    resizeMode="cover"
                  />
                  <View style={styles.verifiedCheckBadge}>
                    <Image
                      source={require('../assets/Mahasiswa/checkbox.png')}
                      style={styles.verifiedCheckAsset}
                      resizeMode="contain"
                    />
                  </View>
                </View>

                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>{String(profile.name || 'Nama belum diisi')}</Text>
                  <Text style={styles.studentNim}>NIM: {String(profile.student_number || '-')}</Text>
                  <Text style={styles.studentMajor}>{String(profile.major || profile.title || 'Program studi belum diisi')}</Text>
                </View>
              </View>

              <View style={styles.detailRows}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Email Kampus</Text>
                  <Text style={styles.detailValue} numberOfLines={1}>
                    {String(profile.email || 'Email belum diisi')}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>WhatsApp</Text>
                  <Text style={styles.detailValue}>{String(profile.phone || profile.whatsapp || '-')}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Domisili</Text>
                  <Text style={styles.detailValue}>
                    {String(profile.address || '-')}
                  </Text>
                </View>
              </View>
            </View>

            {/* SECTION: DOKUMEN & PORTOFOLIO UTAMA */}
            <View style={styles.cardSection}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionTitleLeft}>
                  <Image
                    source={require('../assets/Mahasiswa/folder.png')}
                    style={styles.sectionHeaderAssetIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionHeaderTitle}>
                    Dokumen & Portofolio Utama
                  </Text>
                </View>
                <Text style={styles.filesReadyText}>3 Berkas Siap</Text>
              </View>

              <TouchableOpacity style={styles.docItemBox} activeOpacity={0.8}>
                <View style={styles.docIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/document.png')}
                    style={styles.docAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docMeta}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    {cvFile?.name || 'Belum ada CV dipilih'}
                  </Text>
                  <Text style={styles.docSubtitle}>
                    {cvFile?.size ? `${(Number(cvFile.size) / 1024 / 1024).toFixed(1)} MB` : 'Ukuran tidak tersedia'} • CV Lamaran
                  </Text>
                </View>
                <Image
                  source={require('../assets/Mahasiswa/eye-open.png')}
                  style={styles.docActionAssetIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.docItemBox}
                activeOpacity={0.8}
                onPress={() => { const url = profile.portfolio_url || profile.website_url; if (url) Linking.openURL(String(url)); else Alert.alert('Belum Ada Portofolio', 'Lengkapi tautan portofolio pada profil mahasiswa.'); }}
              >
                <View style={styles.docIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/globe.png')}
                    style={styles.docAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docMeta}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    Portofolio Mahasiswa
                  </Text>
                  <Text style={styles.docSubtitle}>
                    {String(profile.portfolio_url || profile.website_url || 'Belum ada tautan portofolio')}
                  </Text>
                </View>
                <Image
                  source={require('../assets/Mahasiswa/external-link.png')}
                  style={styles.docActionAssetIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.docItemBox}
                activeOpacity={0.8}
                onPress={() => { const url = profile.github_url || profile.github; if (url) Linking.openURL(String(url)); else Alert.alert('Belum Ada GitHub', 'Lengkapi tautan GitHub pada profil mahasiswa.'); }}
              >
                <View style={styles.docIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/laptop.png')}
                    style={styles.docAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docMeta}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    Profil GitHub Mahasiswa
                  </Text>
                  <Text style={styles.docSubtitle}>
                    {String(profile.github_url || profile.github || 'Belum ada tautan GitHub')}
                  </Text>
                </View>
                <Image
                  source={require('../assets/Mahasiswa/external-link.png')}
                  style={styles.docActionAssetIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addDocButton}
                activeOpacity={0.8}
                onPress={pickCv}>
                <Image
                  source={require('../assets/Mahasiswa/plus-circle.png')}
                  style={styles.addDocAssetIcon}
                  resizeMode="contain"
                />
                <Text style={styles.addDocText}>{cvFile?.name || 'Pilih CV (PDF/DOC/DOCX, maks. 10 MB)'}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardSection}>
              <Text style={styles.sectionHeaderTitle}>Surat Lamaran / Motivasi</Text>
              <TextInput
                value={coverLetter}
                onChangeText={setCoverLetter}
                placeholder="Tuliskan motivasi dan ringkasan pengalaman Anda..."
                placeholderTextColor="#94A3B8"
                multiline
                style={{ minHeight: 110, marginTop: 10, borderWidth: 1, borderColor: '#DDE8F0', borderRadius: 10, padding: 12, backgroundColor: '#FFFFFF', textAlignVertical: 'top', color: '#1E293B' }}
              />
            </View>

            {/* SECTION: ULASAN & TESTIMONI KLIEN */}
            <View style={styles.cardSection}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionTitleLeft}>
                  <Image
                    source={require('../assets/Mahasiswa/chat-review.png')}
                    style={styles.sectionHeaderAssetIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionHeaderTitle}>
                    Ulasan & Testimoni Klien
                  </Text>
                </View>
                <View style={styles.starScorePill}>
                  <Image
                    source={require('../assets/Mahasiswa/star.png')}
                    style={styles.starPillAssetIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.starScorePillText}>{averageRating ? averageRating.toFixed(1) : '0.0'}</Text>
                </View>
              </View>

              <View style={styles.reviewsInnerContainer}>
                <View style={styles.subReviewHeader}>
                  <View style={styles.subReviewTitleRow}>
                    <Image
                      source={require('../assets/Mahasiswa/star.png')}
                      style={styles.subReviewStarAsset}
                      resizeMode="contain"
                    />
                    <Text style={styles.subReviewTitle}>
                      Rating & Ulasan Klien
                    </Text>
                  </View>
                  <TouchableOpacity activeOpacity={0.75}>
                    <Text style={styles.seeAllReviewsText}>
                      Lihat Semua (28)
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.ratingSummaryBox}>
                  <View style={styles.ratingLeftCol}>
                    <Text style={styles.bigScoreText}>{averageRating ? averageRating.toFixed(1) : '0.0'}</Text>
                    <View style={styles.fiveStarsRow}>
                      {[1, 2, 3, 4, 5].map(idx => (
                        <Image
                          key={idx}
                          source={require('../assets/Mahasiswa/star.png')}
                          style={styles.fiveStarAssetIcon}
                          resizeMode="contain"
                        />
                      ))}
                    </View>
                    <Text style={styles.totalReviewsText}>{reviews.length} Ulasan</Text>
                  </View>

                  <View style={styles.ratingDivider} />

                  <View style={styles.ratingRightCol}>
                    <View style={styles.metricRow}>
                      <Text style={styles.metricLabel}>Kualitas Desain</Text>
                      <Text style={styles.metricValue}>{averageRating ? averageRating.toFixed(1) : '0.0'}</Text>
                    </View>
                    <View style={styles.progressBarTrack}>
                      <View style={styles.progressBarFill} />
                    </View>
                  </View>
                </View>

                {reviews.length > 0 ? (
                  <View style={styles.testimonialCard}>
                    <Text style={styles.testimonialQuote}>{String(reviews[0].comment || 'Tidak ada komentar ulasan.')}</Text>
                    <Text style={styles.testimonialDate}>{Number(reviews[0].rating || 0).toFixed(1)} dari 5 • {String(reviews[0].client_name || reviews[0].reviewer_name || 'Klien')}</Text>
                  </View>
                ) : (
                  <View style={styles.testimonialCard}><Text style={styles.testimonialQuote}>Belum ada ulasan klien untuk mahasiswa ini.</Text></View>
                )}
              </View>
            </View>
          </ScrollView>

          {/* Bottom Bar: KIRIM LAMARAN SEKARANG */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={[styles.submitButton, submitting && { opacity: 0.6 }]}
              activeOpacity={0.85}
              disabled={submitting}
              onPress={handleKirimLamaran}>
              <Image
                source={require('../assets/Mahasiswa/send.png')}
                style={styles.submitButtonAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.submitButtonText}>
                {submitting ? 'MENGIRIM LAMARAN...' : 'KIRIM LAMARAN SEKARANG'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // TOP BAR
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  topBarTextCol: {
    flex: 1,
  },
  topBarTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
  },
  topBarSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },

  // ==================== SUBMITTED STATE STYLES ====================
  submittedTopBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F2942',
    borderRadius: 10,
    paddingVertical: 11,
    marginBottom: 14,
    gap: 8,
  },
  submittedMintCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#99F6E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submittedMintCheckAsset: {
    width: 10,
    height: 10,
    tintColor: '#0F2942',
  },
  submittedBannerText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: '#FFFFFF',
  },

  successConfirmCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#CBE0F2',
    marginBottom: 16,
    gap: 14,
  },
  successBigCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#0F2942',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  successInnerRing: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#99F6E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successBigCheckAsset: {
    width: 13,
    height: 13,
    tintColor: '#99F6E4',
  },
  successTextCol: {
    flex: 1,
  },
  successTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
    marginBottom: 6,
  },
  successDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 19,
  },

  fourItemsText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#286184',
  },
  roundActionCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkCheckCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#0F2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkCheckAssetIcon: {
    width: 11,
    height: 11,
    tintColor: '#FFFFFF',
  },

  // JOB SUMMARY CARD
  jobSummaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  jobSummaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  buildingIconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buildingAssetIcon: {
    width: 20,
    height: 20,
    tintColor: '#0F2942',
  },
  jobSummaryMeta: {
    flex: 1,
  },
  jobTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  jobCompany: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },

  // SYNC BANNER
  syncBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EBF4FA',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#D6E6F4',
    marginBottom: 14,
    gap: 10,
  },
  syncIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  syncAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#0F2942',
  },
  syncTextCol: {
    flex: 1,
  },
  syncBodyText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#1E3A5F',
    lineHeight: 17,
  },
  syncBoldText: {
    fontFamily: 'Inter-Bold',
    color: '#0F2942',
  },
  syncLinkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0F2942',
    marginTop: 5,
  },

  // CARD SECTIONS
  cardSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionHeaderAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#0F2942',
  },
  sectionHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },
  autoFilledBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  autoFilledCheckAsset: {
    width: 10,
    height: 10,
    tintColor: '#1D4E6E',
  },
  autoFilledText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#1D4E6E',
  },

  // STUDENT INNER CARD
  studentInnerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    padding: 12,
    gap: 12,
    marginBottom: 12,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#CBD5E1',
  },
  verifiedCheckBadge: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#15344E',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedCheckAsset: {
    width: 8,
    height: 8,
    tintColor: '#FFFFFF',
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
  },
  studentNim: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 1,
  },
  studentMajor: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#286184',
    marginTop: 2,
  },

  detailRows: {
    gap: 9,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  detailValue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F172A',
    maxWidth: '65%',
    textAlign: 'right',
  },

  // DOKUMEN & PORTOFOLIO
  filesReadyText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  docItemBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  docIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#0F2942',
  },
  docMeta: {
    flex: 1,
  },
  docTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  docSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 15,
  },
  docActionAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#286184',
  },
  addDocButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#94A3B8',
    borderRadius: 10,
    paddingVertical: 11,
    gap: 6,
    marginTop: 2,
  },
  addDocAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#0F2942',
  },
  addDocText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F2942',
  },

  // ULASAN & TESTIMONI KLIEN
  starScorePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  starPillAssetIcon: {
    width: 11,
    height: 11,
    tintColor: '#D97706',
  },
  starScorePillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#D97706',
  },
  reviewsInnerContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  subReviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  subReviewTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  subReviewStarAsset: {
    width: 14,
    height: 14,
    tintColor: '#0F172A',
  },
  subReviewTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  seeAllReviewsText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0284C7',
  },
  ratingSummaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  ratingLeftCol: {
    alignItems: 'center',
    paddingRight: 12,
  },
  bigScoreText: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    color: '#0F172A',
  },
  fiveStarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 2,
  },
  fiveStarAssetIcon: {
    width: 11,
    height: 11,
    tintColor: '#F59E0B',
  },
  totalReviewsText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  ratingDivider: {
    width: 1,
    height: 44,
    backgroundColor: '#E2E8F0',
    marginRight: 12,
  },
  ratingRightCol: {
    flex: 1,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  metricLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
  },
  metricValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
  },
  progressBarTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  progressBarFill: {
    width: '100%',
    height: '100%',
    backgroundColor: '#15344E',
    borderRadius: 3,
  },

  // TESTIMONIAL CARDS
  testimonialCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  singleStarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  singleStarAssetIcon: {
    width: 12,
    height: 12,
    tintColor: '#F59E0B',
  },
  singleStarScore: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#F59E0B',
  },
  clientHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  clientAvatarCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#15344E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clientAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#FFFFFF',
  },
  clientMeta: {
    flex: 1,
  },
  clientName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  clientProject: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  testimonialQuote: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#334155',
    lineHeight: 17,
    marginBottom: 8,
  },
  testimonialDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  testimonialCalendarAsset: {
    width: 12,
    height: 12,
    tintColor: '#64748B',
  },
  testimonialDate: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },

  // BOTTOM BAR
  bottomBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
  },
  submitButtonAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  submitButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
});