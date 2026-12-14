import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import HeaderMahasiswa from './HeaderMahasiswa';
import NavbarMahasiswa, { NavTabKey } from './NavbarMahasiswa';
import { jobsApi } from '../services/jobs.api';
import { applicationsApi } from '../services/applications.api';

const ASSETS = {
  checkboxStatus: require('../assets/Mahasiswa/beranda/checkboxstatus.png'),
  arrowRight: require('../assets/Mahasiswa/beranda/arrow-right.png'),
  search: require('../assets/Mahasiswa/beranda/ic-search.png'),
  closeCircle: require('../assets/Mahasiswa/beranda/ic-close-circle.png'),
  filter: require('../assets/Mahasiswa/beranda/ic-filter.png'),
  checkbox: require('../assets/Mahasiswa/beranda/ic-verified.png'),
  chevronDown: require('../assets/Mahasiswa/beranda/ic-chevron-down.png'),
  bookmark: require('../assets/Mahasiswa/beranda/ic-bookmark.png'),
  location: require('../assets/Mahasiswa/beranda/location.png'),
  office: require('../assets/Mahasiswa/beranda/office.png'),
  leaf: require('../assets/Mahasiswa/beranda/leaf.png'),
  wifi: require('../assets/Mahasiswa/beranda/wifi.png'),
  badgeMitra: require('../assets/Mahasiswa/beranda/ic-badge-mitra.png'),
  badgeBumn: require('../assets/Mahasiswa/beranda/ic-badge-bumn.png'),
  badgeRiset: require('../assets/Mahasiswa/beranda/ic-badge-riset.png'),
  badgeRemote: require('../assets/Mahasiswa/beranda/ic-badge-remote.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

type JobBadge = {
  label: string;
  tone: 'blue' | 'soft';
  icon?: ImageSourcePropType;
};

type JobItem = {
  id: string;
  category: 'Semua' | 'Magang' | 'Part-time' | 'Remote';
  badges: JobBadge[];
  initials: string;
  avatarBg: string;
  avatarTextColor: string;
  title: string;
  company: string;
  locationIcon: ImageSourcePropType;
  location: string;
  skills: string[];
  footerInfo: string;
  salaryRange: string;
  duration: string;
  description: string;
  requirements: string[];
};

const JOBS_DATA: JobItem[] = [
  {
    id: '1',
    category: 'Magang',
    badges: [
      {
        label: 'Mitra Resmi Polinela',
        tone: 'blue',
        icon: ASSETS.badgeMitra,
      },
      { label: 'Magang / Full-time', tone: 'blue' },
    ],
    initials: 'TI',
    avatarBg: '#0A273B',
    avatarTextColor: '#FFFFFF',
    title: 'Frontend Web Developer Intern',
    company: 'PT Telkom Indonesia (Persero) Tbk • Witel Lam',
    locationIcon: ASSETS.location,
    location: 'Bandar Lampung (Hybrid)',
    skills: ['React.js', 'Tailwind CSS', 'REST API', 'Konversi 20 SKS'],
    footerInfo: 'Dibutuhkan 2 Mahasiswa • 2 hari lalu',
    salaryRange: 'Rp 3.500.000 - Rp 4.500.000 /bln',
    duration: '6 Bulan (Konversi 20 SKS)',
    description:
      'Mengembangkan antarmuka aplikasi web internal dan portal layanan digital bersama tim engineering Telkom Witel Lampung dengan standar komponen modern.',
    requirements: [
      'Mahasiswa aktif D4 TRPL / MI / terkait di Polinela',
      'Menguasai React.js, HTML/CSS modern, dan konsumsi REST API',
      'Mampu bekerja sama dalam tim serta menyusun laporan magang',
    ],
  },
  {
    id: '2',
    category: 'Part-time',
    badges: [
      { label: 'Part-time', tone: 'blue' },
      { label: 'Prioritas Desain Komunikasi / MI', tone: 'soft' },
    ],
    initials: 'AT',
    avatarBg: '#376E8C',
    avatarTextColor: '#FFFFFF',
    title: 'UI/UX Designer Junior',
    company: 'CV Agro Tech Nusantara • Natar, Lampung Sel',
    locationIcon: ASSETS.office,
    location: 'On-site (Workshop Natar)',
    skills: ['Figma', 'Design System', 'Wireframing', 'User Research'],
    footerInfo: 'Batas 30 Okt 2024 • Hari ini',
    salaryRange: 'Rp 1.800.000 - Rp 2.500.000 /bln',
    duration: 'Part-time • 3 Bulan',
    description:
      'Merancang wireframe, prototype interaktif, dan design system untuk aplikasi monitoring usaha tani serta katalog produk agro.',
    requirements: [
      'Memiliki portofolio desain UI/UX (Figma)',
      'Memahami alur pengguna dan konsistensi komponen',
      'Bersedia kunjungan ke workshop Natar sesuai jadwal',
    ],
  },
  {
    id: '3',
    category: 'Magang',
    badges: [
      { label: 'Mitra BUMN', tone: 'blue', icon: ASSETS.badgeBumn },
      { label: 'Kontrak 6 Bulan', tone: 'blue' },
    ],
    initials: 'BSI',
    avatarBg: '#093B2C',
    avatarTextColor: '#FFFFFF',
    title: 'Staff Administrasi Digital &...',
    company: 'Bank Syariah Indonesia (BSI) KC Lampung Dipo',
    locationIcon: ASSETS.location,
    location: 'Bandar Lampung (On-site)',
    skills: ['MS Excel Lanjutan', 'Pengarsipan Digital', 'Ketelitian Data'],
    footerInfo: 'Dibutuhkan 3 Mahasiswa • 3 hari lalu',
    salaryRange: 'Rp 2.500.000 - Rp 3.200.000 /bln',
    duration: 'Kontrak 6 Bulan',
    description:
      'Mendukung pengelolaan dokumen digital, rekapitulasi data operasional, dan pelaporan administrasi di area KC Lampung.',
    requirements: [
      'Teliti dalam pengolahan data dan pengarsipan dokumen',
      'Terbiasa menggunakan Microsoft Excel / spreadsheet',
      'Disiplin, komunikatif, dan menjaga kerahasiaan data',
    ],
  },
  {
    id: '4',
    category: 'Magang',
    badges: [
      {
        label: 'Proyek Riset Magang',
        tone: 'blue',
        icon: ASSETS.badgeRiset,
      },
      { label: 'Pertanian / TRPL', tone: 'blue' },
    ],
    initials: 'SA',
    avatarBg: '#092336',
    avatarTextColor: '#FFFFFF',
    title: 'IoT & Smart Farming Assistant',
    company: 'PT Sinergi Agro Digital Lampung • Branti, Lam',
    locationIcon: ASSETS.leaf,
    location: 'Greenhouse Lab & Remote Monitoring',
    skills: ['Sensor IoT', 'Arduino/ESP32', 'Python Dasar', 'Pertanian Modern'],
    footerInfo: 'Fleksibel Kuliah • 5 hari lalu',
    salaryRange: 'Rp 2.200.000 - Rp 3.000.000 /bln',
    duration: '3 - 6 Bulan (Fleksibel Kuliah)',
    description:
      'Membantu pemasangan sensor lingkungan, pengujian node ESP32/mikrokontroler, dan pemantauan telemetri greenhouse smart farming.',
    requirements: [
      'Tertarik pada IoT, sensor, dan sistem pemantauan otomatis',
      'Memahami dasar pemrograman C/C++ (Arduino/ESP32) atau Python',
      'Dapat membagi waktu antara jadwal kuliah dan proyek riset',
    ],
  },
  {
    id: '5',
    category: 'Remote',
    badges: [
      { label: 'Full Remote', tone: 'blue', icon: ASSETS.badgeRemote },
      { label: 'Terbuka Semester 5 & 7', tone: 'blue' },
    ],
    initials: 'NL',
    avatarBg: '#DCEEFB',
    avatarTextColor: '#2579B8',
    title: 'Junior QA Tester (Manual & Auto)',
    company: 'Nusantara Labs Techindo',
    locationIcon: ASSETS.wifi,
    location: 'Kerja Fleksibel dari Rumah / Kampus',
    skills: ['Test Case', 'Postman', 'Bug Reporting', 'Git'],
    footerInfo: '1 minggu lalu',
    salaryRange: 'Rp 2.000.000 - Rp 3.000.000 /bln',
    duration: 'Full Remote • Fleksibel',
    description:
      'Menyusun skenario pengujian, menguji endpoint API dan alur aplikasi web/mobile, serta mencatat laporan bug secara terstruktur.',
    requirements: [
      'Mahasiswa semester 5 atau 7 dengan perhatian tinggi pada detail',
      'Familiar dengan pengujian fungsional, Postman, dan Git',
      'Mampu mendokumentasikan langkah reproduksi bug dengan jelas',
    ],
  },
];

export default function LowonganMahasiswaScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<
    'Semua' | 'Magang' | 'Part-time' | 'Remote'
  >('Semua');
  const [locationChipVisible, setLocationChipVisible] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<NavTabKey>('Lowongan');
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [jobsList, setJobsList] = useState<JobItem[]>([]);
  const [appCounts, setAppCounts] = useState({ active: 0, reviewing: 0 });

  useEffect(() => {
    let mounted = true;
    const loadJobs = () => {
      applicationsApi
        .myApplications()
        .then((res: any) => {
          if (!mounted) return;
          const rows = Array.isArray(res?.data) ? res.data : [];
          const active = rows.filter(
            (a: any) => !['REJECTED', 'WITHDRAWN'].includes(String(a.status || '').toUpperCase()),
          ).length;
          const reviewing = rows.filter(
            (a: any) => String(a.status || '').toUpperCase() === 'REVIEWING',
          ).length;
          setAppCounts({ active, reviewing });
        })
        .catch(() => {});
      jobsApi
        .list('?per_page=30')
        .then((res: any) => {
          if (!mounted) return;
          const raw = Array.isArray(res?.data) ? res.data : [];
          setJobsList(
            raw.map((j: any): JobItem => {
              const compName = String(j.company_name || 'Perusahaan Mitra');
              const initials =
                compName
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w: string) => w[0] || '')
                  .join('')
                  .toUpperCase() || 'PL';
              const workModel = String(j.work_model || '').toUpperCase();
              const cat: JobItem['category'] =
                workModel === 'REMOTE'
                  ? 'Remote'
                  : j.employment_type === 'CONTRACT'
                    ? 'Part-time'
                    : 'Magang';
              const minSal = Number(j.salary_min || 0);
              const maxSal = Number(j.salary_max || 0);
              const salaryRange =
                minSal && maxSal
                  ? `Rp ${minSal.toLocaleString('id-ID')} - Rp ${maxSal.toLocaleString('id-ID')} /bln`
                  : minSal || maxSal
                    ? `Rp ${(minSal || maxSal).toLocaleString('id-ID')} /bln`
                    : 'Kompensasi sesuai kebijakan perusahaan';
              return {
                id: String(j.id_job || j.id),
                category: cat,
                badges: [
                  { label: j.category_name || 'Mitra Resmi Polinela', tone: 'blue', icon: ASSETS.badgeMitra },
                  { label: j.employment_type === 'CONTRACT' ? j.contract_duration || 'Karyawan Kontrak' : 'Karyawan Tetap', tone: 'blue' },
                ],
                initials,
                avatarBg: '#0A273B',
                avatarTextColor: '#FFFFFF',
                title: String(j.title || 'Lowongan Kerja'),
                company: compName,
                locationIcon: workModel === 'REMOTE' ? ASSETS.wifi : workModel === 'ONSITE' ? ASSETS.office : ASSETS.location,
                location: `${j.location || 'Bandar Lampung'}${workModel ? ` (${workModel})` : ''}`,
                skills: Array.isArray(j.skills) && j.skills.length > 0 ? j.skills : ['POLAR'],
                footerInfo: `${j.applicants_count ?? 0} pelamar`,
                salaryRange,
                duration: j.contract_duration || (workModel || 'Sesuai ketentuan'),
                description: String(j.description || ''),
                requirements:
                  typeof j.requirements === 'string' && j.requirements.trim()
                    ? j.requirements.split('\n').map((r: string) => r.trim()).filter(Boolean)
                    : [],
              };
            }),
          );
        })
        .catch(() => {
          if (mounted) setJobsList([]);
        });
    };
    loadJobs();
    const unsub = navigation?.addListener?.('focus', loadJobs);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  const handleTabChange = (tab: NavTabKey) => {
    setSelectedJob(null);
    setActiveTab(tab);
    if (tab === 'Beranda') {
      navigation?.navigate('BerandaMahasiswa');
    } else if (tab === 'Lowongan') {
      navigation?.navigate('LowonganMahasiswa');
    } else if (tab === 'Proyek') {
      navigation?.navigate('ProyekMahasiswa');
    } else if (tab === 'Pesan') {
      navigation?.navigate('PesanMahasiswa');
    } else if (tab === 'Menu/Akun') {
      navigation?.navigate('MenuAkunMahasiswa');
    }
  };

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return jobsList.filter(job => {
      const matchesSearch =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.skills.some(s => s.toLowerCase().includes(query));

      const matchesFilter =
        activeFilter === 'Semua' || job.category === activeFilter;

      const matchesLocation =
        !locationChipVisible ||
        job.location.toLowerCase().includes('bandar lampung') ||
        job.location.toLowerCase().includes('natar') ||
        job.location.toLowerCase().includes('branti') ||
        job.location.toLowerCase().includes('rumah / kampus');

      return matchesSearch && matchesFilter && matchesLocation;
    });
  }, [jobsList, search, activeFilter, locationChipVisible]);

  if (selectedJob) {
    const isBookmarked = bookmarkedIds.includes(selectedJob.id);
    return (
      <View style={styles.container}>
        <View style={styles.detailHeader}>
          <TouchableOpacity
            style={styles.detailBackBtn}
            activeOpacity={0.75}
            onPress={() => setSelectedJob(null)}>
            <Image
              source={ASSETS.arrowRight}
              style={styles.detailBackIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <View style={styles.detailHeaderTitleCol}>
            <Text style={styles.detailHeaderTitle} numberOfLines={1}>
              Detail Lowongan
            </Text>
            <Text style={styles.detailHeaderSubtitle} numberOfLines={1}>
              {selectedJob.company}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => toggleBookmark(selectedJob.id)}
            style={styles.bookmarkBtn}>
            <Image
              source={ASSETS.bookmark}
              style={[
                styles.bookmarkAssetIcon,
                isBookmarked && styles.bookmarkAssetIconActive,
              ]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <View style={styles.badgeRow}>
              {selectedJob.badges.map((badge, idx) => (
                <View
                  key={idx}
                  style={
                    badge.tone === 'blue' ? styles.tagBlue : styles.tagSoft
                  }>
                  {badge.icon && (
                    <Image
                      source={badge.icon}
                      style={styles.tagBlueIcon}
                      resizeMode="contain"
                    />
                  )}
                  <Text
                    style={
                      badge.tone === 'blue'
                        ? styles.tagBlueText
                        : styles.tagSoftText
                    }>
                    {badge.label}
                  </Text>
                </View>
              ))}
            </View>

            <View style={[styles.jobHeader, { marginTop: 12 }]}>
              <View
                style={[
                  styles.companyAvatar,
                  { backgroundColor: selectedJob.avatarBg },
                ]}>
                <Text
                  style={[
                    styles.companyAvatarText,
                    { color: selectedJob.avatarTextColor },
                  ]}>
                  {selectedJob.initials}
                </Text>
              </View>
              <View style={styles.jobMeta}>
                <Text style={styles.jobTitle}>{selectedJob.title}</Text>
                <Text style={styles.companyName}>{selectedJob.company}</Text>
              </View>
            </View>

            <View style={styles.metaLineRow}>
              <Image
                source={selectedJob.locationIcon}
                style={styles.metaAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.locationText}>{selectedJob.location}</Text>
            </View>

            <View style={styles.detailInfoRow}>
              <View style={styles.detailSalaryPill}>
                <Text style={styles.detailSalaryText}>
                  {selectedJob.salaryRange}
                </Text>
              </View>
              <View style={styles.detailDurationPill}>
                <Text style={styles.detailDurationText}>
                  {selectedJob.duration}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.detailSectionTitle}>Deskripsi Posisi</Text>
            <Text style={styles.detailParagraph}>{selectedJob.description}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.detailSectionTitle}>Kualifikasi</Text>
            {selectedJob.requirements.map((req, idx) => (
              <View key={idx} style={styles.detailBulletRow}>
                <View style={styles.detailBullet} />
                <Text style={styles.detailBulletText}>{req}</Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.detailSectionTitle}>Keahlian</Text>
            <View style={[styles.skillsRow, { marginBottom: 0 }]}>
              {selectedJob.skills.map(skill => (
                <View key={skill} style={styles.skillPill}>
                  <Text style={styles.skillPillText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.detailBottomBar}>
          <TouchableOpacity
            style={styles.detailApplyBtn}
            activeOpacity={0.85}
            onPress={() =>
              navigation?.navigate('LamarLowonganMahasiswa', {
                job: {
                  title: selectedJob.title,
                  companyShort: selectedJob.company,
                  salaryRange: selectedJob.salaryRange,
                },
              })
            }>
            <Text style={styles.detailApplyBtnText}>Lamar Lowongan Ini</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <HeaderMahasiswa
        navigation={navigation}
        subtitle="Lowongan"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Judul Halaman */}
        <Text style={styles.pageTitle}>Lowongan Kerja</Text>
        <Text style={styles.pageSubtitle}>
          Temukan peluang magang & kerja yang sesuai{'\n'}kemampuanmu.
        </Text>

        {/* Banner Status Lamaran Saya */}
        <TouchableOpacity
          style={styles.statusBanner}
          activeOpacity={0.8}
          onPress={() => navigation?.navigate('StatusLamaranMahasiswa')}>
          <View style={styles.statusIconBox}>
            <Image
              source={ASSETS.checkboxStatus}
              style={styles.statusBannerAssetIcon}
              resizeMode="contain"
            />
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusTitle}>Status Lamaran Saya</Text>
            <View style={styles.activePill}>
              <Text style={styles.activePillText}>{appCounts.active} Aktif</Text>
            </View>
            <Text style={styles.statusDesc}>
              {appCounts.reviewing} Dalam Review HRD mitra
            </Text>
          </View>
          <Image
            source={ASSETS.arrowRight}
            style={styles.chevronAssetIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Image
            source={ASSETS.search}
            style={styles.searchAssetIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari posisi atau nama perusahaan..."
            placeholderTextColor="#64748B"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity
              style={styles.clearBtn}
              onPress={() => setSearch('')}>
              <Image
                source={ASSETS.closeCircle}
                style={styles.clearAssetIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Chips */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={styles.filterIconBtn}
            activeOpacity={0.75}
            onPress={() => {
              const order: Array<'Semua' | 'Magang' | 'Part-time' | 'Remote'> = [
                'Semua',
                'Magang',
                'Part-time',
                'Remote',
              ];
              const next =
                order[(order.indexOf(activeFilter) + 1) % order.length];
              setActiveFilter(next);
            }}>
            <Image
              source={ASSETS.filter}
              style={styles.filterAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.filterIconText}>Filter</Text>
            <View style={styles.filterCountBadge}>
              <Text style={styles.filterCountText}>
                {activeFilter !== 'Semua' || locationChipVisible ? 1 : 0}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.chip,
              activeFilter === 'Semua' && styles.chipActive,
            ]}
            onPress={() => setActiveFilter('Semua')}>
            <Text
              style={[
                styles.chipText,
                activeFilter === 'Semua' && styles.chipTextActive,
              ]}>
              Semua ({jobsList.length})
            </Text>
          </TouchableOpacity>

          {locationChipVisible && (
            <TouchableOpacity
              style={styles.locationChip}
              onPress={() => setLocationChipVisible(false)}>
              <Text style={styles.locationChipText}>Bandar Lampung  ×</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Subheader Jumlah Lowongan Terverifikasi */}
        <View style={styles.verifiedRow}>
          <View style={styles.verifiedLeft}>
            <Image
              source={ASSETS.checkbox}
              style={styles.verifiedCheckAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.verifiedText}>
              Menampilkan <Text style={styles.verifiedBold}>18 Lowongan</Text>{' '}
              Terverifikasi
            </Text>
          </View>
          <TouchableOpacity style={styles.sortBtn}>
            <Text style={styles.sortText}>Terbaru</Text>
            <Image
              source={ASSETS.chevronDown}
              style={styles.sortChevronAsset}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Daftar Card Lowongan */}
        {filteredJobs.map(job => {
          const isBookmarked = bookmarkedIds.includes(job.id);
          return (
            <View key={job.id} style={styles.card}>
              {/* Top Badges + Bookmark */}
              <View style={styles.cardTopRow}>
                <View style={styles.badgeRow}>
                  {job.badges.map((badge, idx) => (
                    <View
                      key={idx}
                      style={
                        badge.tone === 'blue' ? styles.tagBlue : styles.tagSoft
                      }>
                      {badge.icon && (
                        <Image
                          source={badge.icon}
                          style={styles.tagBlueIcon}
                          resizeMode="contain"
                        />
                      )}
                      <Text
                        style={
                          badge.tone === 'blue'
                            ? styles.tagBlueText
                            : styles.tagSoftText
                        }>
                        {badge.label}
                      </Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  onPress={() => toggleBookmark(job.id)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  style={styles.bookmarkBtn}>
                  <Image
                    source={ASSETS.bookmark}
                    style={[
                      styles.bookmarkAssetIcon,
                      isBookmarked && styles.bookmarkAssetIconActive,
                    ]}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>

              {/* Avatar + Judul Posisi + Nama Perusahaan */}
              <View style={styles.jobHeader}>
                <View
                  style={[
                    styles.companyAvatar,
                    { backgroundColor: job.avatarBg },
                  ]}>
                  <Text
                    style={[
                      styles.companyAvatarText,
                      { color: job.avatarTextColor },
                    ]}>
                    {job.initials}
                  </Text>
                </View>
                <View style={styles.jobMeta}>
                  <Text style={styles.jobTitle} numberOfLines={1}>
                    {job.title}
                  </Text>
                  <Text style={styles.companyName} numberOfLines={1}>
                    {job.company}
                  </Text>
                </View>
              </View>

              {/* Lokasi */}
              <View style={styles.metaLineRow}>
                <Image
                  source={job.locationIcon}
                  style={styles.metaAssetIcon}
                  resizeMode="contain"
                />
                <Text style={styles.locationText}>{job.location}</Text>
              </View>

              {/* Skill Pills */}
              <View style={styles.skillsRow}>
                {job.skills.map(skill => (
                  <View key={skill} style={styles.skillPill}>
                    <Text style={styles.skillPillText}>{skill}</Text>
                  </View>
                ))}
              </View>

              {/* Footer Card */}
              <View style={styles.cardFooter}>
                <Text style={styles.postedText}>{job.footerInfo}</Text>
                <TouchableOpacity
                  style={styles.detailBtn}
                  activeOpacity={0.8}
                  onPress={() => setSelectedJob(job)}>
                  <Text style={styles.detailBtnText}>Lihat Detail</Text>
                  <Image
                    source={ASSETS.arrowRight}
                    style={styles.detailArrowAsset}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Navbar Bawah */}
      <NavbarMahasiswa activeTab={activeTab} onSelectTab={handleTabChange} />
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
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  pageTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 23,
    color: '#0B243B',
  },
  pageSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#5A6B7C',
    marginTop: 5,
    marginBottom: 14,
    lineHeight: 19.5,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5ECF2',
    gap: 12,
  },
  detailBackBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#EDF5FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailBackIcon: {
    width: 16,
    height: 16,
    tintColor: '#0B243B',
    transform: [{ rotate: '180deg' }],
  },
  detailHeaderTitleCol: {
    flex: 1,
  },
  detailHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0B243B',
  },
  detailHeaderSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 1,
  },
  detailInfoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  detailSalaryPill: {
    backgroundColor: '#E3F1FC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  detailSalaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#196494',
  },
  detailDurationPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  detailDurationText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#475569',
  },
  detailSectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0B243B',
    marginBottom: 8,
  },
  detailParagraph: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#334155',
    lineHeight: 20,
  },
  detailBulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 8,
  },
  detailBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0A273B',
    marginTop: 7,
  },
  detailBulletText: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
  },
  detailBottomBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5ECF2',
  },
  detailApplyBtn: {
    backgroundColor: '#0A273B',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailApplyBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3FB',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#DCEAF7',
  },
  statusIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0A273B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statusBannerAssetIcon: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0B243B',
  },
  activePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#D6E8F8',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 4,
    marginBottom: 4,
  },
  activePillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#2570A3',
  },
  statusDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
  },
  chevronAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#2570A3',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    paddingHorizontal: 14,
    marginBottom: 12,
    height: 48,
  },
  searchAssetIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
    tintColor: '#64748B',
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#0F172A',
    height: 46,
  },
  clearBtn: {
    padding: 4,
  },
  clearAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#94A3B8',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  filterIconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5EE',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 7,
  },
  filterAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#0B243B',
  },
  filterIconText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0B243B',
  },
  filterCountBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0A273B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#FFFFFF',
  },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#E4EEF7',
  },
  chipActive: {
    backgroundColor: '#0A273B',
  },
  chipText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#334155',
  },
  chipTextActive: {
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  locationChip: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#E3F0FC',
    borderWidth: 1,
    borderColor: '#CEE2F5',
  },
  locationChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#236D9E',
  },
  verifiedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  verifiedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  verifiedCheckAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#25A18E',
  },
  verifiedText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
  },
  verifiedBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  sortText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#2570A3',
  },
  sortChevronAsset: {
    width: 13,
    height: 13,
    tintColor: '#2570A3',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 16,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    flex: 1,
  },
  tagBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#E4F0FC',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  tagBlueIcon: {
    width: 13,
    height: 13,
    tintColor: '#226FA3',
  },
  tagBlueText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#226FA3',
  },
  tagSoft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  tagSoftText: {
    fontFamily: 'Inter-Medium',
    fontSize: 11.5,
    color: '#5A6B7C',
  },
  bookmarkBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#334155',
  },
  bookmarkAssetIconActive: {
    tintColor: '#0A273B',
  },
  jobHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  companyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
  },
  jobMeta: {
    flex: 1,
  },
  jobTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },
  companyName: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#5A6B7C',
    marginTop: 2,
  },
  metaLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },
  metaAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#2570A3',
  },
  locationText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 14,
  },
  skillPill: {
    backgroundColor: '#EDF5FC',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  skillPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#2B6E9C',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
    gap: 8,
  },
  postedText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    flexShrink: 1,
  },
  detailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E5F1FB',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
  },
  detailBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0B243B',
  },
  detailArrowAsset: {
    width: 15,
    height: 15,
    tintColor: '#0B243B',
  },
});