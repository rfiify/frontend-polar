import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageBackground,
  ImageSourcePropType,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { gigsApi } from '../services/gigs.api';
import { getKlienSession, KlienUser } from './authSession';
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';
import { klienService } from './klienService';

const ICONS = {
  bell: require('../assets/iconBell.png'),
  profile: require('../assets/iconProfile.png'),
  search: require('../assets/klien/dashboardKlien/iconSearch.png'),
  filter: require('../assets/klien/dashboardKlien/iconFilter.png'),
  briefcase: require('../assets/klien/dashboardKlien/iconBriefcase.png'),
  student: require('../assets/klien/dashboardKlien/iconStudent.png'),
  clock: require('../assets/klien/dashboardKlien/iconClock.png'),
  chat: require('../assets/klien/dashboardKlien/iconChat.png'),
  verified: require('../assets/klien/dashboardKlien/iconVerified.png'),
  star: require('../assets/klien/dashboardKlien/iconStar.png'),
  trophy: require('../assets/klien/dashboardKlien/iconTrophy.png'),
};

const DASHBOARD_ASSETS: Record<string, ImageSourcePropType> = {
  avatarBagus: require('../assets/kandidat/bagusPratama.png'),
  avatarSiti: require('../assets/kandidat/sitiRahmawati.png'),
  portfolioRekamMedis: require('../assets/klien/klienDetailTalenta/rekam-medis.png'),
  portfolioEcommerceKrakatau: require('../assets/klien/klienDetailTalenta/kopi-krakatau.png'),
  portfolioPortalPolinela: require('../assets/klien/klienDetailTalenta/kopi-krakatau.png'),
};

const DUMMY_PORTFOLIO_IMAGES = {
  rekamMedis:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  ecommerceKrakatau:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
  portalPolinela:
    'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1000&q=80',
};

const DUMMY_AVATARS = {
  bagus:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  siti:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
};

const CATEGORIES = ['Semua Kategori', 'Desain & UI/UX', 'Web & Mobile'];

const COLORS = {
  navy: '#123447',
  navyDeep: '#0A2942',
  blue: '#1D6A97',
  blueBadgeBg: '#DCEBFA',
  blueBadgeText: '#1D6A97',
  softBtnBg: '#EBF4FA',
  softBtnText: '#123447',
  background: '#F8FAFC',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#7E8D99',
  border: '#E8EEF3',
  chipBg: '#F1F5F9',
  chipText: '#334155',
  acceptedBg: '#86EFAC',
  acceptedText: '#0F291A',
};

type Props = {
  navigation: any;
  route: { params?: { user?: KlienUser } };
};

