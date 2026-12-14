import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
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

export const ASSETS = {
  clipboardCheck: require('../assets/Mahasiswa/beranda/ic-clipboard-check.png'),
  search: require('../assets/Mahasiswa/beranda/ic-search.png'),
  closeCircle: require('../assets/Mahasiswa/beranda/ic-close-circle.png'),
  verifiedBadge: require('../assets/Mahasiswa/beranda/ic-verified.png'),
  chevronDown: require('../assets/Mahasiswa/beranda/ic-chevron-down.png'),
  filterSliders: require('../assets/Mahasiswa/beranda/ic-filter.png'),
  graduationCap: require('../assets/Mahasiswa/beranda/ic-graduation.png'),
  bookmark: require('../assets/Mahasiswa/beranda/ic-bookmark.png'),
  location: require('../assets/Mahasiswa/beranda/location.png'),
  building: require('../assets/Mahasiswa/beranda/ic-building.png'),
  wifi: require('../assets/Mahasiswa/beranda/ic-wifi.png'),
  iotSignal: require('../assets/Mahasiswa/beranda/ic-iot.png'),
  arrowRight: require('../assets/Mahasiswa/beranda/arrow-right.png'),
  chevronRight: require('../assets/Mahasiswa/senkanan.png'),
  user: require('../assets/Mahasiswa/user.png'),
  office: require('../assets/Mahasiswa/office.png'),
  calendar: require('../assets/Mahasiswa/calendar.png'),
  eye: require('../assets/Mahasiswa/eye.png'),
  editNote: require('../assets/Mahasiswa/edit-doc.png'),
  checkCircle: require('../assets/Mahasiswa/checkg.png'),
  bulb: require('../assets/Mahasiswa/bulb.png'),
} satisfies Record<string, ImageSourcePropType>;

type LowonganItem = {
  id: string;
  badgePrimary: string;
  badgePrimaryIcon?: ImageSourcePropType;
  badgeSecondary: string;
  avatarCode: string;
  avatarBg: string;
  avatarTextColor: string;
  title: string;
  company: string;
  location: string;
  locationIconType: 'pin' | 'building' | 'wifi' | 'iot';
  skills: string[];
  metaFooter: string;
  isBookmarked?: boolean;
};

type FilterKey = 'Semua' | 'Bandar Lampung' | 'Magang/PKL';

const INITIAL_LOWONGAN: LowonganItem[] = [
  {
    id: 'telkom-fe',
    badgePrimary: 'Mitra Resmi Polinela',
    badgePrimaryIcon: ASSETS.graduationCap,
    badgeSecondary: 'Magang / Full-time',
    avatarCode: 'TI',
    avatarBg: '#06263D',
    avatarTextColor: '#FFFFFF',
    title: 'Frontend Web Developer Intern',
    company: 'PT Telkom Indonesia (Persero) Tbk • Witel Lampung',
    location: 'Bandar Lampung (Hybrid)',
    locationIconType: 'pin',
    skills: ['React.js', 'Tailwind CSS', 'REST API'],
    metaFooter: 'Dibutuhkan 2 Mahasiswa • 2 hari lalu',
    isBookmarked: true,
  },
  {
    id: 'agrotech-uiux',
    badgePrimary: 'Part-time',
    badgePrimaryIcon: ASSETS.building,
    badgeSecondary: 'Prioritas Desain Komunikasi / MI',
    avatarCode: 'AT',
    avatarBg: '#27678D',
    avatarTextColor: '#FFFFFF',
    title: 'UI/UX Designer Junior',
    company: 'CV Agro Tech Nusantara • Natar, Lampung Selatan',
    location: 'On-site (Workshop Natar)',
    locationIconType: 'building',
    skills: ['Figma', 'Design System', 'Wireframing', 'User Research'],
    metaFooter: 'Batas 30 Okt 2024 • Hari ini',
    isBookmarked: false,
  },
  {
    id: 'bsi-admin',
    badgePrimary: 'Mitra BUMN',
    badgePrimaryIcon: ASSETS.building,
    badgeSecondary: 'Kontrak 6 Bulan',
    avatarCode: 'BSI',
    avatarBg: '#0B383B',
    avatarTextColor: '#FFFFFF',
    title: 'Staff Administrasi Digital & Data',
    company: 'Bank Syariah Indonesia (BSI) KC Lampung Diponegoro',
    location: 'Bandar Lampung (On-site)',
    locationIconType: 'pin',
    skills: ['MS Excel Lanjutan', 'Pengarsipan Digital', 'Ketelitian Data'],
    metaFooter: 'Dibutuhkan 3 Mahasiswa • 3 hari lalu',
    isBookmarked: false,
  },
  {
    id: 'nusantara-qa',
    badgePrimary: 'Full Remote',
    badgePrimaryIcon: ASSETS.wifi,
    badgeSecondary: 'Terbuka Semester 5 & 7',
    avatarCode: 'NL',
    avatarBg: '#A9D6F5',
    avatarTextColor: '#06263D',
    title: 'Junior QA Tester (Manual & Auto)',
    company: 'Nusantara Labs Techindo',
    location: 'Kerja Fleksibel dari Rumah / Kampus',
    locationIconType: 'wifi',
    skills: ['Test Case', 'Postman', 'Bug Reporting', 'Git'],
    metaFooter: '1 minggu lalu',
    isBookmarked: false,
  },
  {
    id: 'sinergi-iot',
    badgePrimary: 'Proyek Riset Magang',
    badgePrimaryIcon: ASSETS.iotSignal,
    badgeSecondary: 'Pertanian / TRPL',
    avatarCode: 'SA',
    avatarBg: '#06263D',
    avatarTextColor: '#FFFFFF',
    title: 'IoT & Smart Farming Assistant',
    company: 'PT Sinergi Agro Digital Lampung • Branti, Lampung Selatan',
    location: 'Greenhouse Lab & Remote Monitoring',
    locationIconType: 'iot',
    skills: ['Sensor IoT', 'Arduino/ESP32', 'Python Dasar', 'Pertanian Modern'],
    metaFooter: 'Fleksibel Kuliah • 5 hari lalu',
    isBookmarked: false,
  },
];

