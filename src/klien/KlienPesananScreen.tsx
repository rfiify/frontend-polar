import React, { useState } from 'react';
import {
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import KlienBottomNav from './components/KlienBottomNav';

const COLORS = {
    navy: '#0B2B3F',
    navyMid: '#123850',
    blue: '#1E6E9E',
    blueSoft: '#EEF6FC',
    blueBadgeBg: '#D4ECFA',
    blueBadgeText: '#1A628D',
    redBadgeBg: '#FDE4E4',
    redBadgeText: '#C92A2A',
    tabTrackBg: '#E4EFF7',
    bgPage: '#FFFFFF',
    white: '#FFFFFF',
    textPrimary: '#102330',
    textSecondary: '#5B6C78',
    textMuted: '#8696A2',
    border: '#E7EEF3',
    iconBoxBg: '#EDF5FA',
};

type OrderItem = {
    id: string;
    title: string;
    assignee: string;
    major: string;
    statusType: 'process' | 'payment' | 'revision';
    statusLabel: string;
    iconBoxGlyph: string;
    showVerified?: boolean;
    stageText?: string;
    stageRightText?: string;
    deadlineText?: string;
    escrowText?: string;
    revisionBadge?: string;
    noteText?: string;
    primaryCtaLabel?: string;
    primaryCtaRoute?: string;
    primaryCtaParams?: Record<string, any>;
    chatTarget?: { orderId: string; name: string };
};

const ACTIVE_ORDERS: OrderItem[] = [
    {
        id: 'PRJ-001',
        title: 'Desain UI/UX Mobile App Kopi Krakatau',
        assignee: 'Bagus Pratama',
        major: 'D4 TRPL Smt 7 Polinela',
        statusType: 'process',
        statusLabel: 'Proses Pengerjaan',
        iconBoxGlyph: '📱',
        showVerified: true,
        stageText: 'Tahapan: Milestone 2 dari 3',
        stageRightText: 'Sedang dikerjakan',
        deadlineText: '2 hari lagi',
        primaryCtaLabel: 'Review Milestone',
        primaryCtaRoute: 'KlienReviewMilestone',
        primaryCtaParams: { orderId: 'PRJ-001' },
        chatTarget: { orderId: 'PRJ-001', name: 'Bagus Pratama' },
    },
    {
        id: 'PRJ-002',
        title: 'Sistem Landing Page & Katalog UMKM',
        assignee: 'Tim Lab RPL Polinela (3 Mahasiswa)',
        major: 'D3 Manajemen Informatika',
        statusType: 'payment',
        statusLabel: 'Perlu Pembayaran',
        iconBoxGlyph: '🕸️',
        primaryCtaRoute: 'KlienProyek',
        primaryCtaParams: { orderId: 'PRJ-002', mode: 'escrow' },
    },
    {
        id: 'PRJ-003',
        title: 'Integrasi IoT Sensor Suhu Gudang',
        assignee: 'Ahmad Fauzan',
        major: 'D4 Rekayasa Komputer Smt 8',
        statusType: 'revision',
        statusLabel: 'Revisi Berjalan',
        iconBoxGlyph: '📡',
        escrowText: 'Escrow Tertahan: Rp 850.000',
        revisionBadge: 'Revisi #1',
        noteText:
            'Catatan perbaikan: Kalibrasi ulang baud rate modul ESP32 dan sinkronisasi MQTT gateway.',
        primaryCtaLabel: 'Cek Riwayat Revisi',
        primaryCtaRoute: 'KlienReviewMilestone',
        primaryCtaParams: { orderId: 'PRJ-003', tab: 'revisi' },
        chatTarget: { orderId: 'PRJ-003', name: 'Ahmad Fauzan' },
    },
];

const TRANSACTION_HISTORY = [
    {
        id: 'TRX-108',
        title: 'Desain Brand Identity & Kemasan Kopi',
        assignee: 'Siti Rahmawati • D3 Manajemen Informatika',
        date: '14 Nov 2026',
        amount: 'Rp 1.750.000',
        status: 'Selesai',
    },
    {
        id: 'TRX-104',
        title: 'Dashboard Monitoring Stok Gudang',
        assignee: 'Bagus Pratama • D4 TRPL Smt 7 Polinela',
        date: '28 Okt 2026',
        amount: 'Rp 3.200.000',
        status: 'Selesai',
    },
];

export default function KlienPesananScreen({ navigation }: any) {
    const [activeTab, setActiveTab] = useState<'aktif' | 'riwayat'>('aktif');

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />

            {/* Header POLAR KLIEN */}
            <View style={styles.topHeader}>
                <Text style={styles.brandWordmark}>POLAR</Text>
                <View style={styles.klienBadge}>
                    <Text style={styles.klienBadgeText}>KLIEN</Text>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {/* Segmented Tab Switcher */}
                <View style={styles.segmentedWrapper}>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setActiveTab('aktif')}
                        style={[
                            styles.segmentTab,
                            activeTab === 'aktif' && styles.segmentTabActive,
                        ]}>
                        <Text
                            style={[
                                styles.segmentIcon,
                                activeTab === 'aktif' && styles.segmentTextActive,
                            ]}>
                            ✓
                        </Text>
                        <Text
                            style={[
                                styles.segmentLabel,
                                activeTab === 'aktif' && styles.segmentTextActive,
                            ]}>
                            Pesanan Aktif
                        </Text>
                        <View
                            style={[
                                styles.segmentCountPill,
                                activeTab === 'aktif' && styles.segmentCountPillActive,
                            ]}>
                            <Text
                                style={[
                                    styles.segmentCountText,
                                    activeTab === 'aktif' && styles.segmentCountTextActive,
                                ]}>
                                {ACTIVE_ORDERS.length}
                            </Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setActiveTab('riwayat')}
                        style={[
                            styles.segmentTab,
                            activeTab === 'riwayat' && styles.segmentTabActive,
                        ]}>
                        <Text style={styles.segmentIcon}>📄</Text>
                        <Text
                            style={[
                                styles.segmentLabel,
                                activeTab === 'riwayat' && styles.segmentTextActive,
                            ]}>
                            Riwayat Transaksi
                        </Text>
                    </TouchableOpacity>
                </View>

                {activeTab === 'aktif' ? (
                    <>
                        {/* Section Header */}
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>Pesanan Sedang Dikelola</Text>
                            <Text style={styles.sectionMetaCount}>
                                {ACTIVE_ORDERS.length} Pekerjaan
                            </Text>
                        </View>

                        {/* Order Cards */}
                        {ACTIVE_ORDERS.map((order) => {
                            const isProcess = order.statusType === 'process';
                            const isPayment = order.statusType === 'payment';
                            const isRevision = order.statusType === 'revision';

                            return (
                                <TouchableOpacity
                                    key={order.id}
                                    activeOpacity={0.92}
                                    style={[
                                        styles.orderCard,
                                        isPayment && styles.orderCardPaymentTop,
                                    ]}
                                    onPress={() => {
                                        if (order.primaryCtaRoute) {
                                            navigation.navigate(
                                                order.primaryCtaRoute,
                                                order.primaryCtaParams,
                                            );
                                        }
                                    }}>
                                    {/* Top Row: Icon + Title + Status Pill */}
                                    <View style={styles.cardTopRow}>
                                        <View style={styles.orderIconBox}>
                                            <Text style={styles.orderIconGlyph}>
                                                {order.iconBoxGlyph}
                                            </Text>
                                        </View>

                                        <View style={styles.orderHeaderCenter}>
                                            <Text numberOfLines={1} style={styles.orderTitle}>
                                                {order.title}
                                            </Text>

                                            <View style={styles.assigneeRow}>
                                                <Text numberOfLines={1} style={styles.assigneeText}>
                                                    {order.assignee}
                                                </Text>
                                                {order.showVerified && (
                                                    <View style={styles.miniCheckCircle}>
                                                        <Text style={styles.miniCheckGlyph}>✓</Text>
                                                    </View>
                                                )}
                                            </View>

                                            <Text numberOfLines={2} style={styles.majorText}>
                                                {order.major}
                                            </Text>
                                        </View>

                                        <View
                                            style={[
                                                styles.statusBadge,
                                                isProcess && styles.badgeBlue,
                                                isPayment && styles.badgeRed,
                                                isRevision && styles.badgeSky,
                                            ]}>
                                            <Text
                                                style={[
                                                    styles.statusBadgeText,
                                                    isProcess && styles.badgeBlueText,
                                                    isPayment && styles.badgeRedText,
                                                    isRevision && styles.badgeSkyText,
                                                ]}>
                                                {isProcess
                                                    ? `• ${order.statusLabel}`
                                                    : isPayment
                                                        ? `🗓 ${order.statusLabel}`
                                                        : `↻ ${order.statusLabel}`}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* Milestone / Deadline Box */}
                                    {isProcess && (
                                        <View style={styles.infoPanel}>
                                            <View style={styles.infoPanelTop}>
                                                <Text style={styles.panelStageText}>
                                                    {order.stageText}
                                                </Text>
                                                <Text style={styles.panelStageRight}>
                                                    {order.stageRightText}
                                                </Text>
                                            </View>
                                            <View style={styles.deadlineRow}>
                                                <Text style={styles.deadlineClock}>⏱</Text>
                                                <Text style={styles.deadlineLabel}>
                                                    {order.deadlineText}
                                                </Text>
                                            </View>
                                        </View>
                                    )}

                                    {/* Revision & Escrow Box */}
                                    {isRevision && (
                                        <View style={styles.infoPanel}>
                                            <View style={styles.infoPanelTop}>
                                                <Text style={styles.escrowBoldText}>
                                                    {order.escrowText}
                                                </Text>
                                                <Text style={styles.revisionMutedText}>
                                                    {order.revisionBadge}
                                                </Text>
                                            </View>
                                            <View style={styles.noteRow}>
                                                <Text style={styles.noteInfoIcon}>ⓘ</Text>
                                                <Text style={styles.noteBodyText}>
                                                    {order.noteText}
                                                </Text>
                                            </View>
                                        </View>
                                    )}

                                    {/* Action Buttons Row */}
                                    {order.primaryCtaLabel && (
                                        <View style={styles.cardActionsRow}>
                                            <TouchableOpacity
                                                activeOpacity={0.85}
                                                style={[
                                                    styles.primaryCtaBtn,
                                                    isProcess
                                                        ? styles.ctaSolidNavy
                                                        : styles.ctaSoftBlue,
                                                ]}
                                                onPress={() =>
                                                    navigation.navigate(
                                                        order.primaryCtaRoute,
                                                        order.primaryCtaParams,
                                                    )
                                                }>
                                                <Text
                                                    style={[
                                                        styles.primaryCtaText,
                                                        isProcess
                                                            ? styles.ctaSolidNavyText
                                                            : styles.ctaSoftBlueText,
                                                    ]}>
                                                    {isProcess ? '≡ ' : '↺ '}
                                                    {order.primaryCtaLabel}
                                                </Text>
                                            </TouchableOpacity>

                                            <TouchableOpacity
                                                activeOpacity={0.85}
                                                style={styles.chatSquareBtn}
                                                onPress={() =>
                                                    navigation.navigate(
                                                        'KlienChat',
                                                        order.chatTarget,
                                                    )
                                                }>
                                                <Text style={styles.chatSquareIcon}>💬</Text>
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}

                        {/* Legal Protection Banner */}
                        <View style={styles.protectionCard}>
                            <View style={styles.protectionIconWrap}>
                                <Text style={styles.protectionIcon}>⚖️</Text>
                            </View>
                            <View style={styles.protectionContent}>
                                <Text style={styles.protectionTitle}>
                                    Jaminan Perlindungan Hukum Polinela
                                </Text>
                                <Text style={styles.protectionDesc}>
                                    Setiap pesanan diikat oleh SPK Digital Resmi. Dana klien
                                    ditahan di Bank Rekening Penampung Polinela dan hanya cair
                                    saat Anda menyetujui hasil deliverable.
                                </Text>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.protectionLinkRow}
                                    onPress={() => navigation.navigate('KlienProfil')}>
                                    <Text style={styles.protectionLinkText}>
                                        🛡 Baca Ketentuan Escrow & Dispute Resolution
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </>
                ) : (
                    <>
                        <View style={styles.sectionHeaderRow}>
                            <Text style={styles.sectionTitle}>Riwayat Transaksi Selesai</Text>
                            <Text style={styles.sectionMetaCount}>
                                {TRANSACTION_HISTORY.length} Transaksi
                            </Text>
                        </View>

                        {TRANSACTION_HISTORY.map((item) => (
                            <View key={item.id} style={styles.historyCard}>
                                <View style={styles.historyTop}>
                                    <Text style={styles.orderTitle}>{item.title}</Text>
                                    <View style={styles.historyDoneBadge}>
                                        <Text style={styles.historyDoneText}>{item.status}</Text>
                                    </View>
                                </View>
                                <Text style={styles.assigneeText}>{item.assignee}</Text>
                                <View style={styles.historyBottom}>
                                    <Text style={styles.historyDate}>{item.date}</Text>
                                    <Text style={styles.historyAmount}>{item.amount}</Text>
                                </View>
                            </View>
                        ))}
                    </>
                )}
            </ScrollView>

            <KlienBottomNav navigation={navigation} active="KlienPesanan" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.bgPage,
    },
    topHeader: {
        height: Platform.OS === 'android' ? 82 : 54,
        paddingTop: Platform.OS === 'android' ? 22 : 0,
        backgroundColor: COLORS.white,
        paddingHorizontal: 18,
        flexDirection: 'row',
        alignItems: 'center',
    },
    brandWordmark: {
        fontSize: 19,
        fontWeight: '900',
        color: COLORS.navy,
        letterSpacing: 0.3,
    },
    klienBadge: {
        marginLeft: 8,
        backgroundColor: COLORS.blueBadgeBg,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    klienBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.blueBadgeText,
        letterSpacing: 0.4,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 24,
    },
    segmentedWrapper: {
        flexDirection: 'row',
        backgroundColor: COLORS.tabTrackBg,
        borderRadius: 12,
        padding: 4,
    },
    segmentTab: {
        flex: 1,
        height: 38,
        borderRadius: 9,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    segmentTabActive: {
        backgroundColor: COLORS.white,
        shadowColor: '#0B2B3F',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 3,
        elevation: 1,
    },
    segmentIcon: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginRight: 5,
    },
    segmentLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    segmentTextActive: {
        color: COLORS.navy,
        fontWeight: '800',
    },
    segmentCountPill: {
        marginLeft: 5,
        backgroundColor: '#CFE4F2',
        borderRadius: 10,
        paddingHorizontal: 6,
        paddingVertical: 1,
    },
    segmentCountPillActive: {
        backgroundColor: COLORS.blueBadgeBg,
    },
    segmentCountText: {
        fontSize: 10.5,
        fontWeight: '800',
        color: COLORS.blue,
    },
    segmentCountTextActive: {
        color: COLORS.blueBadgeText,
    },
    sectionHeaderRow: {
        marginTop: 18,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    sectionTitle: {
        fontSize: 15.5,
        fontWeight: '800',
        color: COLORS.navy,
    },
    sectionMetaCount: {
        fontSize: 11.5,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    orderCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 13,
        marginBottom: 12,
    },
    orderCardPaymentTop: {
        borderTopWidth: 2,
        borderTopColor: COLORS.navy,
    },
    cardTopRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    orderIconBox: {
        width: 40,
        height: 40,
        borderRadius: 11,
        backgroundColor: COLORS.iconBoxBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    orderIconGlyph: {
        fontSize: 18,
    },
    orderHeaderCenter: {
        flex: 1,
        paddingRight: 6,
    },
    orderTitle: {
        fontSize: 13.5,
        fontWeight: '800',
        color: COLORS.navy,
        lineHeight: 18,
    },
    assigneeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    assigneeText: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
    },
    miniCheckCircle: {
        marginLeft: 4,
        width: 13,
        height: 13,
        borderRadius: 7,
        backgroundColor: COLORS.blueSoft,
        borderWidth: 1,
        borderColor: COLORS.blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    miniCheckGlyph: {
        fontSize: 8,
        fontWeight: '900',
        color: COLORS.blue,
    },
    majorText: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        lineHeight: 16,
        marginTop: 1,
    },
    statusBadge: {
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        alignSelf: 'flex-start',
    },
    badgeBlue: {
        backgroundColor: COLORS.blueBadgeBg,
    },
    badgeRed: {
        backgroundColor: COLORS.redBadgeBg,
    },
    badgeSky: {
        backgroundColor: '#E5F2FC',
    },
    statusBadgeText: {
        fontSize: 10,
        fontWeight: '700',
    },
    badgeBlueText: {
        color: COLORS.blueBadgeText,
    },
    badgeRedText: {
        color: COLORS.redBadgeText,
    },
    badgeSkyText: {
        color: COLORS.blue,
    },
    infoPanel: {
        marginTop: 12,
        backgroundColor: COLORS.blueSoft,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    infoPanelTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    panelStageText: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.navyMid,
    },
    panelStageRight: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.blue,
    },
    deadlineRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    deadlineClock: {
        fontSize: 12,
        color: COLORS.redBadgeText,
        marginRight: 4,
    },
    deadlineLabel: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.redBadgeText,
    },
    escrowBoldText: {
        fontSize: 11.5,
        fontWeight: '800',
        color: COLORS.navy,
    },
    revisionMutedText: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.textMuted,
    },
    noteRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: 6,
    },
    noteInfoIcon: {
        fontSize: 12,
        color: COLORS.blue,
        marginRight: 6,
        marginTop: 1,
    },
    noteBodyText: {
        flex: 1,
        fontSize: 11.5,
        color: COLORS.textSecondary,
        lineHeight: 16,
    },
    cardActionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 12,
    },
    primaryCtaBtn: {
        flex: 1,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
    },
    ctaSolidNavy: {
        backgroundColor: COLORS.navy,
    },
    ctaSoftBlue: {
        backgroundColor: COLORS.blueSoft,
    },
    primaryCtaText: {
        fontSize: 12.5,
        fontWeight: '800',
    },
    ctaSolidNavyText: {
        color: COLORS.white,
    },
    ctaSoftBlueText: {
        color: COLORS.blue,
    },
    chatSquareBtn: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: COLORS.blueSoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    chatSquareIcon: {
        fontSize: 16,
    },
    protectionCard: {
        marginTop: 14,
        backgroundColor: COLORS.blueSoft,
        borderRadius: 16,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    protectionIconWrap: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: COLORS.blueBadgeBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 11,
        marginTop: 2,
    },
    protectionIcon: {
        fontSize: 16,
    },
    protectionContent: {
        flex: 1,
    },
    protectionTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: COLORS.navy,
    },
    protectionDesc: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        lineHeight: 16.5,
        marginTop: 4,
    },
    protectionLinkRow: {
        marginTop: 8,
    },
    protectionLinkText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blue,
    },
    historyCard: {
        backgroundColor: COLORS.white,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 13,
        marginBottom: 10,
    },
    historyTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 8,
        marginBottom: 4,
    },
    historyDoneBadge: {
        backgroundColor: '#E6F6EC',
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    historyDoneText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#238252',
    },
    historyBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F8',
    },
    historyDate: {
        fontSize: 11,
        color: COLORS.textMuted,
    },
    historyAmount: {
        fontSize: 12.5,
        fontWeight: '800',
        color: COLORS.navy,
    },
});