const resolveImageSource = (
  rawSource: any,
  localFallback: ImageSourcePropType,
  uriFallback: string,
): ImageSourcePropType => {
  if (typeof rawSource === 'number') {
    return rawSource;
  }
  if (typeof rawSource === 'string' && rawSource.trim().length > 0) {
    return { uri: rawSource };
  }
  if (localFallback) {
    return localFallback;
  }
  return { uri: uriFallback };
};

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AF';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const DashboardKlien = ({ navigation, route }: Props) => {
  const [user, setUser] = useState<KlienUser>(route.params?.user || {});
  const [checkingSession, setCheckingSession] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
  const [featuredTalents, setFeaturedTalents] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;

    const verifySession = async () => {
      const session = await getKlienSession();
      if (!mounted) return;

      if (!session) {
        setCheckingSession(false);
        navigation.reset({ index: 0, routes: [{ name: 'LoginKlien' }] });
        return;
      }

      setUser(route.params?.user || session.user || {});
      setCheckingSession(false);
    };

    verifySession();
    return () => {
      mounted = false;
    };
  }, [navigation, route.params]);

  useEffect(() => {
    let mounted = true;

    gigsApi.talents()
      .then(async response => {
        const students = (response.data || []).slice(0, 3);
        const enriched = await Promise.all(
          students.map(async (student: any) => {
            try {
              const detail = await gigsApi.talentDetail(student.id);
              const data = detail.data as any;
              return {
                id: data.id,
                userId: data.user_id,
                name: data.name,
                major: data.major || data.title || 'Program studi belum diisi',
                roleTag: data.title || 'Talenta Mahasiswa',
                achievement: `${data.completed_projects || 0} proyek selesai`,
                rating: Number(data.average_rating || 0).toFixed(1),
                reviewCount: Number(data.total_reviews || 0),
                skills: data.title ? [data.title] : ['Keahlian belum diisi'],
                avatar: data.profile_photo || null,
                portfolios: (data.portfolios || []).slice(0, 2).map((portfolio: any) => ({
                  title: portfolio.title,
                  image: portfolio.file_url,
                })),
              };
            } catch {
              return {
                id: student.id,
                userId: student.user_id,
                name: student.name,
                major: student.major || student.title || 'Program studi belum diisi',
                roleTag: student.title || 'Talenta Mahasiswa',
                achievement: `${student.completed_projects || 0} proyek selesai`,
                rating: Number(student.average_rating || 0).toFixed(1),
                reviewCount: Number(student.total_reviews || 0),
                skills: student.title ? [student.title] : ['Keahlian belum diisi'],
                avatar: student.profile_photo || null,
                portfolios: [],
              };
            }
          }),
        );

        if (mounted) setFeaturedTalents(enriched);
      })
      .catch(() => {
        if (mounted) setFeaturedTalents([]);
      });

    return () => { mounted = false; };
  }, []);

  const displayName =
    user.name || user.nama || user.fullName || user.email || 'Pengguna';

  const organizationLabel =
    'Mitra Industri UMKM Kopi Krakatau • Polinela Hub';

  const activeProjects = klienService
    .getProjects()
    .filter(project => project.status !== 'Selesai');

  const rawTalents = klienService.getTalents() || [];

  useEffect(() => {
    setFeaturedTalents(rawTalents);
  }, [rawTalents]);

  if (checkingSession) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Memuat dashboard...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
      />

      <View style={styles.headerWrapper}>
        <KlienHeader navigation={navigation} title="Beranda" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.greetingSection}>
          <Text style={styles.greetingTitle}>Halo, {displayName} 👋</Text>
          <Text numberOfLines={1} style={styles.greetingSubtitle}>
            {organizationLabel}
          </Text>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Image
              source={ICONS.search}
              style={styles.searchIcon}
              resizeMode="contain"
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Cari freelancer, keahlian (UI/UX, IoT, Web)..."
              placeholderTextColor={COLORS.textMuted}
              style={styles.searchInput}
              returnKeyType="search"
              onSubmitEditing={() =>
                navigation.navigate('KlienTalenta', { query: searchQuery })
              }
            />
          </View>

          <TouchableOpacity
            style={styles.filterButton}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('KlienTalenta', {
                query: searchQuery,
                category: selectedCategory,
              })
            }>
            <Image
              source={ICONS.filter}
              style={styles.filterIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}>
          {CATEGORIES.map(category => {
            const isActive = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  isActive && styles.categoryChipActive,
                ]}
                activeOpacity={0.85}
                onPress={() => setSelectedCategory(category)}>
                <Text
                  style={[
                    styles.categoryChipText,
                    isActive && styles.categoryChipTextActive,
                  ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Pesanan Aktif */}
        <View style={styles.sectionRowHeader}>
          <View style={styles.sectionTitleWithBadge}>
            <Text style={styles.sectionHeading}>Pesanan Aktif</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>2 Proyek</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('KlienPesanan')}>
            <Text style={styles.linkAction}>Lihat Semua ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.orderCard}>
          <View style={styles.orderTopRow}>
            <Text style={styles.orderTitle}>
              {'Desain UI/UX Mobile App Kopi\nKrakatau'}
            </Text>
            <View style={[styles.statusPill, styles.statusPillInfo]}>
              <View style={[styles.statusDot, styles.statusDotInfo]} />
              <Text style={[styles.statusPillText, styles.statusPillTextInfo]}>
                Milestone 2/3
              </Text>
            </View>
          </View>

          <View style={styles.orderMetaRow}>
            <Image
              source={ICONS.briefcase}
              style={styles.metaIconImage}
              resizeMode="contain"
            />
            <Text style={styles.orderMetaText}>
              Bagus Pratama • D4 TRPL Smt 7
            </Text>
          </View>

          <View style={styles.orderBottomRow}>
            <View style={styles.deadlineGroup}>
              <Image
                source={ICONS.clock}
                style={styles.deadlineIconImage}
                resizeMode="contain"
              />
              <Text style={styles.deadlineText}>
                Tenggat: <Text style={styles.deadlineBold}>2 Hari Lagi</Text>
              </Text>
            </View>

            <TouchableOpacity
              style={styles.reviewButton}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('KlienReviewMilestone', {
                  projectId: activeProjects[0]?.id,
                  milestoneTitle: 'Deliverable Milestone 2 Siap Ditinjau',
                })
              }>
              <View style={styles.reviewButtonContent}>
                <Image
                  source={ICONS.chat}
                  style={styles.reviewIcon}
                  resizeMode="contain"
                />
                <Text style={styles.reviewButtonText}>Review Milestone</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.orderCard}
          onPress={() =>
            navigation.navigate('KlienNegosiasiKesepakatan', {
              code: 'ID #PRJ-2048',
              title: 'Sistem Landing Page Katalog UMKM',
              freelancerName: 'Tim Lab RPL Polinela (3 Mahasiswa)',
              freelancerMajor: 'Polinela Hub • Terverifikasi',
            })
          }>
          <View style={styles.orderTopRow}>
            <Text style={styles.orderTitle}>
              {'Sistem Landing Page\nKatalog UMKM'}
            </Text>
            <View style={[styles.statusPill, styles.statusPillAccepted]}>
              <View style={[styles.statusDot, styles.statusDotAccepted]} />
              <Text
                style={[styles.statusPillText, styles.statusPillTextAccepted]}>
                Diterima
              </Text>
            </View>
          </View>

          <View style={styles.orderMetaRow}>
            <Image
              source={ICONS.student}
              style={styles.metaIconImage}
              resizeMode="contain"
            />
            <Text style={styles.orderMetaText}>
              {'Tim Lab RPL Polinela (3\nMahasiswa)'}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Talenta Mahasiswa Unggulan */}
        <View style={styles.talentSectionHeader}>
          <View>
            <Text style={styles.sectionHeading}>Talenta Mahasiswa Unggulan</Text>
            <Text style={styles.sectionSubheading}>
              Siap kerja lepas berstandar industri
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('KlienTalenta')}>
            <Text style={styles.linkAction}>Eksplor ›</Text>
          </TouchableOpacity>
        </View>

        {featuredTalents.length === 0 && (
          <View style={styles.emptyTalentCard}>
            <Text style={styles.emptyTalentText}>Belum ada talenta mahasiswa terdaftar.</Text>
          </View>
        )}

        {featuredTalents.map((talent: any, idx: number) => {
          const talentName = talent.name || 'Nama mahasiswa belum diisi';
          const skills: string[] = Array.isArray(talent.skills) ? talent.skills : [];
          const portfolios: Array<{ title: string; imageSource: ImageSourcePropType }> =
            (talent.portfolios || []).map((portfolio: any) => ({
              title: portfolio.title || 'Portofolio Mahasiswa',
              imageSource: typeof portfolio.image === 'string'
                ? { uri: portfolio.image }
                : ICONS.profile,
            }));
          const avatarSource = typeof talent.avatar === 'string'
            ? { uri: talent.avatar }
            : ICONS.profile;
          const isInitialsCard = !talent.avatar;

          return (
            <View key={talent.id || idx} style={styles.talentCard}>
              <View style={styles.talentHeaderRow}>
                <View style={styles.talentAvatarWrap}>
                  {isInitialsCard ? (
                    <View style={styles.initialsAvatarBox}>
                      <Text style={styles.initialsAvatarText}>
                        {getInitials(talentName)}
                      </Text>
                    </View>
                  ) : (
                    <Image
                      source={avatarSource}
                      style={styles.talentAvatar}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.verifiedBadge}>
                    <Image
                      source={ICONS.verified}
                      style={styles.verifiedIcon}
                      resizeMode="contain"
                    />
                  </View>
                </View>

                <View style={styles.talentInfo}>
                  <Text style={styles.talentName}>{talentName}</Text>
                  <Text style={styles.talentMajor}>
                    {talent.major || 'Program studi belum diisi'}
                  </Text>

                  <View style={styles.roleBadgesRow}>
                    <View style={styles.primaryTag}>
                      <Text style={styles.primaryTagText}>
                        {talent.roleTag || 'Talenta Mahasiswa'}
                      </Text>
                    </View>

                    {talent.achievement ? (
                      <View style={styles.achievementTag}>
                        <Image
                          source={ICONS.trophy}
                          style={styles.achievementIcon}
                          resizeMode="contain"
                        />
                        <Text style={styles.achievementTagText}>
                          {talent.achievement}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </View>

                <View style={styles.ratingBox}>
                  <Image
                    source={ICONS.star}
                    style={styles.ratingStarIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.ratingScore}>
                    {talent.rating || '0.0'}
                  </Text>
                  <Text style={styles.ratingCount}>
                    ({talent.reviewCount || 0})
                  </Text>
                </View>
              </View>

              <View style={styles.skillsRow}>
                {skills.map(skill => (
                  <View key={skill} style={styles.skillChip}>
                    <Text style={styles.skillChipText}>{skill}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.portfolioLabel}>
                <Text>Portofolio Pilihan:</Text>
              </View>

              <View style={styles.portfolioGrid}>
                {portfolios.map((item, pIdx) => (
                  <TouchableOpacity
                    key={item.title + pIdx}
                    activeOpacity={0.88}
                    style={[
                      styles.portfolioTile,
                      portfolios.length === 1 && styles.portfolioTileFull,
                    ]}
                    onPress={() =>
                      navigation.navigate('KlienDetailTalenta', {
                        id: talent.id,
                        portfolioTitle: item.title,
                      })
                    }>
                    <ImageBackground
                      source={item.imageSource}
                      style={styles.portfolioImage}
                      imageStyle={styles.portfolioImageRadius}
                      resizeMode="cover">
                      <View style={styles.portfolioOverlay}>
                        <Text
                          numberOfLines={1}
                          style={styles.portfolioCaption}>
                          {item.title}
                        </Text>
                      </View>
                    </ImageBackground>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.talentActionsRow}>
                <TouchableOpacity
                  style={styles.detailButton}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation.navigate('KlienDetailTalenta', {
                      id: talent.id,
                    })
                  }>
                  <Text style={styles.detailButtonText}>Lihat Detail</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.hireButton}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation.navigate('TawarkanProyek', {
                      talentId: talent.id,
                    })
                  }>
                  <Text style={styles.hireButtonText}>Tawari Proyek</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <KlienBottomNav navigation={navigation} active="DashboardKlien" />
    </SafeAreaView>
  );
};

export default DashboardKlien;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },

  headerWrapper: {
    paddingTop: Platform.OS === 'android' ? 0 : 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },

  greetingSection: {
    marginBottom: 12,
  },
  greetingTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  greetingSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 3,
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchBox: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    width: 17,
    height: 17,
    marginRight: 8,
    tintColor: COLORS.textMuted,
  },
  searchInput: {
    flex: 1,
    fontSize: 12.5,
    color: COLORS.textPrimary,
    paddingVertical: 0,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navyDeep,
  },

  categoryList: {
    paddingTop: 12,
    paddingBottom: 6,
    gap: 8,
  },
  categoryChip: {
    height: 34,
    paddingHorizontal: 15,
    borderRadius: 17,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryChipActive: {
    backgroundColor: COLORS.navyDeep,
    borderColor: COLORS.navyDeep,
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.chipText,
  },
  categoryChipTextActive: {
    color: COLORS.white,
    fontWeight: '700',
  },

  sectionRowHeader: {
    marginTop: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitleWithBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  countBadge: {
    marginLeft: 8,
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  countBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  linkAction: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blue,
  },

  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 12,
    shadowColor: COLORS.navyDeep,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  orderTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  orderTitle: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 21,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusPillInfo: {
    backgroundColor: '#DCEBFA',
  },
  statusPillAccepted: {
    backgroundColor: COLORS.acceptedBg,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  statusDotInfo: {
    backgroundColor: '#1E5B8A',
  },
  statusDotAccepted: {
    backgroundColor: COLORS.acceptedText,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statusPillTextInfo: {
    color: '#1E5B8A',
  },
  statusPillTextAccepted: {
    color: COLORS.acceptedText,
  },
  orderMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  metaIconImage: {
    width: 15,
    height: 15,
    marginRight: 7,
    tintColor: '#475569',
  },
  orderMetaText: {
    flex: 1,
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
  },
  orderBottomRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  deadlineGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  deadlineIconImage: {
    width: 14,
    height: 14,
    marginRight: 5,
    tintColor: '#DC2626',
  },
  deadlineText: {
    fontSize: 12,
    color: '#475569',
  },
  deadlineBold: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  reviewButton: {
    backgroundColor: '#EBF4FA',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  reviewButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewIcon: {
    width: 14,
    height: 14,
    marginRight: 6,
    tintColor: '#123447',
  },
  reviewButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#123447',
  },

  talentSectionHeader: {
    marginTop: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  sectionSubheading: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  talentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 14,
    shadowColor: COLORS.navyDeep,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  talentHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  talentAvatarWrap: {
    width: 52,
    height: 52,
    position: 'relative',
    marginRight: 11,
  },
  talentAvatar: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.chipBg,
  },
  initialsAvatarBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#E3EFFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsAvatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navyDeep,
  },
  verifiedBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.blue,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedIcon: {
    width: 10,
    height: 10,
    tintColor: COLORS.white,
  },
  talentInfo: {
    flex: 1,
  },
  talentName: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  talentMajor: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  roleBadgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 7,
  },
  primaryTag: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
  },
  primaryTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  achievementTag: {
    backgroundColor: '#E6F1FA',
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIcon: {
    width: 12,
    height: 12,
    marginRight: 4,
    tintColor: COLORS.blueBadgeText,
  },
  achievementTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },
  ratingStarIcon: {
    width: 14,
    height: 14,
    marginRight: 2,
    tintColor: COLORS.blue,
  },
  ratingScore: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.blue,
  },
  ratingCount: {
    fontSize: 11.5,
    color: COLORS.textMuted,
    marginLeft: 2,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  skillChip: {
    backgroundColor: COLORS.chipBg,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 4.5,
  },
  skillChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.chipText,
  },
  portfolioLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginTop: 12,
    marginBottom: 8,
  },
  portfolioGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  portfolioTile: {
    flex: 1,
    height: 92,
    borderRadius: 12,
    overflow: 'hidden',
  },
  portfolioTileFull: {
    flex: 1,
  },
  portfolioImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  portfolioImageRadius: {
    borderRadius: 12,
  },
  portfolioOverlay: {
    backgroundColor: 'rgba(10, 41, 66, 0.65)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  portfolioCaption: {
    flex: 1,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.white,
  },
  behanceChip: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  behanceChipText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  talentActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  detailButton: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.softBtnBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailButtonText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.softBtnText,
  },
  hireButton: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hireButtonText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  bottomSpacer: {
    height: 12,
  },
  emptyTalentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTalentText: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});