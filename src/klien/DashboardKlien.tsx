import React, { useEffect, useState } from 'react';
import {
    Image,
    ImageBackground,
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
import { profileApi } from '../services/profile.api';
import { getKlienSession, KlienUser } from './authSession';
import KlienBottomNav from './components/KlienBottomNav';
import { klienService } from './klienService';

const iconBell = require('../assets/iconBell.png');
const iconProfile = require('../assets/iconProfile.png');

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
    navyDeep: '#0B2433',
    blue: '#226B9A',
    blueBadgeBg: '#D8EEF8',
    blueBadgeText: '#1A638E',
    softBtnBg: '#EBF4FA',
    softBtnText: '#1D5F8A',
    background: '#F9FBFC',
    white: '#FFFFFF',
    textPrimary: '#13222C',
    textSecondary: '#5B6A75',
    textMuted: '#84939E',
    border: '#E5ECF1',
    chipBg: '#EEF2F5',
    chipText: '#4F5E68',
    dangerBg: '#FDE8E8',
    dangerText: '#C92A2A',
};

type Props = {
    navigation: any;
    route: { params?: { user?: KlienUser } };
};

const DashboardKlien = ({ navigation, route }: Props) => {
    const [user, setUser] = useState<KlienUser>(route.params?.user || {});
    const [checkingSession, setCheckingSession] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Semua Kategori');
    const [profileName, setProfileName] = useState('');
    const [organizationLabel, setOrganizationLabel] = useState('Klien');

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
            try {
                const profile = await profileApi.getProfile();
                if (mounted) {
                    setProfileName(String(profile.data?.name || session.user.email || 'Klien'));
                    setOrganizationLabel(String(profile.data?.address || 'Klien'));
                }
            } catch {
                if (mounted) setProfileName(String(session.user.email || 'Klien'));
            }

            setCheckingSession(false);
        };

        verifySession();
        return () => {
            mounted = false;
        };
    }, [navigation, route.params]);

    const displayName = profileName || user.name || user.nama || user.fullName || user.email || 'Klien';

    const activeProjects = klienService
        .getProjects()
        .filter((project) => project.status !== 'Selesai');

    const featuredTalents = klienService.getTalents().slice(0, 2);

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
            <StatusBar barStyle="dark-content" />

            {/* Top Bar */}
            <View style={styles.topBar}>
                <View style={styles.brandGroup}>
                    <Text style={styles.brandWordmark}>POLAR</Text>
                    <View style={styles.klienPill}>
                        <Text style={styles.klienPillText}>KLIEN</Text>
                    </View>
                </View>

                <View style={styles.topActions}>
                    <TouchableOpacity
                        style={styles.bellButton}
                        activeOpacity={0.8}
                        onPress={() => navigation.navigate('KlienNotifikasi')}>
                        <Image source={iconBell} style={styles.bellIcon} resizeMode="contain" />
                        <View style={styles.notifDot} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.avatarCircle}
                        activeOpacity={0.8}
                        onPress={() => navigation.navigate('KlienProfil')}>
                        <Image source={iconProfile} style={styles.avatarIcon} resizeMode="contain" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {/* Greeting */}
                <View style={styles.greetingSection}>
                    <Text style={styles.greetingTitle}>Halo, {displayName} 👋</Text>
                    <Text numberOfLines={1} style={styles.greetingSubtitle}>
                        {organizationLabel}
                    </Text>
                </View>

                {/* Search & Filter */}
                <View style={styles.searchRow}>
                    <View style={styles.searchBox}>
                        <Text style={styles.searchGlyph}>⌕</Text>
                        <TextInput
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            placeholder="Cari freelancer atau keahlian (UI/UX, IoT)"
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
                        <Text style={styles.filterGlyph}>≡</Text>
                    </TouchableOpacity>
                </View>

                {/* Category Chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryList}>
                    {CATEGORIES.map((category) => {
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
                            <Text style={styles.countBadgeText}>
                                {activeProjects.length || 2} Proyek
                            </Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => navigation.navigate('KlienPesanan')}>
                        <Text style={styles.linkAction}>Lihat Semua ›</Text>
                    </TouchableOpacity>
                </View>

                {activeProjects.length > 0 ? (
                    activeProjects.slice(0, 2).map((project, index) => {
                        const isWaitingEscrow =
                            project.status?.toLowerCase().includes('escrow') || index === 1;
                        const statusLabel =
                            (isWaitingEscrow ? 'Menunggu Escrow' : 'Milestone 2/3');

                        return (
                            <View key={project.id} style={styles.orderCard}>
                                <View style={styles.orderTopRow}>
                                    <Text style={styles.orderTitle}>{project.title}</Text>
                                    <View
                                        style={[
                                            styles.statusPill,
                                            isWaitingEscrow
                                                ? styles.statusPillDanger
                                                : styles.statusPillInfo,
                                        ]}>
                                        <View
                                            style={[
                                                styles.statusDot,
                                                isWaitingEscrow
                                                    ? styles.statusDotDanger
                                                    : styles.statusDotInfo,
                                            ]}
                                        />
                                        <Text
                                            style={[
                                                styles.statusPillText,
                                                isWaitingEscrow
                                                    ? styles.statusPillTextDanger
                                                    : styles.statusPillTextInfo,
                                            ]}>
                                            {statusLabel}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.orderMetaRow}>
                                    <Text style={styles.metaIcon}>
                                        {isWaitingEscrow ? '🎓' : '💼'}
                                    </Text>
                                    <Text style={styles.orderMetaText}>
                                        {(isWaitingEscrow
                                            ? 'Tim Lab RPL Polinela (3 Mahasiswa)'
                                            : 'Bagus Pratama • D4 TRPL Smt 7')}
                                    </Text>
                                </View>

                                {!isWaitingEscrow && (
                                    <View style={styles.orderBottomRow}>
                                        <View style={styles.deadlineGroup}>
                                            <Text style={styles.deadlineIcon}>⏱</Text>
                                            <Text style={styles.deadlineText}>
                                                Tenggat:{' '}
                                                <Text style={styles.deadlineBold}>
                                                    {project.deadline || '2 Hari Lagi'}
                                                </Text>
                                            </Text>
                                        </View>

                                        <TouchableOpacity
                                            style={styles.reviewButton}
                                            activeOpacity={0.85}
                                            onPress={() =>
                                                navigation.navigate('KlienReviewMilestone', {
                                                    projectId: project.id,
                                                })
                                            }>
                                            <Text style={styles.reviewButtonText}>
                                                💬 Review Milestone
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        );
                    })
                ) : (
                    <>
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
                                <Text style={styles.metaIcon}>💼</Text>
                                <Text style={styles.orderMetaText}>
                                    Bagus Pratama • D4 TRPL Smt 7
                                </Text>
                            </View>
                            <View style={styles.orderBottomRow}>
                                <View style={styles.deadlineGroup}>
                                    <Text style={styles.deadlineIcon}>⏱</Text>
                                    <Text style={styles.deadlineText}>
                                        Tenggat: <Text style={styles.deadlineBold}>2 Hari Lagi</Text>
                                    </Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.reviewButton}
                                    activeOpacity={0.85}
                                    onPress={() => navigation.navigate('KlienPesanan')}>
                                    <Text style={styles.reviewButtonText}>💬 Review Milestone</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.orderCard}>
                            <View style={styles.orderTopRow}>
                                <Text style={styles.orderTitle}>
                                    {'Sistem Landing Page\nKatalog UMKM'}
                                </Text>
                                <View style={[styles.statusPill, styles.statusPillDanger]}>
                                    <View style={[styles.statusDot, styles.statusDotDanger]} />
                                    <Text
                                        style={[
                                            styles.statusPillText,
                                            styles.statusPillTextDanger,
                                        ]}>
                                        Menunggu Escrow
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.orderMetaRow}>
                                <Text style={styles.metaIcon}>🎓</Text>
                                <Text style={styles.orderMetaText}>
                                    {'Tim Lab RPL Polinela (3\nMahasiswa)'}
                                </Text>
                            </View>
                        </View>
                    </>
                )}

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

                {featuredTalents.map((talent: any, idx: number) => {
                    const isFirst = idx === 0;
                    const skills: string[] = talent.skills ||
                        (isFirst
                            ? ['React', 'Tailwind CSS', 'Flutter', 'Figma']
                            : ['Figma Auto Layout', 'Design System', 'Prototyping']);

                    const portfolios: Array<{
                        title: string;
                        badgeRight?: string;
                        imageUri: string;
                    }> = isFirst
                            ? [
                                {
                                    title: 'Sistem Rekam Medis',
                                    imageUri:
                                        typeof talent.portfolios?.[0]?.image === 'string'
                                            ? talent.portfolios[0].image
                                            : DUMMY_PORTFOLIO_IMAGES.rekamMedis,
                                },
                                {
                                    title: 'E-Commerce Krakatau',
                                    imageUri:
                                        typeof talent.portfolios?.[1]?.image === 'string'
                                            ? talent.portfolios[1].image
                                            : DUMMY_PORTFOLIO_IMAGES.ecommerceKrakatau,
                                },
                            ]
                            : [
                                {
                                    title: 'Redesain Portal Polinela (14 Screens)',
                                    badgeRight: 'Lihat Behance',
                                    imageUri:
                                        typeof talent.portfolios?.[0]?.image === 'string'
                                            ? talent.portfolios[0].image
                                            : DUMMY_PORTFOLIO_IMAGES.portalPolinela,
                                },
                            ];

                    const avatarUri =
                        typeof talent.avatar === 'string'
                            ? talent.avatar
                            : isFirst
                                ? DUMMY_AVATARS.bagus
                                : DUMMY_AVATARS.siti;

                    return (
                        <View key={talent.id || idx} style={styles.talentCard}>
                            {/* Profile Top */}
                            <View style={styles.talentHeaderRow}>
                                <View style={styles.talentAvatarWrap}>
                                    <Image
                                        source={{ uri: avatarUri }}
                                        style={styles.talentAvatar}
                                        resizeMode="cover"
                                    />
                                    <View style={styles.verifiedBadge}>
                                        <Text style={styles.verifiedCheck}>✓</Text>
                                    </View>
                                </View>

                                <View style={styles.talentInfo}>
                                    <Text style={styles.talentName}>
                                        {talent.name || (isFirst ? 'Bagus Pratama' : 'Siti Rahmawati')}
                                    </Text>
                                    <Text style={styles.talentMajor}>
                                        {talent.major ||
                                            (isFirst
                                                ? 'D4 TRPL • Smt 7 Polinela'
                                                : 'D3 Manajemen Informatika • Smt 6')}
                                    </Text>

                                    <View style={styles.roleBadgesRow}>
                                        <View style={styles.primaryTag}>
                                            <Text style={styles.primaryTagText}>
                                                {talent.roleTag ||
                                                    (isFirst
                                                        ? 'Frontend & Mobile'
                                                        : 'UI/UX & Brand Design')}
                                            </Text>
                                        </View>
                                        <View style={styles.achievementTag}>
                                            <Text style={styles.achievementTagText}>
                                                {talent.achievement ||
                                                    (isFirst ? '🏆 Juara 2 KMIPN' : 'Top Rated')}
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                <View style={styles.ratingBox}>
                                    <Text style={styles.ratingStar}>★</Text>
                                    <Text style={styles.ratingScore}>
                                        {talent.rating || (isFirst ? '4.9' : '5.0')}
                                    </Text>
                                    <Text style={styles.ratingCount}>
                                        ({talent.reviewCount || (isFirst ? 18 : 12)})
                                    </Text>
                                </View>
                            </View>

                            {/* Skill Chips */}
                            <View style={styles.skillsRow}>
                                {skills.map((skill) => (
                                    <View key={skill} style={styles.skillChip}>
                                        <Text style={styles.skillChipText}>{skill}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* Portfolio Section */}
                            <Text style={styles.portfolioLabel}>
                                {isFirst ? 'Portofolio Terakhir:' : 'Portofolio Pilihan:'}
                            </Text>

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
                                            source={{ uri: item.imageUri }}
                                            style={styles.portfolioImage}
                                            imageStyle={styles.portfolioImageRadius}
                                            resizeMode="cover">
                                            <View style={styles.portfolioOverlay}>
                                                <Text
                                                    numberOfLines={1}
                                                    style={styles.portfolioCaption}>
                                                    {item.title}
                                                </Text>
                                                {item.badgeRight && (
                                                    <View style={styles.behanceChip}>
                                                        <Text style={styles.behanceChipText}>
                                                            {item.badgeRight}
                                                        </Text>
                                                    </View>
                                                )}
                                            </View>
                                        </ImageBackground>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            {/* Card CTA Buttons */}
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
    topBar: {
        height: Platform.OS === 'android' ? 82 : 60,
        paddingTop: Platform.OS === 'android' ? 22 : 0,
        backgroundColor: COLORS.background,
        paddingHorizontal: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brandGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    brandWordmark: {
        fontSize: 20,
        fontWeight: '900',
        color: COLORS.navyDeep,
        letterSpacing: 0.4,
    },
    klienPill: {
        marginLeft: 8,
        backgroundColor: COLORS.blueBadgeBg,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    klienPillText: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.blueBadgeText,
        letterSpacing: 0.5,
    },
    topActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    bellButton: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
        position: 'relative',
    },
    bellIcon: {
        width: 21,
        height: 21,
        tintColor: COLORS.textPrimary,
    },
    notifDot: {
        position: 'absolute',
        top: 6,
        right: 7,
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#E03131',
    },
    avatarCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarIcon: {
        width: 19,
        height: 19,
        tintColor: COLORS.white,
    },
    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 4,
        paddingBottom: 20,
    },
    greetingSection: {
        marginBottom: 14,
    },
    greetingTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: COLORS.textPrimary,
        letterSpacing: -0.3,
    },
    greetingSubtitle: {
        fontSize: 12.5,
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
    searchGlyph: {
        fontSize: 17,
        color: COLORS.textMuted,
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 13,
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
    filterGlyph: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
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
        backgroundColor: COLORS.navy,
        borderColor: COLORS.navy,
    },
    categoryChipText: {
        fontSize: 12.5,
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
        fontSize: 13,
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
    },
    orderTopRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 10,
    },
    orderTitle: {
        flex: 1,
        fontSize: 15,
        fontWeight: '800',
        color: COLORS.textPrimary,
        lineHeight: 20,
    },
    statusPill: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 14,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    statusPillInfo: {
        backgroundColor: COLORS.blueBadgeBg,
    },
    statusPillDanger: {
        backgroundColor: COLORS.dangerBg,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 5,
    },
    statusDotInfo: {
        backgroundColor: COLORS.blueBadgeText,
    },
    statusDotDanger: {
        backgroundColor: COLORS.dangerText,
    },
    statusPillText: {
        fontSize: 11,
        fontWeight: '700',
    },
    statusPillTextInfo: {
        color: COLORS.blueBadgeText,
    },
    statusPillTextDanger: {
        color: COLORS.dangerText,
    },
    orderMetaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    metaIcon: {
        fontSize: 13,
        marginRight: 7,
    },
    orderMetaText: {
        flex: 1,
        fontSize: 12.5,
        color: COLORS.textSecondary,
        lineHeight: 17,
    },
    orderBottomRow: {
        marginTop: 12,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F8',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    deadlineGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    deadlineIcon: {
        fontSize: 13,
        marginRight: 5,
        color: COLORS.dangerText,
    },
    deadlineText: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    deadlineBold: {
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    reviewButton: {
        backgroundColor: COLORS.softBtnBg,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    reviewButtonText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.softBtnText,
    },
    talentSectionHeader: {
        marginTop: 12,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    sectionSubheading: {
        fontSize: 12.5,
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
    },
    talentHeaderRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    talentAvatarWrap: {
        width: 54,
        height: 54,
        position: 'relative',
        marginRight: 11,
    },
    talentAvatar: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: COLORS.chipBg,
    },
    verifiedBadge: {
        position: 'absolute',
        right: -1,
        bottom: -1,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: COLORS.blue,
        borderWidth: 2,
        borderColor: COLORS.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    verifiedCheck: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '900',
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
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    primaryTagText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blueBadgeText,
    },
    achievementTag: {
        backgroundColor: COLORS.chipBg,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    achievementTagText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    ratingBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 6,
    },
    ratingStar: {
        color: '#1E70A5',
        fontSize: 13,
        marginRight: 2,
    },
    ratingScore: {
        fontSize: 13,
        fontWeight: '800',
        color: COLORS.navy,
    },
    ratingCount: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        marginLeft: 2,
    },
    skillsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 7,
        marginTop: 12,
    },
    skillChip: {
        backgroundColor: '#F3F6F8',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    skillChipText: {
        fontSize: 11.5,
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
        height: 98,
        borderRadius: 12,
        overflow: 'hidden',
    },
    portfolioTileFull: {
        flex: 1,
        height: 112,
    },
    portfolioImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end',
    },
    portfolioImageRadius: {
        borderRadius: 12,
    },
    portfolioOverlay: {
        backgroundColor: 'rgba(11, 27, 38, 0.45)',
        paddingHorizontal: 9,
        paddingVertical: 7,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 6,
    },
    portfolioCaption: {
        flex: 1,
        color: COLORS.white,
        fontSize: 11,
        fontWeight: '700',
    },
    behanceChip: {
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    behanceChipText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '700',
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
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.softBtnText,
    },
    hireButton: {
        flex: 1,
        height: 40,
        borderRadius: 10,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
    },
    hireButtonText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.white,
    },
    bottomSpacer: {
        height: 8,
    },
    bottomNavigation: {
        height: 68,
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingHorizontal: 6,
    },
    bottomItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomImage: {
        width: 21,
        height: 21,
        opacity: 0.55,
    },
    bottomImageActive: {
        width: 21,
        height: 21,
    },
    bottomText: {
        color: '#7A8791',
        fontSize: 10.5,
        marginTop: 3,
    },
    bottomActiveText: {
        color: COLORS.navy,
        fontSize: 10.5,
        fontWeight: '800',
        marginTop: 3,
    },
});
