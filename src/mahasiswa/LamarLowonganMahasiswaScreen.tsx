import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { applicationsApi } from '../services/applications.api';
import { profileApi } from '../services/profile.api';

const ASSETS = {
  backArrow: require('../assets/Mahasiswa/lamarlowongan/ic-back.png'),
  building: require('../assets/Mahasiswa/lamarlowongan/ic-building.png'),
  laptopSync: require('../assets/Mahasiswa/lamarlowongan/ic-laptop-sync.png'),
  arrowRight: require('../assets/Mahasiswa/lamarlowongan/arrow-right.png'),
  idBadge: require('../assets/Mahasiswa/lamarlowongan/ic-id-badge.png'),
  verifiedBadge: require('../assets/Mahasiswa/lamarlowongan/ic-verified.png'),
  checkDark: require('../assets/Mahasiswa/lamarlowongan/checkb.png'),
  avatarPhoto: require('../assets/Mahasiswa/lamarlowongan/avatar-rayhan.png'),
  folderDocs: require('../assets/Mahasiswa/lamarlowongan/ic-folder-docs.png'),
  docFile: require('../assets/Mahasiswa/lamarlowongan/document.png'),
  eyeOpen: require('../assets/Mahasiswa/lamarlowongan/eye-open.png'),
  globe: require('../assets/Mahasiswa/lamarlowongan/globe.png'),
  terminalCode: require('../assets/Mahasiswa/lamarlowongan/ic-terminal.png'),
  externalLink: require('../assets/Mahasiswa/lamarlowongan/external-link.png'),
  plusCircle: require('../assets/Mahasiswa/lamarlowongan/ic-plus-circle.png'),
  reviewChat: require('../assets/Mahasiswa/lamarlowongan/ic-review-chat.png'),
  starGold: require('../assets/Mahasiswa/lamarlowongan/ic-star.png'),
  starOutline: require('../assets/Mahasiswa/lamarlowongan/ic-star-outline.png'),
  calendar: require('../assets/Mahasiswa/lamarlowongan/calendar.png'),
  sendWhite: require('../assets/Mahasiswa/lamarlowongan/send.png'),
  salaryCash: require('../assets/Mahasiswa/lamarlowongan/ic-salary.png'),
  folderStar: require('../assets/Mahasiswa/lamarlowongan/ic-folder-star.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

type DocumentItem = {
  id: string;
  title: string;
  subtitle: string;
  iconType: 'doc' | 'globe' | 'terminal';
  actionType: 'preview' | 'url';
  url?: string;
  uri?: string;
};

type ReviewItem = {
  id: string;
  rating: string;
  initials: string;
  avatarBg: string;
  authorName: string;
  authorMeta: string;
  quote: string;
  timeAgo: string;
};

const INITIAL_DOCS: DocumentItem[] = [
  {
    id: 'cv',
    title: 'CV_Muhammad_Rayhan_2025.',
    subtitle: '2.4 MB • Terverifikasi Akademik\nKampus',
    iconType: 'doc',
    actionType: 'preview',
  },
  {
    id: 'portfolio',
    title: 'rayhanpratama.dev',
    subtitle: 'Web Portfolio Interaktif (Next.js 14)',
    iconType: 'globe',
    actionType: 'url',
    url: 'https://rayhanpratama.dev',
  },
  {
    id: 'github',
    title: 'github.com/rayhan-pratama',
    subtitle: '18 Repositori Publik • Kontributor Aktif',
    iconType: 'terminal',
    actionType: 'url',
    url: 'https://github.com/rayhan-pratama',
  },
];

const CLIENT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    rating: '5.0',
    initials: 'KL',
    avatarBg: '#1D435A',
    authorName: 'Koperasi Kopi Lambar',
    authorMeta: 'Klien UMKM • Proyek Mobile Dashboard',
    quote:
      '"Karya mas Rian sangat rapi. Struktur Auto-Layout\ndi Figma sangat memudahkan tim developer kami di\nBandar Lampung. Komunikasi santun dan selalu\ntepat waktu sesuai deadline."',
    timeAgo: '12 hari yang lalu',
  },
  {
    id: 'rev-2',
    rating: '4.9',
    initials: 'KD',
    avatarBg: '#2C6975',
    authorName: 'PT Kreasi Digital Sumatra',
    authorMeta: 'Industri Kreatif • UI Redesign',
    quote:
      '"Mahasiswa vokasi Polinela terbukti punya skill set\nstandar industri. Riset layout ringkas dan hasil\nhandoff komponen token CSS sangat memuaskan."',
    timeAgo: '3 minggu yang lalu',
  },
];

