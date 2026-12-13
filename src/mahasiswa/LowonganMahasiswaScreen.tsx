import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Job, jobsApi } from '../services/jobs.api';
import HeaderMahasiswa from './HeaderMahasiswa';
import NavbarMahasiswa, { NavTabKey } from './NavbarMahasiswa';

type Props = {
  navigation?: any;
};

type JobItem = {
  id: string;
  badges: string[];
  initials: string;
  avatarBg: string;
  avatarTextColor: string;
  title: string;
  company: string;
  locationIcon: ImageSourcePropType;
  location: string;
  skills: string[];
  footerInfo: string;
};

export default function LowonganMahasiswaScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [locationChipVisible, setLocationChipVisible] = useState(true);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<NavTabKey>('Lowongan');
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [difficultyFilter, setDifficultyFilter] = useState('Semua');
  const [budgetFilter, setBudgetFilter] = useState('Semua');
  const [deadlineFilter, setDeadlineFilter] = useState('Semua');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);
    const timer = setTimeout(() => {
      jobsApi
        .list(buildJobQuery())
        .then(result => {
          if (!active) return;
          setJobs(
            result.data.map((job: Job, index: number) => ({
              id: String(job.id ?? index),
              badges: [
                String(job.job_type ?? 'Lowongan'),
                String(job.category ?? 'Umum'),
              ],
              initials: String(job.company_name ?? 'PT')
                .split(/\s+/)
                .map(part => part[0])
                .join('')
                .slice(0, 3)
                .toUpperCase(),
              avatarBg: '#0F2942',
              avatarTextColor: '#FFFFFF',
              title: String(job.title ?? 'Lowongan'),
              company: String(job.company_name ?? '-'),
              locationIcon: require('../assets/Mahasiswa/location.png'),
              location: String(job.location ?? '-'),
              skills:
                typeof job.requirements === 'string'
                  ? job.requirements.split(',').map((s: string) => s.trim()).filter(Boolean)
                  : [],
              footerInfo: job.deadline
                ? `Batas ${String(job.deadline)}`
                : 'Tanggal belum ditentukan',
            })),
          );
        })
        .catch(
          err =>
            active &&
            setLoadError(err instanceof Error ? err.message : 'Gagal memuat lowongan.'),
        )
        .finally(() => active && setLoading(false));
    }, search ? 350 : 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search, categoryFilter, difficultyFilter, budgetFilter, deadlineFilter]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  const handleTabChange = (tab: NavTabKey) => {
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

  const buildJobQuery = () => {
    const params = new URLSearchParams();
    params.set('limit', '50');
    if (search.trim()) params.set('search', search.trim());
    if (categoryFilter !== 'Semua') params.set('category', categoryFilter);
    if (difficultyFilter !== 'Semua') params.set('difficulty', difficultyFilter);
    if (budgetFilter !== 'Semua') params.set('budget', budgetFilter);
    if (deadlineFilter !== 'Semua') params.set('deadline', deadlineFilter);
    return `?${params.toString()}`;
  };

  const filteredJobs = jobs.filter(
    job =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <HeaderMahasiswa navigation={navigation} subtitle="Lowongan" />
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#286184" />
          <Text style={styles.loaderText}>Memuat lowongan...</Text>
        </View>
        <NavbarMahasiswa activeTab={activeTab} onSelectTab={handleTabChange} />
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.container}>
        <HeaderMahasiswa navigation={navigation} subtitle="Lowongan" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{loadError}</Text>
        </View>
        <NavbarMahasiswa activeTab={activeTab} onSelectTab={handleTabChange} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <HeaderMahasiswa navigation={navigation} subtitle="Lowongan" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Judul Halaman */}
        <Text style={styles.pageTitle}>Lowongan Kerja</Text>
        <Text style={styles.pageSubtitle}>
          Temukan peluang magang & kerja yang sesuai kemampuanmu.
        </Text>

        {/* Banner Status Lamaran Saya */}
        <TouchableOpacity
          style={styles.statusBanner}
          activeOpacity={0.8}
          onPress={() => navigation?.navigate('StatusLamaranMahasiswa')}>
          <View style={styles.statusIconBox}>
            <Image
              source={require('../assets/Mahasiswa/checkboxstatus.png')}
              style={styles.statusBannerAssetIcon}
              resizeMode="contain"
            />
          </View>
          <View style={styles.statusInfo}>
            <View style={styles.statusTitleRow}>
              <Text style={styles.statusTitle}>Status Lamaran Saya</Text>
              <View style={styles.activePill}>
                <Text style={styles.activePillText}>Riwayat</Text>
              </View>
            </View>
            <Text style={styles.statusDesc}>Lihat perkembangan seluruh lamaran Anda</Text>
          </View>
          <Image
            source={require('../assets/Mahasiswa/arrow-right.png')}
            style={styles.chevronAssetIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Image
            source={require('../assets/Mahasiswa/search.png')}
            style={styles.searchAssetIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari posisi atau nama perusahaan..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity
            style={styles.clearBtn}
            onPress={() => setSearch('')}>
            <Image
              source={require('../assets/Mahasiswa/close-circle.png')}
              style={styles.clearAssetIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Filter Jobs sesuai kolom tabel jobs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {['Semua', 'Teknologi', 'Desain', 'Bisnis', 'Pendidikan'].map(value => (
            <TouchableOpacity key={`category-${value}`} style={[styles.chip, categoryFilter === value && styles.chipActive]} onPress={() => setCategoryFilter(value)}>
              <Text style={[styles.chipText, categoryFilter === value && styles.chipTextActive]}>{value === 'Semua' ? 'Kategori: Semua' : value}</Text>
            </TouchableOpacity>
          ))}
          {['Semua', 'Mudah', 'Sedang', 'Sulit'].map(value => (
            <TouchableOpacity key={`difficulty-${value}`} style={[styles.chip, difficultyFilter === value && styles.chipActive]} onPress={() => setDifficultyFilter(value)}>
              <Text style={[styles.chipText, difficultyFilter === value && styles.chipTextActive]}>{value === 'Semua' ? 'Kesulitan: Semua' : value}</Text>
            </TouchableOpacity>
          ))}
          {['Semua', '0-500000', '500000-2000000', '2000000-'].map(value => (
            <TouchableOpacity key={`budget-${value}`} style={[styles.chip, budgetFilter === value && styles.chipActive]} onPress={() => setBudgetFilter(value)}>
              <Text style={[styles.chipText, budgetFilter === value && styles.chipTextActive]}>{value === 'Semua' ? 'Anggaran: Semua' : value}</Text>
            </TouchableOpacity>
          ))}
          {['Semua', '7', '30', '90'].map(value => (
            <TouchableOpacity key={`deadline-${value}`} style={[styles.chip, deadlineFilter === value && styles.chipActive]} onPress={() => setDeadlineFilter(value)}>
              <Text style={[styles.chipText, deadlineFilter === value && styles.chipTextActive]}>{value === 'Semua' ? 'Deadline: Semua' : `${value} hari lagi`}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Subheader Jumlah Lowongan Terverifikasi */}
        <View style={styles.verifiedRow}>
          <View style={styles.verifiedLeft}>
            <View style={styles.verifiedCheckCircle}>
              <Image
                source={require('../assets/Mahasiswa/checkbox.png')}
                style={styles.verifiedCheckAssetIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.verifiedText}>
              Menampilkan <Text style={styles.verifiedBold}>{jobs.length} Lowongan</Text>{' '}
              Terverifikasi
            </Text>
          </View>
          <TouchableOpacity style={styles.sortBtn}>
            <Text style={styles.sortText}>Terbaru</Text>
            <Image
              source={require('../assets/Mahasiswa/chevron-down.png')}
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
                      style={idx === 0 ? styles.tagBlue : styles.tagGray}>
                      <Text
                        style={
                          idx === 0 ? styles.tagBlueText : styles.tagGrayText
                        }>
                        {badge}
                      </Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  onPress={() => toggleBookmark(job.id)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  style={styles.bookmarkBtn}>
                  <Image
                    source={require('../assets/Mahasiswa/bookmark.png')}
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
              <View style={[styles.metaLineRow, { marginBottom: 10 }]}>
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
                  onPress={() =>
                    navigation?.navigate('DetailLowonganMahasiswa', { job })
                  }>
                  <Text style={styles.detailBtnText}>Lihat Detail</Text>
                  <Image
                    source={require('../assets/Mahasiswa/arrow-right.png')}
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
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  pageTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    color: '#0F172A',
  },
  pageSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 14,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FA',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D6E6F4',
  },
  statusIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#15344E',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statusBannerAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  statusInfo: {
    flex: 1,
  },
  statusTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F2942',
  },
  activePill: {
    backgroundColor: '#D0E4F5',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  activePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#1D4E6E',
  },
  statusDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },
  chevronAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#3B6E94',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchAssetIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    tintColor: '#64748B',
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#0F172A',
    height: 44,
  },
  clearBtn: {
    padding: 4,
  },
  clearAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#94A3B8',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  filterIconBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 6,
  },
  filterAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#0F2942',
  },
  filterIconText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F2942',
  },
  filterCountBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#15344E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#FFFFFF',
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  chipActive: {
    backgroundColor: '#15344E',
  },
  chipText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#334155',
  },
  chipTextActive: {
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  locationChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#EBF4FA',
    borderWidth: 1,
    borderColor: '#CBE0F2',
  },
  locationChipText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#1D4E6E',
  },
  verifiedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  verifiedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verifiedCheckCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedCheckAssetIcon: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  verifiedText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
  },
  verifiedBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortText: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#475569',
  },
  sortChevronAsset: {
    width: 12,
    height: 12,
    tintColor: '#475569',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  tagBlue: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagBlueText: {
    fontFamily: 'Inter-Medium',
    fontSize: 10,
    color: '#1D4E6E',
  },
  tagGray: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagGrayText: {
    fontFamily: 'Inter-Medium',
    fontSize: 10,
    color: '#475569',
  },
  bookmarkBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#94A3B8',
  },
  bookmarkAssetIconActive: {
    tintColor: '#000000',
  },
  jobHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  companyAvatar: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
  },
  jobMeta: {
    flex: 1,
  },
  jobTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  companyName: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  metaLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 3,
  },
  metaAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  locationText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  skillPill: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  skillPillText: {
    fontFamily: 'Inter-Medium',
    fontSize: 10,
    color: '#1E40AF',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 10,
  },
  postedText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  detailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  detailBtnText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#15344E',
  },
  detailArrowAsset: {
    width: 13,
    height: 13,
    tintColor: '#15344E',
  },
  loaderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    marginTop: 12,
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#64748B',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  errorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#FFFFFF',
  },
});