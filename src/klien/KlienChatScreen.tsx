import React, { useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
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
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';
import { klienService } from './klienService';
// Lightweight text glyph icons keep this screen independent of optional icon packages.
const Feather = ({ name, size = 16, color = '#6E7D88', style }: any) => {
    const glyphs: Record<string, string> = {
        'arrow-left': '‹', 'more-vertical': '⋮', 'check-circle': '✓', tool: '▣',
        'external-link': '↗', download: '↓', check: '✓', 'file-text': '▤',
        'edit-3': '✎', paperclip: '⌇', send: '➤', lock: '▣', 'share-2': '◆',
        search: '⌕', sliders: '≡', 'message-square': '▯',
    };
    return <Text style={[{ fontSize: size, color, lineHeight: size + 2 }, style]}>{glyphs[name] || '•'}</Text>;
};

const MaterialCommunityIcons = ({ name, size = 16, color = '#6E7D88' }: any) => (
    <Text style={{ fontSize: size, color, lineHeight: size + 2 }}>{name === 'scale-balance' ? '⚖' : '•'}</Text>
);

const iconBell = require('../assets/iconBell.png');
const iconProfile = require('../assets/iconProfile.png');

const DUMMY_AVATARS = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
];

const COLORS = {
    navy: '#0C2C40',
    navyMid: '#123850',
    blue: '#1E6E9E',
    blueBadgeBg: '#D4ECFA',
    blueBadgeText: '#1A628D',
    softBlueBg: '#EEF6FC',
    softChipBg: '#E4EFF7',
    bgPage: '#FFFFFF',
    white: '#FFFFFF',
    textPrimary: '#102330',
    textSecondary: '#5B6C78',
    textMuted: '#8696A2',
    border: '#E7EEF3',
    onlineGreen: '#22A06B',
    notifRed: '#D9383A',
};