function formatFileSize(bytes?: number | null): string {
  if (!bytes || bytes <= 0) {
    return 'Berkas Lokal';
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 0.1) {
    return `${mb.toFixed(1)} MB`;
  }
  const kb = Math.max(1, Math.round(bytes / 1024));
  return `${kb} KB`;
}

export default function LamarLowonganMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const paramJob = route?.params?.job;
  const jobTitle = paramJob?.title || 'Frontend Web Developer Intern';
  const companyShort =
    paramJob?.companyShort || 'PT Telkom Indonesia (Persero) Tbk - Witel Lam';
  const salaryRange =
    paramJob?.salaryRange || 'Rp 3.500.000 - Rp 4.500.000 /bln';

  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [studentProfile, setStudentProfile] = useState<any>(null);
  const [accountEmail, setAccountEmail] = useState<string>('-');
  const [portfolioCount, setPortfolioCount] = useState<number>(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      profileApi.getAccount().catch(() => null),
      profileApi.getStudentProfile().catch(() => null),
      profileApi.getStudentDocuments().catch(() => null),
      profileApi.getStudentPortfolios().catch(() => null),
    ]).then(([accRes, profRes, docsRes, portRes]: any[]) => {
      if (!mounted) return;
      if (accRes?.data?.email) setAccountEmail(accRes.data.email);
      const p = profRes?.data;
      if (p) setStudentProfile(p);
      const items: DocumentItem[] = [];
      if (p?.cv_url) {
        items.push({
          id: 'cv-main',
          title: String(p.cv_url).split('/').pop() || 'CV_Mahasiswa.pdf',
          subtitle: 'CV Utama • Tersimpan di Database POLAR',
          iconType: 'doc',
          actionType: 'preview',
          url: p.cv_url,
        });
      }
      const docRows = Array.isArray(docsRes?.data) ? docsRes.data : [];
      docRows.forEach((d: any, idx: number) => {
        items.push({
          id: `doc-${d.id_student_document || idx}`,
          title: d.file_name || 'Dokumen_Mahasiswa.pdf',
          subtitle: `${d.document_type || 'DOKUMEN'} • ${d.verification_status || 'VERIFIED'}`,
          iconType: 'doc',
          actionType: 'preview',
          url: d.file_url,
        });
      });
      if (p?.portfolio_url) {
        items.push({
          id: 'portfolio-url',
          title: p.portfolio_url.replace(/^https?:\/\//, ''),
          subtitle: 'Tautan Portofolio Mahasiswa',
          iconType: 'globe',
          actionType: 'url',
          url: p.portfolio_url,
        });
      }
      if (p?.github_url) {
        items.push({
          id: 'github-url',
          title: p.github_url.replace(/^https?:\/\//, ''),
          subtitle: 'Profil GitHub Mahasiswa',
          iconType: 'terminal',
          actionType: 'url',
          url: p.github_url,
        });
      }
      const ports = Array.isArray(portRes?.data) ? portRes.data : [];
      setPortfolioCount(ports.length);
      if (ports.length > 0 && !p?.portfolio_url) {
        items.push({
          id: 'polar-portfolios',
          title: `${ports.length} Karya Portofolio POLAR`,
          subtitle: ports.slice(0, 2).map((x: any) => x.title).join(', '),
          iconType: 'globe',
          actionType: 'preview',
        });
      }
      setDocuments(items);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const appendPickedFile = (
    name: string,
    sizeLabel: string,
    uri?: string,
  ) => {
    setDocuments(prev => [
      ...prev,
      {
        id: `picked-${Date.now()}-${prev.length}`,
        title: name,
        subtitle: `${sizeLabel} • File dari Perangkat`,
        iconType: 'doc',
        actionType: 'preview',
        uri,
      },
    ]);
  };

  const handleAddDocument = async () => {
    try {
      const docPickerModule: any = await import(
        '@react-native-documents/picker'
      );
      const pickFn = docPickerModule?.pick || docPickerModule?.default?.pick;
      if (typeof pickFn === 'function') {
        const results = await pickFn({
          allowMultiSelection: false,
        });
        const picked = Array.isArray(results) ? results[0] : results;
        if (picked?.name || picked?.uri) {
          appendPickedFile(
            picked.name || 'Dokumen_Terpilih.pdf',
            formatFileSize(picked.size),
            picked.uri,
          );
          return;
        }
      }
    } catch (err: any) {
      const message = String(err?.message || '').toLowerCase();
      if (
        message.includes('cancel') ||
        err?.code === 'DOCUMENT_PICKER_CANCELED' ||
        err?.code === 'OPERATION_CANCELED'
      ) {
        return;
      }
    }

    Alert.alert(
      'Unggah Berkas',
      'Gunakan menu Profil > Informasi Akademik atau pilih paket document picker perangkat untuk melampirkan berkas tambahan.',
      [{ text: 'Mengerti' }],
    );
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmitApplication = async () => {
    if (submitting) return;
    const jobId = route?.params?.jobId || route?.params?.job?.id_job || route?.params?.job?.id;
    if (!jobId || isNaN(Number(jobId))) {
      Alert.alert('Lowongan Tidak Valid', 'ID lowongan tidak ditemukan.');
      return;
    }
    try {
      setSubmitting(true);
      const pickedCv = documents.find(d => d.uri);
      if (pickedCv?.uri) {
        const form = new FormData();
        form.append('cover_letter', 'Lamaran dikirim melalui aplikasi mobile POLAR.');
        form.append('cv', {
          uri: pickedCv.uri,
          name: pickedCv.title || 'cv.pdf',
          type: 'application/pdf',
        } as any);
        await applicationsApi.apply(jobId, {}, form);
      } else {
        await applicationsApi.apply(jobId, {
          cover_letter: 'Lamaran dikirim melalui aplikasi mobile POLAR.',
        });
      }
      setIsSubmitted(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Mengirim Lamaran',
        err?.message || 'Tidak dapat mengirim lamaran ke server.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const renderDocIcon = (type: DocumentItem['iconType']) => {
    if (type === 'globe') {
      return (
        <Image
          source={ASSETS.globe}
          style={styles.docLeadIcon}
          resizeMode="contain"
        />
      );
    }
    if (type === 'terminal') {
      return (
        <Image
          source={ASSETS.terminalCode}
          style={styles.docLeadIcon}
          resizeMode="contain"
        />
      );
    }
    return (
      <Image
        source={ASSETS.docFile}
        style={styles.docLeadIcon}
        resizeMode="contain"
      />
    );
  };

  const submittedAttachmentCount = Math.max(4, documents.length + 1);

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* Top Header */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => {
            if (isSubmitted) {
              setIsSubmitted(false);
            } else {
              navigation?.goBack();
            }
          }}>
          <Image
            source={ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View style={styles.topBarTitleCol}>
          <Text style={styles.topBarTitle} numberOfLines={1}>
            Lamar Lowongan
          </Text>
          <Text style={styles.topBarSubtitle} numberOfLines={1}>
            {jobTitle} - PT Telkom
          </Text>
        </View>
      </View>

      {isSubmitted ? (
        /* ==================== HALAMAN LAMARAN TERKIRIM ==================== */
        <>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Banner Status Terkirim */}
            <View style={styles.submittedBanner}>
              <View style={styles.submittedBadgeCircle}>
                <Image
                  source={ASSETS.checkDark}
                  style={styles.submittedBadgeIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.submittedBannerText}>Lamaran Terkirim</Text>
            </View>

            {/* Kartu Posisi, Perusahaan & Estimasi Gaji/Stipend */}
            <View style={styles.submittedJobCard}>
              <View style={styles.submittedJobTopRow}>
                <View style={styles.jobIconBox}>
                  <Image
                    source={ASSETS.building}
                    style={styles.jobIconImage}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.jobSummaryTextCol}>
                  <Text style={styles.jobCardTitle} numberOfLines={1}>
                    {jobTitle}
                  </Text>
                  <Text style={styles.jobCardCompany} numberOfLines={1}>
                    {companyShort}
                  </Text>
                </View>
              </View>

              <View style={styles.salaryPill}>
                <Image
                  source={ASSETS.salaryCash}
                  style={styles.salaryPillIcon}
                  resizeMode="contain"
                />
                <Text style={styles.salaryPillText}>{salaryRange}</Text>
              </View>
            </View>

            {/* Kartu Konfirmasi Berhasil Terkirim */}
            <View style={styles.successCard}>
              <View style={styles.successBigCircle}>
                <Image
                  source={ASSETS.checkDark}
                  style={styles.successBigCheckIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.successTextCol}>
                <Text style={styles.successTitle}>
                  Lamaran Berhasil Terkirim!
                </Text>
                <Text style={styles.successDesc}>
                  Berkas Anda telah diterima oleh sistem rekrutmen PT Telkom
                  Indonesia Witel Lampung dan saat ini sedang menunggu antrean
                  review HRD.
                </Text>
              </View>
            </View>

            {/* Bagian Berkas yang Diserahkan */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeaderBetween}>
                <View style={styles.sectionTitleRow}>
                  <Image
                    source={ASSETS.folderDocs}
                    style={styles.sectionHeaderIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionTitleText}>
                    Berkas yang Diserahkan
                  </Text>
                </View>
                <Text style={styles.submittedCountText}>
                  {submittedAttachmentCount} Item Terlampir
                </Text>
              </View>

              {/* Item 1: CV */}
              <TouchableOpacity
                style={styles.docItemCard}
                activeOpacity={0.8}
                onPress={() =>
                  Alert.alert(
                    'Pratinjau Dokumen',
                    studentProfile?.cv_url
                      ? `Berkas CV: ${String(studentProfile.cv_url).split('/').pop()}`
                      : 'Belum ada CV terunggah di profil.',
                  )
                }>
                <View style={styles.docLeadIconBox}>
                  <Image
                    source={ASSETS.docFile}
                    style={styles.docLeadIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docTextCol}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    {studentProfile?.cv_url
                      ? String(studentProfile.cv_url).split('/').pop()
                      : 'CV_Mahasiswa.pdf'}
                  </Text>
                  <Text style={styles.docSubtitle}>
                    Terverifikasi Akademik POLAR
                  </Text>
                </View>
                <View style={styles.docActionCircle}>
                  <Image
                    source={ASSETS.eyeOpen}
                    style={styles.docActionIcon}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity>

              {/* Item 2: Proyek Terverifikasi POLAR */}
              <View style={styles.docItemCard}>
                <View style={styles.docLeadIconBox}>
                  <Image
                    source={ASSETS.verifiedBadge}
                    style={styles.docLeadIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docTextCol}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    {portfolioCount} Proyek Portofolio POLAR
                  </Text>
                  <Text style={styles.docSubtitle}>
                    Tersinkron dengan database POLAR
                  </Text>
                </View>
                <View style={styles.submittedSolidCheck}>
                  <Image
                    source={ASSETS.checkDark}
                    style={styles.submittedSolidCheckIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* Item 3: Portfolio & GitHub */}
              <TouchableOpacity
                style={[styles.docItemCard, { marginBottom: 0 }]}
                activeOpacity={0.8}
                onPress={() =>
                  Linking.openURL(
                    studentProfile?.github_url ||
                      studentProfile?.portfolio_url ||
                      'https://github.com',
                  )
                }>
                <View style={styles.docLeadIconBox}>
                  <Image
                    source={ASSETS.terminalCode}
                    style={styles.docLeadIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.docTextCol}>
                  <Text style={styles.docTitle} numberOfLines={1}>
                    {(studentProfile?.github_url ||
                      studentProfile?.portfolio_url ||
                      'github.com'
                    ).replace(/^https?:\/\//, '')}
                  </Text>
                  <Text style={styles.docSubtitle} numberOfLines={1}>
                    Tautan Portofolio & GitHub
                  </Text>
                </View>
                <View style={styles.docActionCircle}>
                  <Image
                    source={ASSETS.externalLink}
                    style={styles.docActionIcon}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={styles.submitButton}
              activeOpacity={0.85}
              onPress={() => navigation?.navigate('ProyekMahasiswa')}>
              <Image
                source={ASSETS.folderStar}
                style={styles.submitButtonIcon}
                resizeMode="contain"
              />
              <Text style={styles.submitButtonText}>
                LIHAT STATUS DI MENU PROYEK SAYA
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        /* ==================== HALAMAN FORM LAMAR LOWONGAN ==================== */
        <>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
            {/* Kartu Posisi & Perusahaan */}
            <View style={styles.jobSummaryCard}>
              <View style={styles.jobIconBox}>
                <Image
                  source={ASSETS.building}
                  style={styles.jobIconImage}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.jobSummaryTextCol}>
                <Text style={styles.jobCardTitle} numberOfLines={1}>
                  {jobTitle}
                </Text>
                <Text style={styles.jobCardCompany} numberOfLines={1}>
                  {companyShort}
                </Text>
              </View>
            </View>

            {/* Banner Sinkronisasi Profil */}
            <View style={styles.syncBanner}>
              <View style={styles.syncIconCircle}>
                <Image
                  source={ASSETS.laptopSync}
                  style={styles.syncIconImage}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.syncTextCol}>
                <Text style={styles.syncDescription}>
                  Data diri, portofolio, dan riwayat proyek telah disinkronkan
                  secara otomatis dari profil mahasiswa POLAR Anda.
                </Text>
                <TouchableOpacity
                  style={styles.updateProfileLinkRow}
                  activeOpacity={0.75}
                  onPress={() => navigation?.navigate('ProfilMahasiswa')}>
                  <Text style={styles.updateProfileLinkText}>
                    Perbarui Data Profil
                  </Text>
                  <Image
                    source={ASSETS.arrowRight}
                    style={styles.updateProfileArrow}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Section: Data Pribadi & Akademik */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeaderBetween}>
                <View style={styles.sectionTitleRow}>
                  <Image
                    source={ASSETS.idBadge}
                    style={styles.sectionHeaderIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionTitleText}>
                    Data Pribadi & Akademik
                  </Text>
                </View>
                <View style={styles.autoFillPill}>
                  <Image
                    source={ASSETS.verifiedBadge}
                    style={styles.autoFillPillIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.autoFillPillText}>Otomatis Terisi</Text>
                </View>
              </View>

              <View style={styles.candidateProfileBox}>
                <View style={styles.avatarWithBadge}>
                  <Image
                    source={ASSETS.avatarPhoto}
                    style={styles.candidateAvatar}
                    resizeMode="cover"
                  />
                  <View style={styles.avatarCheckBadge}>
                    <Image
                      source={ASSETS.checkDark}
                      style={styles.avatarCheckIcon}
                      resizeMode="contain"
                    />
                  </View>
                </View>

                <View style={styles.candidateMetaCol}>
                  <Text style={styles.candidateName}>
                    {studentProfile?.name || 'Mahasiswa POLAR'}
                  </Text>
                  <Text style={styles.candidateNim}>
                    NPM: {studentProfile?.npm || '-'}
                  </Text>
                  <Text style={styles.candidateMajor}>
                    {studentProfile?.study_program ||
                      studentProfile?.major ||
                      'Politeknik Negeri Lampung'}
                  </Text>
                </View>
              </View>

              <View style={styles.infoRowsGroup}>
                <View style={styles.infoKvRow}>
                  <Text style={styles.infoKvLabel}>Email Kampus</Text>
                  <Text style={styles.infoKvValueRight}>
                    {accountEmail}
                  </Text>
                </View>

                <View style={styles.infoKvRow}>
                  <Text style={styles.infoKvLabel}>Whatsapp</Text>
                  <Text style={styles.infoKvValueSingle}>
                    {studentProfile?.phone || '-'}
                  </Text>
                </View>

                <View style={[styles.infoKvRow, { marginBottom: 0 }]}>
                  <Text style={styles.infoKvLabel}>Program Studi</Text>
                  <Text style={styles.infoKvValueSingle}>
                    {studentProfile?.study_program ||
                      studentProfile?.major ||
                      'Polinela'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Section: Dokumen & Portofolio Utama */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeaderBetween}>
                <View style={styles.sectionTitleRow}>
                  <Image
                    source={ASSETS.folderDocs}
                    style={styles.sectionHeaderIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionTitleText}>
                    Dokumen & Portofolio Utama
                  </Text>
                </View>
                <Text style={styles.docCountLabel}>
                  {documents.length} Berkas Siap
                </Text>
              </View>

              {documents.map(doc => (
                <TouchableOpacity
                  key={doc.id}
                  style={styles.docItemCard}
                  activeOpacity={0.8}
                  onPress={() => {
                    if (doc.actionType === 'url' && doc.url) {
                      Linking.openURL(doc.url);
                    } else if (doc.uri) {
                      Linking.openURL(doc.uri).catch(() =>
                        Alert.alert('Pratinjau Dokumen', `Berkas: ${doc.title}`),
                      );
                    } else {
                      Alert.alert('Pratinjau Dokumen', `Membuka ${doc.title}`);
                    }
                  }}>
                  <View style={styles.docLeadIconBox}>
                    {renderDocIcon(doc.iconType)}
                  </View>

                  <View style={styles.docTextCol}>
                    <Text style={styles.docTitle} numberOfLines={1}>
                      {doc.title}
                    </Text>
                    <Text style={styles.docSubtitle} numberOfLines={2}>
                      {doc.subtitle}
                    </Text>
                  </View>

                  <View style={styles.docActionCircle}>
                    <Image
                      source={
                        doc.actionType === 'preview'
                          ? ASSETS.eyeOpen
                          : ASSETS.externalLink
                      }
                      style={styles.docActionIcon}
                      resizeMode="contain"
                    />
                  </View>
                </TouchableOpacity>
              ))}

              <TouchableOpacity
                style={styles.addDocButton}
                activeOpacity={0.85}
                onPress={handleAddDocument}>
                <Image
                  source={ASSETS.plusCircle}
                  style={styles.addDocIcon}
                  resizeMode="contain"
                />
                <Text style={styles.addDocText}>Tambah Dokumen Tambahan</Text>
              </TouchableOpacity>
            </View>

            {/* Section: Ulasan & Testimoni Klien */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeaderBetween}>
                <View style={styles.sectionTitleRow}>
                  <Image
                    source={ASSETS.reviewChat}
                    style={styles.sectionHeaderIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.sectionTitleText}>
                    Ulasan & Testimoni Klien
                  </Text>
                </View>
                <View style={styles.ratingBadgePill}>
                  <Image
                    source={ASSETS.starGold}
                    style={styles.ratingBadgeStar}
                    resizeMode="contain"
                  />
                  <Text style={styles.ratingBadgeScore}>5.0</Text>
                </View>
              </View>

              <View style={styles.reviewsInnerBox}>
                <View style={styles.reviewsBoxTopRow}>
                  <View style={styles.reviewsBoxTitleLeft}>
                    <Image
                      source={ASSETS.starOutline}
                      style={styles.reviewsBoxStarIcon}
                      resizeMode="contain"
                    />
                    <Text style={styles.reviewsBoxHeading}>
                      Rating & Ulasan Klien
                    </Text>
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() =>
                      Alert.alert(
                        'Semua Ulasan (28)',
                        'Menampilkan seluruh 28 ulasan klien.',
                      )
                    }>
                    <Text style={styles.seeAllReviewsLink}>
                      Lihat Semua (28)
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.scoreSummaryBox}>
                  <View style={styles.scoreLeftCol}>
                    <Text style={styles.bigScoreText}>4.9</Text>
                    <View style={styles.starsRow}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <Image
                          key={star}
                          source={ASSETS.starGold}
                          style={styles.miniStarIcon}
                          resizeMode="contain"
                        />
                      ))}
                    </View>
                    <Text style={styles.totalReviewsCaption}>28 Ulasan</Text>
                  </View>

                  <View style={styles.scoreRightCol}>
                    <View style={styles.metricLabelRow}>
                      <Text style={styles.metricLabel}>Kualitas Desain</Text>
                      <Text style={styles.metricValue}>5.0</Text>
                    </View>
                    <View style={styles.progressTrack}>
                      <View style={styles.progressFill} />
                    </View>
                  </View>
                </View>

                {CLIENT_REVIEWS.map(rev => (
                  <View key={rev.id} style={styles.reviewItemCard}>
                    <View style={styles.reviewTopRatingRow}>
                      <Image
                        source={ASSETS.starGold}
                        style={styles.reviewItemStar}
                        resizeMode="contain"
                      />
                      <Text style={styles.reviewItemScore}>{rev.rating}</Text>
                    </View>

                    <View style={styles.reviewerHeaderRow}>
                      <View
                        style={[
                          styles.reviewerAvatar,
                          { backgroundColor: rev.avatarBg },
                        ]}>
                        <Text style={styles.reviewerAvatarText}>
                          {rev.initials}
                        </Text>
                      </View>
                      <View style={styles.reviewerMetaCol}>
                        <Text style={styles.reviewerName} numberOfLines={1}>
                          {rev.authorName}
                        </Text>
                        <Text style={styles.reviewerSub} numberOfLines={1}>
                          {rev.authorMeta}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.reviewQuoteText}>{rev.quote}</Text>

                    <View style={styles.reviewDateRow}>
                      <Image
                        source={ASSETS.calendar}
                        style={styles.reviewDateIcon}
                        resizeMode="contain"
                      />
                      <Text style={styles.reviewDateText}>{rev.timeAgo}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Bottom CTA: KIRIM LAMARAN SEKARANG */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={styles.submitButton}
              activeOpacity={0.85}
              onPress={handleSubmitApplication}>
              <Image
                source={ASSETS.sendWhite}
                style={styles.submitButtonIcon}
                resizeMode="contain"
              />
              <Text style={styles.submitButtonText}>KIRIM LAMARAN SEKARANG</Text>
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
    backgroundColor: '#F6F9FC',
  },
  scrollView: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android'
        ? Math.max(StatusBar.currentHeight || 0, 42) + 18
        : 56,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E6EEF6',
    gap: 14,
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#0F172A',
  },
  topBarTitleCol: {
    flex: 1,
  },
  topBarTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  topBarSubtitle: {
    fontSize: 12.5,
    color: '#5A6B7C',
    marginTop: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },

  // SUBMITTED VIEW
  submittedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A273B',
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 12,
    gap: 8,
  },
  submittedBadgeCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#8CE0C8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submittedBadgeIcon: {
    width: 11,
    height: 11,
    tintColor: '#0A273B',
  },
  submittedBannerText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  submittedJobCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 12,
  },
  submittedJobTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  salaryPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F1FC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: 12,
    gap: 6,
  },
  salaryPillIcon: {
    width: 15,
    height: 15,
    tintColor: '#196494',
  },
  salaryPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#196494',
  },
  successCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#CBE0F2',
    marginBottom: 14,
    gap: 14,
  },
  successBigCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#0A273B',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  successBigCheckIcon: {
    width: 24,
    height: 24,
    tintColor: '#8CE0C8',
  },
  successTextCol: {
    flex: 1,
  },
  successTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  successDesc: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 19,
  },
  submittedCountText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E658E',
  },
  submittedSolidCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0A273B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submittedSolidCheckIcon: {
    width: 12,
    height: 12,
    tintColor: '#FFFFFF',
  },

  // FORM VIEW
  jobSummaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 12,
    gap: 12,
  },
  jobIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E4F1FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobIconImage: {
    width: 22,
    height: 22,
    tintColor: '#0B2545',
  },
  jobSummaryTextCol: {
    flex: 1,
  },
  jobCardTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  jobCardCompany: {
    fontSize: 12.5,
    color: '#5A6B7C',
    marginTop: 2,
  },
  syncBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EAF3FB',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#DCEAF7',
    marginBottom: 14,
    gap: 12,
  },
  syncIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#CBE4FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  syncIconImage: {
    width: 20,
    height: 20,
    tintColor: '#0B2545',
  },
  syncTextCol: {
    flex: 1,
  },
  syncDescription: {
    fontSize: 13,
    color: '#2B3E50',
    lineHeight: 19,
  },
  updateProfileLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },
  updateProfileLinkText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1E658E',
  },
  updateProfileArrow: {
    width: 14,
    height: 14,
    tintColor: '#1E658E',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 14,
  },
  sectionHeaderBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  sectionHeaderIcon: {
    width: 18,
    height: 18,
    tintColor: '#0B2545',
  },
  sectionTitleText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0B2545',
  },
  autoFillPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
  },
  autoFillPillIcon: {
    width: 13,
    height: 13,
    tintColor: '#1B6596',
  },
  autoFillPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1B6596',
  },
  candidateProfileBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF5FC',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    gap: 14,
  },
  avatarWithBadge: {
    width: 68,
    height: 68,
    position: 'relative',
  },
  candidateAvatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  avatarCheckBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#07273C',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCheckIcon: {
    width: 11,
    height: 11,
    tintColor: '#FFFFFF',
  },
  candidateMetaCol: {
    flex: 1,
  },
  candidateName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  candidateNim: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  candidateMajor: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E658E',
    marginTop: 3,
  },
  infoRowsGroup: {
    gap: 12,
  },
  infoKvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoKvLabel: {
    fontSize: 13,
    color: '#64748B',
  },
  infoKvValueRight: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'right',
    lineHeight: 18,
  },
  infoKvValueSingle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'right',
  },
  docCountLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#5A6B7C',
  },
  docItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF5FC',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  docLeadIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#D6E8F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docLeadIcon: {
    width: 20,
    height: 20,
    tintColor: '#0B2545',
  },
  docTextCol: {
    flex: 1,
  },
  docTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  docSubtitle: {
    fontSize: 12,
    color: '#526375',
    marginTop: 2,
    lineHeight: 17,
  },
  docActionCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  docActionIcon: {
    width: 17,
    height: 17,
    tintColor: '#0B2545',
  },
  addDocButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E5F1FB',
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 4,
    gap: 8,
  },
  addDocIcon: {
    width: 18,
    height: 18,
    tintColor: '#0B2545',
  },
  addDocText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0B2545',
  },
  ratingBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F2FC',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
  },
  ratingBadgeStar: {
    width: 13,
    height: 13,
  },
  ratingBadgeScore: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  reviewsInnerBox: {
    backgroundColor: '#F8FBFE',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E8EFF6',
  },
  reviewsBoxTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  reviewsBoxTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  reviewsBoxStarIcon: {
    width: 16,
    height: 16,
    tintColor: '#0B2545',
  },
  reviewsBoxHeading: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0B2545',
  },
  seeAllReviewsLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E658E',
  },
  scoreSummaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF5FC',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    gap: 16,
  },
  scoreLeftCol: {
    alignItems: 'center',
    minWidth: 78,
  },
  bigScoreText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0B2545',
    lineHeight: 32,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 4,
  },
  miniStarIcon: {
    width: 12,
    height: 12,
  },
  totalReviewsCaption: {
    fontSize: 11.5,
    color: '#5A6B7C',
    marginTop: 4,
  },
  scoreRightCol: {
    flex: 1,
  },
  metricLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricLabel: {
    fontSize: 12.5,
    color: '#475569',
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0B2545',
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#D6E6F4',
    overflow: 'hidden',
  },
  progressFill: {
    width: '100%',
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#07273C',
  },
  reviewItemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 12,
  },
  reviewTopRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 10,
  },
  reviewItemStar: {
    width: 14,
    height: 14,
  },
  reviewItemScore: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  reviewerHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  reviewerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewerAvatarText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  reviewerMetaCol: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  reviewerSub: {
    fontSize: 11.5,
    color: '#5A6B7C',
    marginTop: 2,
  },
  reviewQuoteText: {
    fontSize: 12.5,
    color: '#2B3E50',
    lineHeight: 19,
    marginBottom: 10,
  },
  reviewDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reviewDateIcon: {
    width: 13,
    height: 13,
    tintColor: '#64748B',
  },
  reviewDateText: {
    fontSize: 11.5,
    color: '#64748B',
  },
  bottomBar: {
    backgroundColor: '#F4F8FC',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E6EEF6',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#07273C',
    borderRadius: 12,
    paddingVertical: 15,
    gap: 9,
  },
  submitButtonIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  submitButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
});