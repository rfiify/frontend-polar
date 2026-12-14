import React, { useEffect, useState } from 'react';
import {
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
import { jobsApi } from '../services/jobs.api';

const ASSETS = {
  backArrow: require('../assets/Mahasiswa/detaillowongan/ic-back.png'),
  gradCap: require('../assets/Mahasiswa/detaillowongan/grad-cap.png'),
  office: require('../assets/Mahasiswa/detaillowongan/office.png'),
  location: require('../assets/Mahasiswa/detaillowongan/location.png'),
  salaryCash: require('../assets/Mahasiswa/detaillowongan/ic-salary.png'),
  checkbox: require('../assets/Mahasiswa/detaillowongan/checkbox.png'),
  sector: require('../assets/Mahasiswa/detaillowongan/sector.png'),
  idCard: require('../assets/Mahasiswa/detaillowongan/id-card.png'),
  globe: require('../assets/Mahasiswa/detaillowongan/globe.png'),
  user: require('../assets/Mahasiswa/detaillowongan/user.png'),
  mapBalam: require('../assets/Mahasiswa/detaillowongan/mapbalam.png'),
  send: require('../assets/Mahasiswa/detaillowongan/send.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

type JobDetailData = {
  id?: string;
  initials?: string;
  subInitials?: string;
  badgePrimary?: string;
  badgeSecondary?: string;
  badges?: string[];
  title: string;
  company: string;
  division?: string;
  location: string;
  salaryRange?: string;
  skills: string[];
};

const DEFAULT_JOB: JobDetailData = {
  id: 'telkom-fe',
  initials: 'TI',
  subInitials: 'TELKOM',
  badgePrimary: 'Mitra Resmi Polinela',
  badgeSecondary: 'Magang / Full-time',
  badges: ['Mitra Resmi Polinela', 'Magang / Full-time'],
  title: 'Frontend Web Developer Intern',
  company: 'PT Telkom Indonesia (Persero) Tbk',
  division: 'Witel Lampung • Divisi Digital Service',
  location: 'Bandar Lampung (Hybrid)',
  salaryRange: 'Rp 2.500.000 - Rp 3.500.000 / bln',
  skills: ['React.js', 'Tailwind CSS', 'REST API'],
};

const RESPONSIBILITIES: string[] = [
  'Mengembangkan antarmuka aplikasi web internal dan layanan pelanggan Telkom berbasis React.js / Next.js dan Tailwind CSS.',
  'Berkolaborasi dengan UI/UX Designer untuk mengimplementasikan mockup desain menjadi komponen yang responsif dan interaktif.',
  'Melakukan integrasi API RESTful dan penanganan state management menggunakan Redux Toolkit atau Zustand.',
  'Membantu proses code review, debugging, dan optimalisasi performa frontend aplikasi web.',
];

const QUALIFICATIONS: { label: string; text: string }[] = [
  {
    label: 'Prestasi Akademik:',
    text: 'Mahasiswa aktif Polinela semester 5 atau 7 jurusan Manajemen Informatika / TRPL dengan IPK minimal 3.25.',
  },
  {
    label: 'Kemampuan Teknis:',
    text: 'Menguasai HTML5, CSS3/Tailwind, JavaScript modern (ES6+), dan dasar TypeScript serta framework React.',
  },
  {
    label: 'Portofolio:',
    text: 'Memiliki proyek web mandiri atau tim yang dapat didemonstrasikan di GitHub.',
  },
  {
    label: 'Administrasi Kampus:',
    text: 'Mendapat surat rekomendasi magang/PKL dari jurusan dan bersedia mengonversi 20 SKS MBKM.',
  },
  {
    label: 'Kecakapan Personal:',
    text: 'Memiliki etos kerja tinggi, komunikasi proaktif, dan antusiasme belajar teknologi baru di lingkungan BUMN.',
  },
];

const BENEFITS: string[] = [
  'Uang Saku / Stipend resmi BUMN bulanan sesuai ketentuan Telkom Internship Program.',
  'Sertifikat Industri Resmi Telkom Indonesia yang diakui secara nasional.',
  'Terakreditasi konversi penuh 20 SKS terintegrasi sistem akademik kampus Polinela.',
  'Mentoring 1-on-1 bersama Senior Software Engineer Telkom Digital Service.',
  'Akses penuh ke pelatihan internal, lisensi software profesional, dan cloud lab Telkom.',
  'Peluang fast-track rekrutmen pasca kelulusan untuk lulusan magang berkinerja terbaik.',
];

export default function DetailLowonganMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [activeTab, setActiveTab] = useState<'Deskripsi' | 'Perusahaan'>(
    'Deskripsi',
  );

  const paramJob = route?.params?.job;
  const jobId = route?.params?.jobId || paramJob?.id_job || paramJob?.id;
  const [liveJob, setLiveJob] = useState<any>(null);

  useEffect(() => {
    if (!jobId || isNaN(Number(jobId))) return;
    let mounted = true;
    jobsApi
      .studentDetail(jobId)
      .then((res: any) => {
        if (mounted && res?.data) setLiveJob(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [jobId]);

  const merged = { ...(paramJob || {}), ...(liveJob || {}) };
  const salaryStr =
    merged.salary_min || merged.salary_max
      ? `Rp ${Number(merged.salary_min || merged.salary_max).toLocaleString('id-ID')}${merged.salary_max && merged.salary_min ? ` - Rp ${Number(merged.salary_max).toLocaleString('id-ID')}` : ''} / bln`
      : merged.salaryRange || DEFAULT_JOB.salaryRange;

  const job: JobDetailData = {
    ...DEFAULT_JOB,
    ...merged,
    company: merged.company_name || merged.company || DEFAULT_JOB.company,
    location: merged.location || DEFAULT_JOB.location,
    salaryRange: salaryStr,
    initials:
      merged?.initials ||
      (typeof merged?.avatarCode === 'string'
        ? merged.avatarCode
        : DEFAULT_JOB.initials),
    badgePrimary:
      merged?.category_name ||
      merged?.badgePrimary ||
      merged?.badges?.[0] ||
      DEFAULT_JOB.badgePrimary,
    badgeSecondary:
      merged?.employment_type === 'CONTRACT'
        ? merged?.contract_duration || 'Karyawan Kontrak'
        : merged?.badgeSecondary || merged?.badges?.[1] || DEFAULT_JOB.badgeSecondary,
    skills:
      Array.isArray(merged?.skills) && merged.skills.length > 0
        ? merged.skills
        : DEFAULT_JOB.skills,
  };

  const handleLamar = () => {
    navigation?.navigate('LamarLowonganMahasiswa', { jobId: job.id, job });
  };

  const handleOpenMaps = () => {
    const query = encodeURIComponent(
      'Jl. Raden Intan No. 89, Enggal, Tanjung Karang Pusat, Kota Bandar Lampung, Lampung 35118',
    );
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Detail Lowongan</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Hero Card Info Lowongan */}
        <View style={styles.heroCard}>
          <View style={styles.heroRow}>
            <View style={styles.companyLogoBox}>
              <Text style={styles.companyLogoMain}>
                {job.initials || 'TI'}
              </Text>
              <Text style={styles.companyLogoSub}>
                {job.subInitials || 'TELKOM'}
              </Text>
            </View>

            <View style={styles.heroMeta}>
              <View style={styles.badgeStack}>
                <View style={styles.badgeBlue}>
                  <Image
                    source={ASSETS.gradCap}
                    style={styles.badgeBlueAssetIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.badgeBlueText}>
                    {job.badgePrimary || 'Mitra Resmi Polinela'}
                  </Text>
                </View>
                <View style={styles.badgeGray}>
                  <Text style={styles.badgeGrayText}>
                    {job.badgeSecondary || 'Magang / Full-time'}
                  </Text>
                </View>
              </View>

              <Text style={styles.heroJobTitle}>{job.title}</Text>
              <Text style={styles.heroCompanyName}>{job.company}</Text>
              <View style={styles.divisionRow}>
                <Image
                  source={ASSETS.office}
                  style={styles.divisionAssetIcon}
                  resizeMode="contain"
                />
                <Text style={styles.heroDivision} numberOfLines={1}>
                  {job.division || 'Witel Lampung • Divisi Digital Service'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Segmented Tab: Deskripsi & Syarat | Perusahaan */}
        <View style={styles.segmentContainer}>
          <TouchableOpacity
            style={[
              styles.segmentTab,
              activeTab === 'Deskripsi' && styles.segmentTabActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setActiveTab('Deskripsi')}>
            <Text
              style={[
                styles.segmentText,
                activeTab === 'Deskripsi' && styles.segmentTextActive,
              ]}>
              Deskripsi & Syarat
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentTab,
              activeTab === 'Perusahaan' && styles.segmentTabActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setActiveTab('Perusahaan')}>
            <Text
              style={[
                styles.segmentText,
                activeTab === 'Perusahaan' && styles.segmentTextActive,
              ]}>
              Perusahaan
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'Deskripsi' ? (
          <>
            {/* Section: Tanggung Jawab Utama */}
            <Text style={styles.sectionHeading}>Tanggung Jawab Utama</Text>
            <View style={styles.bulletList}>
              {RESPONSIBILITIES.map((item, idx) => (
                <View key={idx} style={styles.bulletItem}>
                  <View style={styles.dotBulletBlue} />
                  <Text style={styles.bulletText}>{item}</Text>
                </View>
              ))}
            </View>

            {/* Section: Kualifikasi Khusus Mahasiswa */}
            <Text style={styles.sectionHeading}>
              Kualifikasi Khusus Mahasiswa
            </Text>
            <View style={styles.bulletList}>
              {QUALIFICATIONS.map((qual, idx) => (
                <View key={idx} style={styles.bulletItem}>
                  <View style={styles.dotBulletBlue} />
                  <Text style={styles.bulletText}>
                    <Text style={styles.bulletBold}>{qual.label}</Text>{' '}
                    {qual.text}
                  </Text>
                </View>
              ))}
            </View>

            {/* Card: Benefit & Fasilitas Magang */}
            <View style={styles.benefitCard}>
              <Text style={styles.benefitTitle}>
                Benefit & Fasilitas Magang
              </Text>

              {BENEFITS.map((benefit, idx) => (
                <View key={idx} style={styles.benefitItem}>
                  <View style={styles.dotBulletTeal} />
                  <Text style={styles.bulletText}>{benefit}</Text>
                </View>
              ))}
            </View>

            {/* Card Ringkasan Bawah */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryBadgeRow}>
                <View style={styles.badgeBlue}>
                  <Image
                    source={ASSETS.gradCap}
                    style={styles.badgeBlueAssetIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.badgeBlueText}>
                    {job.badgePrimary || 'Mitra Resmi Polinela'}
                  </Text>
                </View>
                <View style={styles.badgeGray}>
                  <Text style={styles.badgeGrayText}>
                    {job.badgeSecondary || 'Magang / Full-time'}
                  </Text>
                </View>
              </View>

              <View style={styles.summaryHeaderRow}>
                <View style={styles.summaryAvatar}>
                  <Text style={styles.summaryAvatarText}>
                    {job.initials || 'TI'}
                  </Text>
                </View>
                <View style={styles.summaryMeta}>
                  <Text style={styles.summaryTitle} numberOfLines={1}>
                    {job.title}
                  </Text>
                  <Text style={styles.summaryCompany} numberOfLines={1}>
                    {job.company} • Witel Lam
                  </Text>
                </View>
              </View>

              <View style={styles.metaInlineRow}>
                <Image
                  source={ASSETS.location}
                  style={styles.summaryLocationAsset}
                  resizeMode="contain"
                />
                <Text style={styles.summaryLocation} numberOfLines={1}>
                  {job.location || 'Bandar Lampung (Hybrid)'}
                </Text>
              </View>

              <View style={styles.salaryInlineRow}>
                <Image
                  source={ASSETS.salaryCash}
                  style={styles.summarySalaryAsset}
                  resizeMode="contain"
                />
                <Text style={styles.summarySalaryText} numberOfLines={1}>
                  {job.salaryRange || 'Rp 2.500.000 - Rp 3.500.000 / bln'}
                </Text>
              </View>

              <View style={styles.skillsRow}>
                {job.skills.map((skill: string) => (
                  <View key={skill} style={styles.skillPill}>
                    <Text style={styles.skillPillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        ) : (
          /* ==================== TAB PERUSAHAAN ==================== */
          <View style={styles.companySection}>
            {/* Header Profil Perusahaan */}
            <View style={styles.companyProfileRow}>
              <View style={styles.companySquareAvatar}>
                <Text style={styles.companySquareAvatarText}>
                  {job.initials || 'TI'}
                </Text>
              </View>
              <View style={styles.companyProfileMeta}>
                <Text style={styles.companyProfileName}>{job.company}</Text>
                <Text style={styles.companyProfileBranch}>
                  Wilayah Telekomunikasi (Witel) Lampung
                </Text>
                <View style={styles.mitraVerifiedRow}>
                  <Image
                    source={ASSETS.checkbox}
                    style={styles.mitraCheckAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.mitraVerifiedText}>
                    Mitra Kampus Resmi Polinela
                  </Text>
                </View>
              </View>
            </View>

            {/* Paragraf Deskripsi Perusahaan */}
            <Text style={styles.companyDescription}>
              PT Telkom Indonesia (Persero) Tbk merupakan Badan Usaha Milik
              Negara (BUMN) penyedia layanan telekomunikasi dan jaringan digital
              terbesar di Indonesia. Kantor Witel Lampung menggerakkan
              akselerasi transformasi digital di seluruh kabupaten/kota
              se-Provinsi Lampung melalui penyediaan infrastruktur serat optik,
              pusat inovasi digital, dan kemitraan kampus strategis bersama
              Polinela.
            </Text>

            {/* Box Info Detail Perusahaan */}
            <View style={styles.companyInfoCard}>
              <View style={styles.infoItemRow}>
                <Image
                  source={ASSETS.sector}
                  style={styles.infoAssetIcon}
                  resizeMode="contain"
                />
                <View style={styles.infoTextCol}>
                  <Text style={styles.infoLabel}>Sektor Industri</Text>
                  <Text style={styles.infoValue}>
                    Telekomunikasi & Layanan Teknologi Informasi Digital
                  </Text>
                </View>
              </View>

              <View style={styles.infoItemRow}>
                <Image
                  source={ASSETS.idCard}
                  style={styles.infoAssetIcon}
                  resizeMode="contain"
                />
                <View style={styles.infoTextCol}>
                  <Text style={styles.infoLabel}>Ukuran Perusahaan</Text>
                  <Text style={styles.infoValue}>
                    10.000+ Karyawan Nasional (350+ di Witel Lampung)
                  </Text>
                </View>
              </View>

              <View style={styles.infoItemRow}>
                <Image
                  source={ASSETS.globe}
                  style={styles.infoAssetIcon}
                  resizeMode="contain"
                />
                <View style={styles.infoTextCol}>
                  <Text style={styles.infoLabel}>Website Resmi</Text>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => Linking.openURL('https://www.telkom.co.id')}>
                    <Text style={styles.infoValueLink}>
                      https://www.telkom.co.id
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.infoItemRow}>
                <Image
                  source={ASSETS.user}
                  style={styles.infoAssetIcon}
                  resizeMode="contain"
                />
                <View style={styles.infoTextCol}>
                  <Text style={styles.infoLabel}>Budaya Kerja</Text>
                  <Text style={styles.infoValue}>
                    AKHLAK (Amanah, Kompeten, Harmonis, Loyal, Adaptif,
                    Kolaboratif)
                  </Text>
                </View>
              </View>

              <View style={[styles.infoItemRow, { marginBottom: 0 }]}>
                <Image
                  source={ASSETS.location}
                  style={styles.infoAssetIcon}
                  resizeMode="contain"
                />
                <View style={styles.infoTextCol}>
                  <Text style={styles.infoLabel}>Alamat Kantor Wilayah</Text>
                  <Text style={styles.infoValue}>
                    Jl. Raden Intan No. 89, Enggal, Tanjung Karang Pusat, Kota
                    Bandar Lampung, Lampung 35118
                  </Text>
                </View>
              </View>
            </View>

            {/* Card Peta Bandar Lampung */}
            <View style={styles.mapOuterCard}>
              <View style={styles.mapPreviewBox}>
                <Image
                  source={ASSETS.mapBalam}
                  style={styles.mapImage}
                  resizeMode="cover"
                />
                <View style={styles.mapBottomOverlay}>
                  <View style={styles.mapLabelRow}>
                    <Image
                      source={ASSETS.location}
                      style={styles.mapPinAssetIcon}
                      resizeMode="contain"
                    />
                    <Text style={styles.mapPinLabel} numberOfLines={1}>
                      Witel Lampung Headquarter
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.openMapsBtn}
                    activeOpacity={0.85}
                    onPress={handleOpenMaps}>
                    <Text style={styles.openMapsBtnText}>Buka di Maps</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Bar: Tombol Lamar Sekarang */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.applyButton}
          activeOpacity={0.85}
          onPress={handleLamar}>
          <Image
            source={ASSETS.send}
            style={styles.applyButtonAssetIcon}
            resizeMode="contain"
          />
          <Text style={styles.applyButtonText}>Lamar Sekarang</Text>
        </TouchableOpacity>
      </View>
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

  // TOP APP BAR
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
  topBarTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },

  // HERO CARD
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 14,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
  },
  companyLogoBox: {
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: '#07273C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyLogoMain: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 20,
  },
  companyLogoSub: {
    fontSize: 8,
    fontWeight: '700',
    color: '#8EC5FC',
    letterSpacing: 0.6,
    marginTop: 2,
  },
  heroMeta: {
    flex: 1,
  },
  badgeStack: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: 8,
  },
  badgeBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#E5F1FB',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeBlueAssetIcon: {
    width: 13,
    height: 13,
    tintColor: '#1B6596',
  },
  badgeBlueText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1B6596',
  },
  badgeGray: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeGrayText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#475569',
  },
  heroJobTitle: {
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 24,
  },
  heroCompanyName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E658E',
    marginTop: 4,
  },
  divisionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 5,
  },
  divisionAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  heroDivision: {
    flex: 1,
    fontSize: 12,
    color: '#5A6B7C',
  },

  // SEGMENTED TABS
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#E5F1FB',
    borderRadius: 14,
    padding: 4,
    marginBottom: 18,
  },
  segmentTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentTabActive: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5D6E',
  },
  segmentTextActive: {
    fontWeight: '700',
    color: '#0F2942',
  },

  // TAB DESKRIPSI & SYARAT
  sectionHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B2545',
    marginBottom: 12,
    marginTop: 2,
  },
  bulletList: {
    marginBottom: 18,
    gap: 12,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  dotBulletBlue: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#1E658E',
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontSize: 13.5,
    color: '#334155',
    lineHeight: 21,
  },
  bulletBold: {
    fontWeight: '700',
    color: '#0F172A',
  },
  benefitCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 16,
    gap: 12,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B2545',
    marginBottom: 2,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  dotBulletTeal: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#1A7A6E',
    marginTop: 7,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 8,
  },
  summaryBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  summaryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  summaryAvatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#07273C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryAvatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  summaryMeta: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  summaryCompany: {
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },
  metaInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 7,
  },
  summaryLocationAsset: {
    width: 15,
    height: 15,
    tintColor: '#5A6B7C',
  },
  summaryLocation: {
    flex: 1,
    fontSize: 13,
    color: '#475569',
  },
  salaryInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },
  summarySalaryAsset: {
    width: 15,
    height: 15,
    tintColor: '#15806B',
  },
  summarySalaryText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
    color: '#15806B',
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },

  // ==================== TAB PERUSAHAAN ====================
  companySection: {
    paddingTop: 2,
  },
  companyProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  companySquareAvatar: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#07273C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  companySquareAvatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  companyProfileMeta: {
    flex: 1,
  },
  companyProfileName: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 21,
  },
  companyProfileBranch: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  mitraVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  mitraCheckAsset: {
    width: 13,
    height: 13,
    tintColor: '#0F2942',
  },
  mitraVerifiedText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0F2942',
  },
  companyDescription: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 20,
    marginBottom: 16,
  },
  companyInfoCard: {
    backgroundColor: '#EAF3FB',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#DCE9F5',
    marginBottom: 16,
  },
  infoItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 14,
  },
  infoAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#1E658E',
    marginTop: 2,
  },
  infoTextCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11.5,
    color: '#64748B',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 2,
    lineHeight: 18.5,
  },
  infoValueLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F2942',
    marginTop: 2,
  },

  // MAP CARD
  mapOuterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 8,
  },
  mapPreviewBox: {
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapBottomOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  mapLabelRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  mapPinAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  mapPinLabel: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  openMapsBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  openMapsBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0F2942',
  },

  // BOTTOM BAR
  bottomBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5ECF2',
  },
  applyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#07273C',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 9,
  },
  applyButtonAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  applyButtonText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});