type Props = {
  navigation?: any;
};

export default function BerandaMahasiswaScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<FilterKey>('Semua');
  const [sortOrder, setSortOrder] = useState<'Terbaru' | 'Terlama'>('Terbaru');
  const [activeTab, setActiveTab] = useState<NavTabKey>('Beranda');
  const [jobs, setJobs] = useState<LowonganItem[]>([]);
  const [appCounts, setAppCounts] = useState({ active: 0, reviewing: 0 });

  useEffect(() => {
    let mounted = true;
    const loadData = () => {
      Promise.all([
        jobsApi.list('?per_page=30').catch(() => ({ data: [] })),
        applicationsApi.myApplications().catch(() => ({ data: [] })),
      ]).then(([jobRes, appRes]: any) => {
        if (!mounted) return;
        const rawJobs = Array.isArray(jobRes?.data) ? jobRes.data : [];
        setJobs(
          rawJobs.map((j: any): LowonganItem => {
            const compName = String(j.company_name || 'Perusahaan Mitra');
            const initials = compName
              .split(/\s+/)
              .slice(0, 2)
              .map((w: string) => w[0] || '')
              .join('')
              .toUpperCase() || 'PL';
            const workModel = String(j.work_model || '').toUpperCase();
            return {
              id: String(j.id_job || j.id),
              badgePrimary: j.category_name || 'Mitra Resmi Polinela',
              badgePrimaryIcon: ASSETS.graduationCap,
              badgeSecondary:
                j.employment_type === 'CONTRACT'
                  ? j.contract_duration || 'Karyawan Kontrak'
                  : 'Karyawan Tetap',
              avatarCode: initials,
              avatarBg: '#06263D',
              avatarTextColor: '#FFFFFF',
              title: String(j.title || 'Lowongan Kerja'),
              company: compName,
              location: `${j.location || 'Bandar Lampung'}${workModel ? ` (${workModel})` : ''}`,
              locationIconType: workModel === 'REMOTE' ? 'wifi' : workModel === 'ONSITE' ? 'building' : 'pin',
              skills: Array.isArray(j.skills) && j.skills.length > 0 ? j.skills : ['POLAR'],
              metaFooter: `${j.applicants_count ?? 0} pelamar`,
              isBookmarked: false,
            };
          }),
        );
        const apps = Array.isArray(appRes?.data) ? appRes.data : [];
        const reviewing = apps.filter((a: any) =>
          ['SUBMITTED', 'REVIEWING'].includes(String(a.status || '').toUpperCase()),
        ).length;
        setAppCounts({ active: apps.length, reviewing });
      });
    };
    loadData();
    const unsub = navigation?.addListener?.('focus', loadData);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const activeFilterCount = selectedCategory !== 'Semua' ? 3 : 2;

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const safeJobs = Array.isArray(jobs) ? jobs : [];

    const list = safeJobs.filter(item => {
      if (!item) return false;

      const safeSkills = Array.isArray(item.skills) ? item.skills : [];
      const matchesQuery =
        !q ||
        (item.title || '').toLowerCase().includes(q) ||
        (item.company || '').toLowerCase().includes(q) ||
        safeSkills.some(s => String(s || '').toLowerCase().includes(q));

      if (!matchesQuery) {
        return false;
      }

      if (selectedCategory === 'Bandar Lampung') {
        return (item.location || '').toLowerCase().includes('bandar lampung');
      }

      if (selectedCategory === 'Magang/PKL') {
        const combined =
          `${item.badgePrimary || ''} ${item.badgeSecondary || ''} ${item.title || ''}`.toLowerCase();
        return (
          combined.includes('magang') ||
          combined.includes('pkl') ||
          combined.includes('intern')
        );
      }

      return true;
    });

    return sortOrder === 'Terbaru' ? list : [...list].reverse();
  }, [jobs, search, selectedCategory, sortOrder]);

  const toggleBookmark = (id: string) => {
    setJobs(prev =>
      prev.map(job =>
        job.id === id ? { ...job, isBookmarked: !job.isBookmarked } : job,
      ),
    );
  };

  const renderLocationIcon = (type: LowonganItem['locationIconType']) => {
    const iconMap: Record<
      LowonganItem['locationIconType'],
      ImageSourcePropType
    > = {
      pin: ASSETS.location,
      building: ASSETS.building,
      wifi: ASSETS.wifi,
      iot: ASSETS.iotSignal,
    };

    return (
      <Image
        source={iconMap[type]}
        style={styles.locationIcon}
        resizeMode="contain"
      />
    );
  };

  return (
    <View style={styles.container}>
      <HeaderMahasiswa navigation={navigation} activeRoute="BerandaMahasiswa" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Lowongan Kerja</Text>
        <Text style={styles.pageSubtitle}>
          Temukan peluang magang & kerja yang sesuai kemampuanmu
        </Text>

        {/* Status Lamaran Saya Banner */}
        <TouchableOpacity
          style={styles.statusBanner}
          activeOpacity={0.85}
          onPress={() => navigation?.navigate('StatusLamaranMahasiswa')}>
          <View style={styles.statusIconBox}>
            <Image
              source={ASSETS.clipboardCheck}
              style={styles.statusIconImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.statusInfo}>
            <Text style={styles.statusTitle}>Status Lamaran Saya</Text>
            <View style={styles.activePill}>
              <Text style={styles.activePillText}>{appCounts.active} Aktif</Text>
            </View>
            <Text style={styles.statusDesc}>{appCounts.reviewing} Dalam Review HRD mitra</Text>
          </View>

          <Image
            source={ASSETS.arrowRight}
            style={styles.bannerArrowIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Search Box */}
        <View style={styles.searchBox}>
          <Image
            source={ASSETS.search}
            style={styles.searchIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari posisi atau nama perusahaan..."
            placeholderTextColor="#7C8B99"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => setSearch('')}
              style={styles.clearSearchBtn}>
              <Image
                source={ASSETS.closeCircle}
                style={styles.clearSearchIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Verified Summary & Sort Row */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryLeft}>
            <Image
              source={ASSETS.verifiedBadge}
              style={styles.verifiedIcon}
              resizeMode="contain"
            />
            <Text style={styles.summaryText}>
              Menampilkan{' '}
              <Text style={styles.summaryBold}>{filteredJobs.length} Lowongan</Text>{' '}
              Terverifikasi
            </Text>
          </View>

          <TouchableOpacity
            style={styles.sortButton}
            activeOpacity={0.8}
            onPress={() =>
              setSortOrder(prev => (prev === 'Terbaru' ? 'Terlama' : 'Terbaru'))
            }>
            <Text style={styles.sortText}>{sortOrder}</Text>
            <Image
              source={ASSETS.chevronDown}
              style={styles.chevronDownIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Filter Chips Row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}>
          <TouchableOpacity
            style={styles.filterButton}
            activeOpacity={0.85}
            onPress={() => setSelectedCategory('Semua')}>
            <Image
              source={ASSETS.filterSliders}
              style={styles.filterSlidersIcon}
              resizeMode="contain"
            />
            <Text style={styles.filterButtonText}>Filter</Text>
            <View style={styles.filterCountBadge}>
              <Text style={styles.filterCountText}>{activeFilterCount}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.chip,
              selectedCategory === 'Semua' && styles.chipActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setSelectedCategory('Semua')}>
            <Text
              style={[
                styles.chipText,
                selectedCategory === 'Semua' && styles.chipTextActive,
              ]}>
              Semua ({jobs.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.chip,
              styles.locationChip,
              selectedCategory === 'Bandar Lampung' && styles.locationChipActive,
            ]}
            activeOpacity={0.85}
            onPress={() =>
              setSelectedCategory(prev =>
                prev === 'Bandar Lampung' ? 'Semua' : 'Bandar Lampung',
              )
            }>
            <Text
              style={[
                styles.chipText,
                styles.locationChipText,
                selectedCategory === 'Bandar Lampung' &&
                  styles.locationChipTextActive,
              ]}>
              Bandar Lampung
            </Text>
            {selectedCategory === 'Bandar Lampung' && (
              <Text style={styles.locationChipClose}>×</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.chip,
              selectedCategory === 'Magang/PKL' && styles.chipActive,
            ]}
            activeOpacity={0.85}
            onPress={() =>
              setSelectedCategory(prev =>
                prev === 'Magang/PKL' ? 'Semua' : 'Magang/PKL',
              )
            }>
            <Text
              style={[
                styles.chipText,
                selectedCategory === 'Magang/PKL' && styles.chipTextActive,
              ]}>
              Magang/PKL
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Job Cards */}
        {filteredJobs.map(item => (
          <View key={item.id} style={styles.card}>
            <View style={styles.badgeRow}>
              <View style={styles.leftBadgesGroup}>
                <View style={styles.tagBlue}>
                  {item.badgePrimaryIcon && (
                    <Image
                      source={item.badgePrimaryIcon}
                      style={styles.tagBlueIcon}
                      resizeMode="contain"
                    />
                  )}
                  <Text style={styles.tagBlueText}>{item.badgePrimary}</Text>
                </View>

                <View style={styles.tagGray}>
                  <Text style={styles.tagGrayText}>{item.badgeSecondary}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.bookmarkBtn}
                activeOpacity={0.75}
                onPress={() => toggleBookmark(item.id)}>
                <Image
                  source={ASSETS.bookmark}
                  style={[
                    styles.bookmarkIcon,
                    item.isBookmarked && styles.bookmarkIconActive,
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.jobHeader}>
              <View
                style={[
                  styles.companyAvatar,
                  { backgroundColor: item.avatarBg },
                ]}>
                <Text
                  style={[
                    styles.companyAvatarText,
                    { color: item.avatarTextColor },
                  ]}>
                  {item.avatarCode}
                </Text>
              </View>

              <View style={styles.jobMeta}>
                <Text numberOfLines={1} style={styles.jobTitle}>
                  {item.title}
                </Text>
                <Text numberOfLines={1} style={styles.companyName}>
                  {item.company}
                </Text>
              </View>
            </View>

            <View style={styles.locationRow}>
              {renderLocationIcon(item.locationIconType)}
              <Text numberOfLines={1} style={styles.locationText}>
                {item.location}
              </Text>
            </View>

            <View style={styles.skillsRow}>
              {(Array.isArray(item.skills) ? item.skills : []).map(skill => (
                <View key={skill} style={styles.skillPill}>
                  <Text style={styles.skillPillText}>{skill}</Text>
                </View>
              ))}
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.postedText}>{item.metaFooter}</Text>
              <TouchableOpacity
                style={styles.detailBtn}
                activeOpacity={0.85}
                onPress={() =>
                  navigation?.navigate('DetailLowonganMahasiswa', {
                    jobId: item.id,
                    job: item,
                  })
                }>
                <Text style={styles.detailBtnText}>Lihat Detail</Text>
                <Image
                  source={ASSETS.arrowRight}
                  style={styles.detailBtnArrowIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* ==================== PROYEK SAYA (DASHBOARD) ==================== */}
        <View style={styles.proyekSectionHeader}>
          <View style={styles.proyekHeaderLeft}>
            <Text style={styles.proyekSectionTitle}>Proyek Saya</Text>
            <Text style={styles.proyekSectionSub}>
              Pantau pesanan jasa freelance yang sedang{'\n'}kamu kerjakan
            </Text>
          </View>

          <TouchableOpacity
            style={styles.riwayatLinkBtn}
            activeOpacity={0.75}
            onPress={() => navigation?.navigate('RiwayatProyekMahasiswa')}>
            <Text style={styles.riwayatLinkText}>Riwayat{'\n'}Proyek</Text>
            <Image
              source={ASSETS.chevronRight}
              style={styles.riwayatChevron}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Proyek 1: Berjalan */}
        <View style={styles.card}>
          <View style={styles.proyekTopRow}>
            <Text style={styles.proyekCardTitle}>
              Redesain UI/UX Landing Page{'\n'}Wisata Pahawang
            </Text>
            <View style={styles.berjalanPill}>
              <View style={styles.berjalanDot} />
              <Text style={styles.berjalanText}>Berjalan</Text>
            </View>
          </View>

          <View style={styles.klienRow}>
            <Image
              source={ASSETS.user}
              style={styles.klienIcon}
              resizeMode="contain"
            />
            <Text style={styles.klienText}>
              Klien: Dinas Pariwisata Kab.{'\n'}Pesawaran (Bpk. Hendra)
            </Text>
          </View>

          <View style={styles.tenggatBox}>
            <Image
              source={ASSETS.calendar}
              style={styles.tenggatIconBlue}
              resizeMode="contain"
            />
            <Text style={styles.tenggatText}>
              Tenggat: <Text style={styles.tenggatBold}>28 Okt 2024</Text>{' '}
              (3 hari lagi)
            </Text>
          </View>

          <TouchableOpacity
            style={styles.detailProyekBtn}
            activeOpacity={0.85}
            onPress={() =>
              navigation?.navigate('DetailProyekMahasiswa', {
                projectId: 'pahawang-uiux',
              })
            }>
            <Image
              source={ASSETS.eye}
              style={styles.detailProyekIcon}
              resizeMode="contain"
            />
            <Text style={styles.detailProyekText}>Detail Proyek</Text>
          </TouchableOpacity>
        </View>

        {/* Proyek 2: Perlu Revisi */}
        <View style={styles.card}>
          <View style={styles.proyekTopRow}>
            <Text style={styles.proyekCardTitle}>
              Pembuatan Modul REST API{'\n'}Sistem Presensi Mahasiswa
            </Text>
            <View style={styles.revisiPill}>
              <Text style={styles.revisiExclaim}>!</Text>
              <Text style={styles.revisiText}>Perlu Revisi</Text>
            </View>
          </View>

          <View style={styles.klienRow}>
            <Image
              source={ASSETS.office}
              style={styles.klienIcon}
              resizeMode="contain"
            />
            <Text style={styles.klienText}>
              Klien: Startup AgriTech Solusindo
            </Text>
          </View>

          <View style={styles.tenggatBox}>
            <Image
              source={ASSETS.calendar}
              style={styles.tenggatIconRed}
              resizeMode="contain"
            />
            <Text style={styles.tenggatText}>
              Tenggat: <Text style={styles.tenggatBold}>31 Okt 2024</Text>
            </Text>
          </View>

          <View style={styles.catatanRevisiBox}>
            <Text style={styles.catatanExclaim}>!</Text>
            <Text style={styles.catatanRevisiText}>
              Catatan klien: Perlu penyesuaian endpoint{'\n'}otentikasi JWT dan
              respons QR Code.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.feedbackDarkBtn}
            activeOpacity={0.85}
            onPress={() =>
              navigation?.navigate('RevisiProyekMahasiswa', {
                projectId: 'presensi-api',
              })
            }>
            <Image
              source={ASSETS.editNote}
              style={styles.feedbackDarkIcon}
              resizeMode="contain"
            />
            <Text style={styles.feedbackDarkText}>Lihat Feedback & Revisi</Text>
          </TouchableOpacity>
        </View>

        {/* Banner Riwayat Pengerjaan Jasa */}
        <TouchableOpacity
          style={styles.riwayatBanner}
          activeOpacity={0.85}
          onPress={() =>
            navigation?.navigate('RiwayatTransaksiMahasiswa', {
              from: 'BerandaMahasiswa',
            })
          }>

          <View style={styles.riwayatBannerTextCol}>
            <Text style={styles.riwayatBannerTitle}>
              Riwayat Pengerjaan Jasa
            </Text>
            <Text style={styles.riwayatBannerSub}>
              8 proyek telah selesai dikerjakan & terbayar
            </Text>
          </View>

          <Image
            source={ASSETS.arrowRight}
            style={styles.riwayatBannerArrow}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Tips POLAR */}
        <TouchableOpacity
          style={styles.tipsBox}
          activeOpacity={0.85}
          onPress={() =>
            Alert.alert(
              'Tips POLAR',
              'Lengkapi deskripsi modul pada portofoliomu agar peluang diterima proyek freelance naik hingga 65%.',
            )
          }>
          <Image
            source={ASSETS.bulb}
            style={styles.tipsBulbIcon}
            resizeMode="contain"
          />
          <Text style={styles.tipsText}>
            Tips POLAR: Lengkapi deskripsi modul pada{'\n'}portofoliomu agar
            peluang diterima proyek freelance{'\n'}naik hingga 65%!
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <NavbarMahasiswa
        activeTab={activeTab}
        onSelectTab={tab => {
          setActiveTab(tab);
          if (tab === 'Lowongan') navigation?.navigate('LowonganMahasiswa');
          if (tab === 'Proyek') navigation?.navigate('ProyekMahasiswa');
          if (tab === 'Pesan') navigation?.navigate('PesanMahasiswa');
          if (tab === 'Menu/Akun') navigation?.navigate('MenuAkunMahasiswa');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#06263D',
    letterSpacing: -0.4,
  },
  pageSubtitle: {
    fontSize: 13.5,
    color: '#5A6B7C',
    marginTop: 4,
    marginBottom: 14,
    lineHeight: 19,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FC',
    borderRadius: 16,
    padding: 13,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#DCEBFA',
  },
  statusIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statusIconImage: {
    width: 22,
    height: 22,
    tintColor: '#FFFFFF',
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F2942',
  },
  activePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#D6EAFC',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
    marginTop: 4,
  },
  activePillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1A6291',
  },
  statusDesc: {
    fontSize: 12.5,
    color: '#4F6272',
    marginTop: 4,
  },
  bannerArrowIcon: {
    width: 18,
    height: 18,
    tintColor: '#1A6291',
    marginLeft: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  searchIcon: {
    width: 18,
    height: 18,
    tintColor: '#7C8B99',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
  clearSearchBtn: {
    padding: 4,
    marginLeft: 6,
  },
  clearSearchIcon: {
    width: 18,
    height: 18,
    tintColor: '#7C8B99',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verifiedIcon: {
    width: 16,
    height: 16,
    tintColor: '#1E6F9F',
  },
  summaryText: {
    fontSize: 13,
    color: '#5A6B7C',
  },
  summaryBold: {
    fontWeight: '700',
    color: '#0F2942',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E6F9F',
  },
  chevronDownIcon: {
    width: 14,
    height: 14,
    tintColor: '#1E6F9F',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 4,
    marginBottom: 14,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 22,
    paddingHorizontal: 13,
    paddingVertical: 8,
    gap: 6,
  },
  filterSlidersIcon: {
    width: 15,
    height: 15,
    tintColor: '#0F2942',
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F2942',
  },
  filterCountBadge: {
    backgroundColor: '#06263D',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterCountText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8.5,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chipActive: {
    backgroundColor: '#06263D',
    borderColor: '#06263D',
  },
  locationChip: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    gap: 6,
  },
  locationChipActive: {
    backgroundColor: '#DCEBFA',
    borderColor: '#C5DEF5',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  locationChipText: {
    color: '#334155',
  },
  locationChipTextActive: {
    fontWeight: '700',
    color: '#1A6291',
  },
  locationChipClose: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A6291',
    lineHeight: 15,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8EEF3',
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  leftBadgesGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  tagBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F1FA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 5,
  },
  tagBlueIcon: {
    width: 13,
    height: 13,
    tintColor: '#1B689B',
  },
  tagBlueText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1B689B',
  },
  tagGray: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  tagGrayText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#475569',
  },
  bookmarkBtn: {
    padding: 4,
  },
  bookmarkIcon: {
    width: 18,
    height: 18,
    tintColor: '#0F172A',
  },
  bookmarkIconActive: {
    tintColor: '#06263D',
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
    fontWeight: '800',
    fontSize: 16,
  },
  jobMeta: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  companyName: {
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },
  locationIcon: {
    width: 15,
    height: 15,
    tintColor: '#4E6579',
  },
  locationText: {
    fontSize: 13,
    color: '#475569',
    flex: 1,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  skillPill: {
    backgroundColor: '#F2F5F8',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
    gap: 10,
  },
  postedText: {
    fontSize: 12,
    color: '#64748B',
    flex: 1,
  },
  detailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E7F2FB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  detailBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A6291',
  },
  detailBtnArrowIcon: {
    width: 15,
    height: 15,
    tintColor: '#1A6291',
  },

  // PROYEK SAYA SECTION
  proyekSectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 14,
    gap: 12,
  },
  proyekHeaderLeft: {
    flex: 1,
  },
  proyekSectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  proyekSectionSub: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 3,
  },
  riwayatLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: 2,
  },
  riwayatLinkText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#286184',
    textAlign: 'right',
    lineHeight: 18,
  },
  riwayatChevron: {
    width: 14,
    height: 14,
    tintColor: '#286184',
  },
  proyekTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 10,
  },
  proyekCardTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 23,
    letterSpacing: -0.25,
  },
  berjalanPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D6ECFA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
  },
  berjalanDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1B689B',
  },
  berjalanText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1B689B',
  },
  revisiPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDE8E8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
  },
  revisiExclaim: {
    fontSize: 12,
    fontWeight: '800',
    color: '#DC2626',
  },
  revisiText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#DC2626',
  },
  klienRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 12,
  },
  klienIcon: {
    width: 16,
    height: 16,
    tintColor: '#64748B',
    marginTop: 2,
  },
  klienText: {
    flex: 1,
    fontSize: 13.5,
    color: '#64748B',
    lineHeight: 19,
  },
  tenggatBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF5FC',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 9,
    marginBottom: 12,
  },
  tenggatIconBlue: {
    width: 17,
    height: 17,
    tintColor: '#1B689B',
  },
  tenggatIconRed: {
    width: 17,
    height: 17,
    tintColor: '#DC2626',
  },
  tenggatText: {
    fontSize: 13.5,
    color: '#334155',
  },
  tenggatBold: {
    fontWeight: '800',
    color: '#0F172A',
  },
  detailProyekBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E7F2FB',
    borderRadius: 12,
    paddingVertical: 12,
    gap: 8,
  },
  detailProyekIcon: {
    width: 17,
    height: 17,
    tintColor: '#0F172A',
  },
  detailProyekText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  catatanRevisiBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FDF2F2',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 9,
    marginBottom: 12,
  },
  catatanExclaim: {
    fontSize: 14,
    fontWeight: '800',
    color: '#DC2626',
    lineHeight: 19,
  },
  catatanRevisiText: {
    flex: 1,
    fontSize: 13,
    color: '#B91C1C',
    lineHeight: 18.5,
  },
  feedbackDarkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 12,
    paddingVertical: 13,
    gap: 8,
  },
  feedbackDarkIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  feedbackDarkText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  riwayatBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FC',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#DCEBFA',
    gap: 12,
  },
  riwayatCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  riwayatCheckIcon: {
    width: 22,
    height: 22,
    tintColor: '#286184',
  },
  riwayatBannerTextCol: {
    flex: 1,
  },
  riwayatBannerTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  riwayatBannerSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  riwayatBannerArrow: {
    width: 18,
    height: 18,
    tintColor: '#1E293B',
  },
  tipsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FC',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#DCEBFA',
    gap: 12,
  },
  tipsBulbIcon: {
    width: 22,
    height: 22,
    tintColor: '#286184',
  },
  tipsText: {
    flex: 1,
    fontSize: 13,
    color: '#475569',
    lineHeight: 18.5,
  },
});