export default function KlienChatScreen({ navigation, route }: any) {
    const [filter, setFilter] = useState<'Semua' | 'Belum Dibaca'>('Semua');
    const [query, setQuery] = useState('');
    const [roomId, setRoomId] = useState<string | null>(() =>
        route?.params?.talentId ? 'CH-1' : null,
    );
    const [draft, setDraft] = useState('');
    const [sent, setSent] = useState<string[]>([]);

    const chats = klienService.getChats();
    const visibleChats = chats.filter((chat: any) => {
        const matchesQuery = `${chat.name} ${chat.message}`
            .toLowerCase()
            .includes(query.toLowerCase());
        const matchesFilter = filter === 'Semua' || chat.unread > 0;
        return matchesQuery && matchesFilter;
    });

    const sendMessage = () => {
        if (!draft.trim()) return;
        setSent((items) => [...items, draft.trim()]);
        setDraft('');
    };

    if (roomId) {
        return (
            <SafeAreaView style={r.safeArea}>
                <StatusBar barStyle="dark-content" />

                {/* Ruang Chat Header */}
                <View style={r.header}>
                    <TouchableOpacity
                        style={r.backButton}
                        activeOpacity={0.8}
                        onPress={() => setRoomId(null)}>
                        <Feather name="arrow-left" size={21} color={COLORS.textPrimary} />
                    </TouchableOpacity>

                    <View style={r.avatarWrap}>
                        <Image
                            source={{ uri: DUMMY_AVATARS[0] }}
                            style={r.avatar}
                            resizeMode="cover"
                        />
                        <View style={r.onlineBadge} />
                    </View>

                    <View style={r.identity}>
                        <Text style={r.name}>Bagus Pratama</Text>
                        <View style={r.statusRow}>
                            <View style={r.statusDot} />
                            <Text style={r.statusText}>Online</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={r.menuButton} activeOpacity={0.8}>
                        <Feather name="more-vertical" size={19} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                </View>

                <KeyboardAvoidingView
                    style={r.body}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={r.scrollContent}>
                        {/* Active Project Banner Card */}
                        <View style={r.projectBanner}>
                            <View style={r.projectBannerTop}>
                                <View style={r.projectLeft}>
                                    <View style={r.activeTagRow}>
                                        <View style={r.activeDot} />
                                        <Text style={r.activeTagText}>PROYEK AKTIF</Text>
                                    </View>
                                    <Text style={r.projectTitle}>
                                        {'Desain UI/UX Mobile App Kopi\nKrakatau'}
                                    </Text>
                                </View>

                                <TouchableOpacity
                                    style={r.reviewBtn}
                                    activeOpacity={0.85}
                                    onPress={() => navigation.navigate('KlienReviewMilestone')}>
                                    <Text style={r.reviewBtnText}>Review  ›</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={r.milestoneRow}>
                                <Feather name="check-circle" size={13} color={COLORS.blue} />
                                <Text style={r.milestoneText}>Milestone 2/3 (65%)</Text>
                            </View>

                            <View style={r.progressTrack}>
                                <View style={r.progressFill} />
                            </View>
                        </View>

                        {/* Date Pill */}
                        <View style={r.dateChip}>
                            <Text style={r.dateChipText}>Hari Ini</Text>
                        </View>

                        {/* Incoming Message 1 */}
                        <View style={r.incomingGroup}>
                            <Text style={r.senderCaption}>
                                Bagus Pratama  • D3 Rekayasa Perangkat Lunak
                            </Text>
                            <View style={r.incomingBubble}>
                                <Text style={r.incomingBody}>
                                    Halo Pak Hendrawan, preview figma milestone 2 sudah saya unggah
                                    untuk direview. Silakan dicek terlebih dahulu ya Pak!
                                </Text>
                                <Text style={r.incomingTime}>10:24 WIB</Text>
                            </View>
                        </View>

                        {/* File Attachment Card */}
                        <View style={r.fileCard}>
                            <View style={r.fileTopRow}>
                                <View style={r.fileIconBox}>
                                    <Feather name="tool" size={16} color={COLORS.blue} />
                                </View>
                                <View style={r.fileTextCol}>
                                    <Text style={r.fileName}>Preview_Figma_KopiKrakatau_v2</Text>
                                    <Text style={r.fileExt}>.fig</Text>
                                    <Text style={r.fileMeta}>Figma Cloud Link • 18.4 MB</Text>
                                </View>
                            </View>

                            <View style={r.fileBtnRow}>
                                <TouchableOpacity style={r.fileBtn} activeOpacity={0.85}>
                                    <Feather
                                        name="external-link"
                                        size={13}
                                        color={COLORS.blue}
                                        style={r.btnIcon}
                                    />
                                    <Text style={r.fileBtnText}>Buka</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={r.fileBtn} activeOpacity={0.85}>
                                    <Feather
                                        name="download"
                                        size={13}
                                        color={COLORS.blue}
                                        style={r.btnIcon}
                                    />
                                    <Text style={r.fileBtnText}>Unduh Aset</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Outgoing Message */}
                        <View style={r.outgoingBubble}>
                            <Text style={r.outgoingBody}>
                                Halo Bagus, terima kasih banyak. Saya sedang memeriksa alur checkout
                                dan halaman katalog kopinya bersama tim.
                            </Text>
                            <View style={r.outgoingMeta}>
                                <Text style={r.outgoingTime}>10:28 WIB</Text>
                                <Feather
                                    name="check"
                                    size={12}
                                    color="#9EC5DD"
                                    style={r.checkIcon}
                                />
                            </View>
                        </View>

                        {/* Incoming Message 2 */}
                        <View style={r.incomingGroup}>
                            <View style={r.incomingBubble}>
                                <Text style={r.incomingBody}>
                                    Baik Pak, jika ada catatan revisi pada bagian checkout atau palet
                                    warna earthy brown, saya siap langsung sesuaikan hari ini.
                                </Text>
                                <Text style={r.incomingTime}>10:30 WIB</Text>
                            </View>
                        </View>

                        {/* Escrow System Card */}
                        <View style={r.escrowCard}>
                            <View style={r.escrowTopRow}>
                                <View style={r.escrowBadgeCircle}>
                                    <MaterialCommunityIcons
                                        name="scale-balance"
                                        size={16}
                                        color={COLORS.blue}
                                    />
                                </View>
                                <View style={r.escrowTitleGroup}>
                                    <Text style={r.escrowTitle}>Sistem POLAR Escrow</Text>
                                    <View style={r.autoPill}>
                                        <Text style={r.autoPillText}>Otomatis</Text>
                                    </View>
                                </View>
                            </View>

                            <Text style={r.escrowDesc}>
                                Tahapan Milestone 2 menanti persetujuan klien. Dana escrow Anda aman
                                di rekening penampung resmi Politeknik Negeri Lampung.
                            </Text>

                            <View style={r.escrowBtnRow}>
                                <TouchableOpacity
                                    style={r.verifyEscrowBtn}
                                    activeOpacity={0.85}
                                    onPress={() => navigation.navigate('KlienReviewMilestone')}>
                                    <Text style={r.verifyEscrowText}>Verifikasi Deliverable</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={r.guideEscrowBtn} activeOpacity={0.85}>
                                    <Text style={r.guideEscrowText}>Panduan Escrow</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Newly Sent Messages */}
                        {sent.map((text, idx) => (
                            <View key={idx} style={r.outgoingBubble}>
                                <Text style={r.outgoingBody}>{text}</Text>
                                <View style={r.outgoingMeta}>
                                    <Text style={r.outgoingTime}>Baru saja</Text>
                                    <Feather
                                        name="check"
                                        size={12}
                                        color="#9EC5DD"
                                        style={r.checkIcon}
                                    />
                                </View>
                            </View>
                        ))}
                    </ScrollView>

                    {/* Quick Action Chips Above Composer */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={r.quickActionsBar}
                        contentContainerStyle={r.quickActionsContent}>
                        <TouchableOpacity
                            style={r.quickChip}
                            activeOpacity={0.85}
                            onPress={() => navigation.navigate('KlienReviewMilestone')}>
                            <Feather name="file-text" size={12} color={COLORS.blue} />
                            <Text style={r.quickChipText}>Review Milestone</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={r.quickChip} activeOpacity={0.85}>
                            <Feather name="edit-3" size={12} color={COLORS.blue} />
                            <Text style={r.quickChipText}>Ajukan Revisi</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={r.quickChip} activeOpacity={0.85}>
                            <Feather name="check-circle" size={12} color={COLORS.blue} />
                            <Text style={r.quickChipText}>Setujui Deliv</Text>
                        </TouchableOpacity>
                    </ScrollView>

                    {/* Composer Input */}
                    <View style={r.composerContainer}>
                        <TouchableOpacity style={r.clipBtn} activeOpacity={0.8}>
                            <Feather name="paperclip" size={18} color={COLORS.textSecondary} />
                        </TouchableOpacity>

                        <TextInput
                            value={draft}
                            onChangeText={setDraft}
                            placeholder="Tulis pesan ke Bagus Pratama"
                            placeholderTextColor={COLORS.textMuted}
                            style={r.input}
                            onSubmitEditing={sendMessage}
                        />

                        <TouchableOpacity
                            style={r.sendBtn}
                            activeOpacity={0.85}
                            onPress={sendMessage}>
                            <Feather name="send" size={16} color={COLORS.white} />
                        </TouchableOpacity>
                    </View>

                    {/* Ethics Footer */}
                    <View style={r.ethicsFooter}>
                        <Feather name="lock" size={11} color={COLORS.textMuted} />
                        <Text style={r.ethicsText}>
                            Dilindungi standar etika komunikasi POLAR Polinela
                        </Text>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={c.safeArea}>
            <StatusBar barStyle="dark-content" />

            <KlienHeader title="Chat" navigation={navigation} />

            {/* Search Bar */}
            <View style={c.searchRow}>
                <View style={c.searchInputWrap}>
                    <Feather name="search" size={17} color={COLORS.textMuted} />
                    <TextInput
                        value={query}
                        onChangeText={setQuery}
                        placeholder="Cari percakapan, freelancer, atau topi"
                        placeholderTextColor={COLORS.textMuted}
                        style={c.searchInput}
                    />
                </View>

                <TouchableOpacity style={c.filterSquareBtn} activeOpacity={0.8}>
                    <Feather name="sliders" size={17} color={COLORS.textPrimary} />
                </TouchableOpacity>
            </View>

            {/* Filter Pills */}
            <View style={c.filterPillsRow}>
                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => setFilter('Semua')}
                    style={[c.pillBtn, filter === 'Semua' && c.pillBtnActive]}>
                    <Text style={[c.pillBtnText, filter === 'Semua' && c.pillBtnTextActive]}>
                        Semua
                    </Text>
                    <View style={[c.pillCount, filter === 'Semua' && c.pillCountActive]}>
                        <Text
                            style={[
                                c.pillCountText,
                                filter === 'Semua' && c.pillCountTextActive,
                            ]}>
                            3
                        </Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => setFilter('Belum Dibaca')}
                    style={[c.pillBtn, filter === 'Belum Dibaca' && c.pillBtnActive]}>
                    <Text
                        style={[
                            c.pillBtnText,
                            filter === 'Belum Dibaca' && c.pillBtnTextActive,
                        ]}>
                        Belum Dibaca
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Section Header */}
            <View style={c.sectionHeader}>
                <View style={c.sectionTitleGroup}>
                    <Text style={c.sectionTitle}>Percakapan Proyek</Text>
                    <View style={c.activeBadge}>
                        <Text style={c.activeBadgeText}>3 Aktif</Text>
                    </View>
                </View>

                <TouchableOpacity activeOpacity={0.8}>
                    <Text style={c.archiveLink}>Arsip ›</Text>
                </TouchableOpacity>
            </View>

            {/* Chat Threads */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={c.listContent}>
                {visibleChats.map((chat: any, idx: number) => {
                    const isBagus = idx === 0;
                    const displayName = isBagus
                        ? 'Bagus Pratama'
                        : chat.name || 'Siti Rahmawati';
                    const displayRole = isBagus
                        ? 'D4 TRPL Smt 7 • Talenta Terverifikasi'
                        : 'D3 Manajemen Informatika Smt 6';
                    const displayMessage = isBagus
                        ? 'Halo Pak, preview figma milestone 2 sudah...'
                        : 'Revisi skema warna earthy brown sudah...';
                    const displayTime = isBagus ? '10:24 WIB' : chat.time || 'Kemarin';

                    return (
                        <TouchableOpacity
                            key={chat.id || idx}
                            activeOpacity={0.88}
                            onPress={() => setRoomId(chat.id || 'CH-1')}
                            style={[c.threadCard, isBagus && c.threadCardSelected]}>
                            <View style={c.threadAvatarWrap}>
                                <Image
                                    source={{ uri: DUMMY_AVATARS[idx % DUMMY_AVATARS.length] }}
                                    style={c.threadAvatar}
                                    resizeMode="cover"
                                />
                                {isBagus && <View style={c.threadOnlineDot} />}
                            </View>

                            <View style={c.threadBody}>
                                <View style={c.threadTopLine}>
                                    <View style={c.nameVerifiedWrap}>
                                        <Text numberOfLines={1} style={c.threadName}>
                                            {displayName}
                                        </Text>
                                        {isBagus && (
                                            <View style={c.verifiedTick}>
                                                <Feather name="check" size={9} color={COLORS.white} />
                                            </View>
                                        )}
                                    </View>

                                    <Text
                                        style={[
                                            c.threadTime,
                                            isBagus && c.threadTimeActive,
                                        ]}>
                                        {displayTime}
                                    </Text>
                                </View>

                                <Text numberOfLines={1} style={c.threadRole}>
                                    {displayRole}
                                </Text>

                                <View style={c.messagePreviewRow}>
                                    {!isBagus && (
                                        <Feather
                                            name="check"
                                            size={12}
                                            color={COLORS.blue}
                                            style={c.readTick}
                                        />
                                    )}
                                    <Text numberOfLines={1} style={c.threadPreview}>
                                        {displayMessage}
                                    </Text>
                                </View>

                                <View style={c.threadBottomRow}>
                                    {isBagus ? (
                                        <>
                                            <View style={c.chipsLeft}>
                                                <View style={c.projectChip}>
                                                    <Text style={c.projectChipText}>
                                                        UI/UX Kopi Kra
                                                    </Text>
                                                </View>
                                                <View style={c.milestoneChip}>
                                                    <Text style={c.milestoneChipText}>
                                                        Milestone 2/3
                                                    </Text>
                                                </View>
                                                <View style={c.escrowChip}>
                                                    <Feather
                                                        name="lock"
                                                        size={9}
                                                        color={COLORS.blue}
                                                    />
                                                    <Text style={c.escrowChipText}>
                                                        Escrow Aman
                                                    </Text>
                                                </View>
                                            </View>

                                            <View style={c.unreadCounter}>
                                                <Text style={c.unreadCounterText}>
                                                    {chat.unread || 2}
                                                </Text>
                                            </View>
                                        </>
                                    ) : (
                                        <View style={c.bottomMetaRow}>
                                            <View style={c.greyTaskChip}>
                                                <Text style={c.greyTaskChipText}>
                                                    Redesain Banner & Aset Grafis
                                                </Text>
                                            </View>
                                            <Text style={c.readLabel}>Dibaca</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {/* Floating New Chat Button */}
            <TouchableOpacity
                style={c.fabButton}
                activeOpacity={0.88}
                onPress={() => setRoomId(chats[0]?.id || 'CH-1')}>
                <Feather name="message-square" size={16} color={COLORS.white} />
                <Text style={c.fabText}>Pesan Baru</Text>
            </TouchableOpacity>

            <KlienBottomNav navigation={navigation} active="KlienChat" />
        </SafeAreaView>
    );
}

const c = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.bgPage,
    },
    topHeader: {
        height: Platform.OS === 'android' ? 82 : 58,
        paddingTop: Platform.OS === 'android' ? 22 : 0,
        paddingHorizontal: 18,
        backgroundColor: COLORS.white,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brandLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    brandMark: {
        width: 28,
        height: 28,
        borderRadius: 7,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    brandText: {
        fontSize: 19,
        fontWeight: '900',
        color: COLORS.navy,
        letterSpacing: 0.3,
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
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    bellBtn: {
        width: 34,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
        position: 'relative',
    },
    bellIcon: {
        width: 20,
        height: 20,
        tintColor: COLORS.textPrimary,
    },
    bellDot: {
        position: 'absolute',
        top: 5,
        right: 6,
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: COLORS.notifRed,
    },
    profileCircle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileIcon: {
        width: 18,
        height: 18,
        tintColor: COLORS.white,
    },
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginTop: 8,
        gap: 10,
    },
    searchInputWrap: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.softBlueBg,
        paddingHorizontal: 13,
        flexDirection: 'row',
        alignItems: 'center',
    },
    searchInput: {
        flex: 1,
        fontSize: 13,
        color: COLORS.textPrimary,
        marginLeft: 8,
        paddingVertical: 0,
    },
    filterSquareBtn: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.softBlueBg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterPillsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginTop: 12,
        gap: 8,
    },
    pillBtn: {
        height: 34,
        borderRadius: 17,
        backgroundColor: COLORS.softBlueBg,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pillBtnActive: {
        backgroundColor: COLORS.navy,
    },
    pillBtnText: {
        fontSize: 12.5,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    pillBtnTextActive: {
        color: COLORS.white,
    },
    pillCount: {
        marginLeft: 6,
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: COLORS.white,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    pillCountActive: {
        backgroundColor: COLORS.white,
    },
    pillCountText: {
        fontSize: 10.5,
        fontWeight: '800',
        color: COLORS.navy,
    },
    pillCountTextActive: {
        color: COLORS.navy,
    },
    sectionHeader: {
        marginTop: 16,
        marginBottom: 10,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    sectionTitleGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    activeBadge: {
        marginLeft: 8,
        backgroundColor: COLORS.blueBadgeBg,
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    activeBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blueBadgeText,
    },
    archiveLink: {
        fontSize: 12.5,
        fontWeight: '700',
        color: COLORS.blue,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 84,
    },
    threadCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 12,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    threadCardSelected: {
        borderColor: '#C5DFEE',
        backgroundColor: '#FCFDFE',
    },
    threadAvatarWrap: {
        width: 50,
        height: 50,
        position: 'relative',
        marginRight: 11,
    },
    threadAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.softBlueBg,
    },
    threadOnlineDot: {
        position: 'absolute',
        right: 1,
        bottom: 1,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.onlineGreen,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    threadBody: {
        flex: 1,
    },
    threadTopLine: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    nameVerifiedWrap: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        paddingRight: 6,
    },
    threadName: {
        fontSize: 14,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    verifiedTick: {
        marginLeft: 4,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: COLORS.blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    threadTime: {
        fontSize: 11,
        color: COLORS.textMuted,
        fontWeight: '600',
    },
    threadTimeActive: {
        color: COLORS.blue,
        fontWeight: '700',
    },
    threadRole: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        marginTop: 1,
    },
    messagePreviewRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    readTick: {
        marginRight: 4,
    },
    threadPreview: {
        flex: 1,
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    threadBottomRow: {
        marginTop: 9,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    chipsLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 5,
        flex: 1,
    },
    projectChip: {
        backgroundColor: COLORS.softBlueBg,
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    projectChipText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.blue,
    },
    milestoneChip: {
        backgroundColor: '#EEF2F5',
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    milestoneChipText: {
        fontSize: 10,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    escrowChip: {
        backgroundColor: COLORS.softBlueBg,
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 3,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
    },
    escrowChipText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.blue,
    },
    unreadCounter: {
        minWidth: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 5,
        marginLeft: 6,
    },
    unreadCounterText: {
        fontSize: 10.5,
        fontWeight: '800',
        color: COLORS.white,
    },
    bottomMetaRow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    greyTaskChip: {
        backgroundColor: '#EEF2F5',
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    greyTaskChipText: {
        fontSize: 10.5,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    readLabel: {
        fontSize: 11,
        color: COLORS.textMuted,
    },
    fabButton: {
        position: 'absolute',
        right: 18,
        bottom: 82,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.navy,
        paddingHorizontal: 18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        shadowColor: COLORS.navy,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.22,
        shadowRadius: 8,
        elevation: 4,
    },
    fabText: {
        color: COLORS.white,
        fontSize: 13,
        fontWeight: '800',
    },
});

const r = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.bgPage,
    },
    header: {
        height: Platform.OS === 'android' ? 82 : 60,
        paddingTop: Platform.OS === 'android' ? 22 : 0,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        width: 34,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 4,
    },
    avatarWrap: {
        width: 40,
        height: 40,
        position: 'relative',
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.softBlueBg,
    },
    onlineBadge: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 11,
        height: 11,
        borderRadius: 6,
        backgroundColor: COLORS.onlineGreen,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    identity: {
        flex: 1,
        marginLeft: 10,
    },
    name: {
        fontSize: 14.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 1,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.onlineGreen,
        marginRight: 4,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.onlineGreen,
    },
    menuButton: {
        width: 34,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
    },
    body: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 14,
        paddingTop: 10,
        paddingBottom: 16,
    },
    projectBanner: {
        backgroundColor: COLORS.softBlueBg,
        borderRadius: 14,
        padding: 12,
        borderWidth: 1,
        borderColor: '#DCECF7',
    },
    projectBannerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 8,
    },
    projectLeft: {
        flex: 1,
    },
    activeTagRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    activeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.blue,
        marginRight: 5,
    },
    activeTagText: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.blue,
        letterSpacing: 0.4,
    },
    projectTitle: {
        fontSize: 13.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
        lineHeight: 18,
        marginTop: 3,
    },
    reviewBtn: {
        backgroundColor: COLORS.navy,
        borderRadius: 8,
        paddingHorizontal: 11,
        paddingVertical: 6,
    },
    reviewBtnText: {
        color: COLORS.white,
        fontSize: 11.5,
        fontWeight: '800',
    },
    milestoneRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 5,
    },
    milestoneText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    progressTrack: {
        height: 5,
        backgroundColor: '#D4E6F2',
        borderRadius: 3,
        marginTop: 6,
        overflow: 'hidden',
    },
    progressFill: {
        width: '65%',
        height: '100%',
        backgroundColor: COLORS.blue,
        borderRadius: 3,
    },
    dateChip: {
        alignSelf: 'center',
        backgroundColor: COLORS.softBlueBg,
        borderRadius: 10,
        paddingHorizontal: 11,
        paddingVertical: 4,
        marginVertical: 10,
    },
    dateChipText: {
        fontSize: 10.5,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    incomingGroup: {
        maxWidth: '84%',
        alignSelf: 'flex-start',
        marginBottom: 10,
    },
    senderCaption: {
        fontSize: 10.5,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    incomingBubble: {
        backgroundColor: COLORS.white,
        borderRadius: 14,
        borderTopLeftRadius: 4,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 11,
    },
    incomingBody: {
        fontSize: 12.5,
        color: COLORS.textPrimary,
        lineHeight: 18,
    },
    incomingTime: {
        fontSize: 10,
        color: COLORS.textMuted,
        alignSelf: 'flex-end',
        marginTop: 5,
    },
    fileCard: {
        width: '78%',
        backgroundColor: COLORS.white,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 10,
        marginBottom: 10,
    },
    fileTopRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    fileIconBox: {
        width: 36,
        height: 36,
        borderRadius: 9,
        backgroundColor: COLORS.softBlueBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 9,
    },
    fileTextCol: {
        flex: 1,
    },
    fileName: {
        fontSize: 12,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    fileExt: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    fileMeta: {
        fontSize: 10.5,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    fileBtnRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 10,
    },
    fileBtn: {
        flex: 1,
        height: 32,
        borderRadius: 8,
        backgroundColor: COLORS.softBlueBg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnIcon: {
        marginRight: 4,
    },
    fileBtnText: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.blue,
    },
    outgoingBubble: {
        maxWidth: '82%',
        alignSelf: 'flex-end',
        backgroundColor: COLORS.navy,
        borderRadius: 14,
        borderTopRightRadius: 4,
        padding: 11,
        marginBottom: 10,
    },
    outgoingBody: {
        fontSize: 12.5,
        color: COLORS.white,
        lineHeight: 18,
    },
    outgoingMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginTop: 5,
    },
    outgoingTime: {
        fontSize: 10,
        color: '#B8D0DF',
    },
    checkIcon: {
        marginLeft: 4,
    },
    escrowCard: {
        backgroundColor: COLORS.softBlueBg,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#DCECF7',
        padding: 12,
        marginTop: 2,
        marginBottom: 8,
    },
    escrowTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    escrowBadgeCircle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: COLORS.blueBadgeBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 9,
    },
    escrowTitleGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 6,
    },
    escrowTitle: {
        fontSize: 12.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    autoPill: {
        backgroundColor: COLORS.blueBadgeBg,
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    autoPillText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.blueBadgeText,
    },
    escrowDesc: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        lineHeight: 16.5,
        marginTop: 7,
    },
    escrowBtnRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 10,
    },
    verifyEscrowBtn: {
        flex: 1.15,
        height: 34,
        borderRadius: 8,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
    },
    verifyEscrowText: {
        color: COLORS.white,
        fontSize: 11.5,
        fontWeight: '800',
    },
    guideEscrowBtn: {
        flex: 0.85,
        height: 34,
        borderRadius: 8,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: '#D5E5F0',
        alignItems: 'center',
        justifyContent: 'center',
    },
    guideEscrowText: {
        color: COLORS.textPrimary,
        fontSize: 11.5,
        fontWeight: '700',
    },
    quickActionsBar: {
        maxHeight: 40,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    quickActionsContent: {
        paddingHorizontal: 14,
        alignItems: 'center',
        gap: 8,
    },
    quickChip: {
        height: 28,
        borderRadius: 8,
        backgroundColor: COLORS.softBlueBg,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    quickChipText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blue,
    },
    composerContainer: {
        backgroundColor: COLORS.white,
        paddingHorizontal: 12,
        paddingVertical: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    clipBtn: {
        width: 34,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F3F7FA',
        paddingHorizontal: 14,
        fontSize: 12.5,
        color: COLORS.textPrimary,
    },
    sendBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
    },
    ethicsFooter: {
        backgroundColor: COLORS.white,
        paddingBottom: 6,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
    },
    ethicsText: {
        fontSize: 10.5,
        color: COLORS.textMuted,
    },
});