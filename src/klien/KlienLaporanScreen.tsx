import { pick, types } from '@react-native-documents/picker';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { reportsApi } from '../services/reports.api';
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';
// Lightweight glyph icons avoid unavailable optional vector-icon packages.
const Feather = ({ name, size = 16, color = '#6E7D88', style }: any) => {
    const glyphs: Record<string, string> = {
        'arrow-left': '‹', briefcase: '▣', 'headphones': '◆', bell: '◉', user: '●',
        'share-2': '◆', 'check-circle': '✓', shield: '◆', clock: '◷', 'file-text': '▤',
        paperclip: '⌇', 'refresh-cw': '↻', x: '×', search: '⌕', sliders: '≡',
    };
    return <Text style={[{ fontSize: size, color, lineHeight: size + 2 }, style]}>{glyphs[name] || '•'}</Text>;
};
const MaterialCommunityIcons = ({ name, size = 16, color = '#6E7D88' }: any) => (
    <Text style={{ fontSize: size, color, lineHeight: size + 2 }}>{name ? '•' : '•'}</Text>
);

const COLORS = {
    navy: '#0B2B3F',
    navyMid: '#123850',
    blue: '#1E6E9E',
    blueSoft: '#EEF6FC',
    blueBadgeBg: '#D4ECFA',
    blueBadgeText: '#1A628D',
    redSoftBg: '#FDE8E8',
    redText: '#C92A2A',
    greenSoftBg: '#E6F6EC',
    greenText: '#238252',
    bgPage: '#F8FAFD',
    white: '#FFFFFF',
    textPrimary: '#102330',
    textSecondary: '#5B6C78',
    textMuted: '#8696A2',
    border: '#E5ECF1',
    notifRed: '#D9383A',
};

type ScreenMode = 'list' | 'create' | 'status';

type IssueCategory = {
    id: string;
    title: string;
    desc: string;
};

const ISSUE_CATEGORIES: IssueCategory[] = [
    {
        id: 'deadline',
        title: 'Keterlambatan Pengerjaan & Deadlock',
        desc: 'Mahasiswa tidak menyerahkan deliverable melewati deadline SPK tanpa kejelasan.',
    },
    {
        id: 'quality',
        title: 'Kualitas Tidak Sesuai Brief / SPK',
        desc: 'Revisi berulang tanpa perbaikan nyata atau melanggar kesepakatan spesifikasi teknis.',
    },
    {
        id: 'communication',
        title: 'Kendala Komunikasi / Tidak Responsif',
        desc: 'Freelancer tidak merespons saluran komunikasi resmi > 3 hari kerja berturut-turut.',
    },
    {
        id: 'refund',
        title: 'Permintaan Pembatalan & Pengembalian Dana',
        desc: 'Penghentian kontrak sepihak atau kegagalan penyelesaian total seluruh tonggak capaian.',
    },
    {
        id: 'other',
        title: 'Lainnya',
        desc: 'Masalah etika, orisinalitas/plagiarisme karya, atau kendala non-teknis lainnya.',
    },
];

const HISTORY_ITEMS = [
    {
        id: '#LAP-2026-955',
        date: '26 Sep 2026',
        title: 'Koreksi Format Penulisan Laporan',
        freelancer: 'Anisa Tri (D3 Akuntansi)',
        badge: 'Selesai Mufakat',
        badgeType: 'info' as const,
        desc: 'Kesepakatan tercapai setelah revisi sheet neraca saldo disesuaikan standar PSAK kampus.',
        footerLeft: 'Pencairan Escrow 100% Freelancer',
        footerIcon: 'check-circle' as const,
    },
    {
        id: '#LAP-2026-812',
        date: '18 Agu 2026',
        title: 'Keterlambatan Penyerahan Source',
        freelancer: 'Fikri Ramadhan (D4 TRPL)',
        badge: 'Ditutup Solusi',
        badgeType: 'neutral' as const,
        desc: 'Freelancer berhalangan sakit opname. Mediasi menyepakati pengembalian dana sebagian dari serah...',
        footerLeft: 'Refund Escrow: 70% Klien / 30% Parsial',
        footerIcon: 'refresh-cw' as const,
    },
    {
        id: '#LAP-2026-604',
        date: '19 Mei 2026',
        title: 'Revisi Modul Integrasi Payment G',
        freelancer: 'Dimas Aryo (D3 Manajemen)',
        badge: 'Selesai Mufakat',
        badgeType: 'info' as const,
        desc: 'Tambahan waktu pengerjaan 3 hari disetujui tanpa penalti setelah kendala sandbox API dari pihak ketiga...',
        footerLeft: 'Adendum SPK Perpanjangan Waktu',
        footerIcon: 'file-text' as const,
    },
];

export default function KlienLaporanScreen({ navigation }: any) {
    const [mode, setMode] = useState<ScreenMode>('list');
    const [historyFilter, setHistoryFilter] = useState<'Semua' | 'Dalam Proses' | 'Selesai'>('Semua');
    const [selectedCategory, setSelectedCategory] = useState<string>('deadline');
    const [chronology, setChronology] = useState('');
    const [attachments, setAttachments] = useState<any[]>([]);

    const [historyItems, setHistoryItems] = useState<any[]>([]);
    const [historyLoading, setHistoryLoading] = useState(true);
    const [historyError, setHistoryError] = useState<string | null>(null);

    const removeAttachment = (id: string) => {
        setAttachments((prev) => prev.filter((item) => item.id !== id));
    };

    const handleAddFile = async () => {
        try {
            if (attachments.length >= 5) {
                Alert.alert('Batas Lampiran', 'Maksimal 5 lampiran dapat ditambahkan.');
                return;
            }
            const results = await pick({
                type: [types.pdf, types.images, types.zip],
                allowMultiSelection: false,
                mode: 'import',
            });
            const file = Array.isArray(results) ? results[0] : results;
            if (!file) return;
            if (file.size && file.size > 15 * 1024 * 1024) {
                Alert.alert('Ukuran Terlampaui', 'Ukuran berkas maksimal 15 MB.');
                return;
            }
            setAttachments(prev => [...prev, {
                id: String(Date.now()),
                name: file.name || 'lampiran',
                meta: `${file.size ? Math.max(1, Math.round(file.size / 1024 / 1024 * 10) / 10) : 0} MB • Siap dilampirkan`,
                uri: file.uri,
                type: file.type,
            }]);
        } catch (error: any) {
            if (!String(error?.message || '').toLowerCase().includes('cancel')) {
                Alert.alert('Gagal Memilih File', 'Tidak dapat membuka pemilih berkas.');
            }
        }
    };

    const handleSubmitReport = async () => {
        try {
            await reportsApi.create('Laporan Kendala Proyek', chronology);
            setMode('status');
        } catch (error: any) {
            Alert.alert('Gagal Mengirim', error?.message || 'Laporan gagal dikirim ke server.');
        }
    };

    const loadHistory = async () => {
        try {
            setHistoryLoading(true);
            setHistoryError(null);
            const result = await reportsApi.mine();
            setHistoryItems(result.data || []);
        } catch (error: any) {
            setHistoryItems([]);
            setHistoryError(error?.message || 'Gagal memuat laporan.');
        } finally {
            setHistoryLoading(false);
        }
    };

    useEffect(() => {
        loadHistory();
    }, []);

    useEffect(() => {
        if (mode === 'status') {
            loadHistory();
        }
    }, [mode]);

    if (mode === 'create') {
        return (
            <SafeAreaView style={s.safeArea}>
                <StatusBar barStyle="dark-content" />

                {/* Create Header */}
                <KlienHeader title="Laporan" navigation={navigation} />

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={s.createScroll}>
                    <Text style={s.createMainTitle}>Buat Laporan & Mediasi</Text>
                    <Text style={s.createMainSubtitle}>
                        Layanan resolusi sengketa akademik terintegrasi Polinela untuk memastikan
                        perlindungan hak klien dan mahasiswa.
                    </Text>

                    {/* Proyek Terkait Masalah */}
                    <View style={s.blockCard}>
                        <View style={s.blockHeaderBetween}>
                            <View style={s.rowCenter}>
                                <Feather name="briefcase" size={14} color={COLORS.navy} />
                                <Text style={s.blockLabelWithIcon}>Proyek Terkait Masalah *</Text>
                            </View>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => navigation.navigate('KlienPesanan')}>
                                <Text style={s.linkSmall}>Ganti Proyek</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={s.selectedProjectBox}>
                            <View style={s.projectCodeRow}>
                                <Text style={s.projectCode}>ID: #PLN-2026-8841</Text>
                                <View style={s.milestoneMiniPill}>
                                    <Text style={s.milestoneMiniText}>Milestone 2</Text>
                                </View>
                            </View>

                            <Text style={s.selectedProjectTitle}>
                                {'Desain UI/UX\nMobile App\nKopi Krakatau'}
                            </Text>

                            <View style={s.freelancerMiniRow}>
                                <View style={s.freelancerAvatarMini}>
                                    <Text style={s.freelancerAvatarMiniText}>BP</Text>
                                </View>
                                <Text style={s.freelancerMiniText}>
                                    Freelancer: <Text style={s.boldDark}>Bagus Pratama</Text> (D4 TRPL
                                    Smt 7)
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Jenis Kendala */}
                    <View style={s.blockCard}>
                        <View style={s.rowCenter}>
                            <Feather name="alert-triangle" size={14} color={COLORS.navy} />
                            <Text style={s.blockLabelWithIcon}>Jenis Kendala / Pelanggaran *</Text>
                        </View>
                        <Text style={s.blockHint}>
                            Pilih kategori utama yang paling sesuai dengan kejadian
                        </Text>

                        <View style={s.radioList}>
                            {ISSUE_CATEGORIES.map((cat) => {
                                const active = selectedCategory === cat.id;
                                return (
                                    <TouchableOpacity
                                        key={cat.id}
                                        activeOpacity={0.85}
                                        onPress={() => setSelectedCategory(cat.id)}
                                        style={[
                                            s.radioCard,
                                            active && s.radioCardActive,
                                        ]}>
                                        <View
                                            style={[
                                                s.radioOuter,
                                                active && s.radioOuterActive,
                                            ]}>
                                            {active && <View style={s.radioInner} />}
                                        </View>
                                        <View style={s.radioTextCol}>
                                            <Text style={s.radioTitle}>{cat.title}</Text>
                                            <Text style={s.radioDesc}>{cat.desc}</Text>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    {/* Deskripsi Kronologi Kendala */}
                    <View style={s.blockCard}>
                        <View style={s.blockHeaderBetween}>
                            <View style={s.rowCenter}>
                                <Feather name="file-text" size={14} color={COLORS.navy} />
                                <Text style={s.blockLabelWithIcon}>
                                    Deskripsi Kronologi Kendala *
                                </Text>
                            </View>
                            <Text style={s.charCounter}>{chronology.length} / 1000</Text>
                        </View>

                        <TextInput
                            multiline
                            value={chronology}
                            onChangeText={setChronology}
                            maxLength={1000}
                            style={s.chronologyBox}
                            placeholder="Jelaskan kronologi kendala secara objektif..."
                            placeholderTextColor={COLORS.textMuted}
                            textAlignVertical="top"
                        />

                        <Text style={s.chronologyFootnote}>
                            {'Sertakan detail tanggal dan konteks pekerjaan secara objektif.\nMinimum 50 karakter.'}
                        </Text>
                    </View>

                    {/* Unggah Bukti Masalah */}
                    <View style={s.blockCard}>
                        <View style={s.rowCenter}>
                            <Feather name="paperclip" size={14} color={COLORS.navy} />
                            <Text style={s.blockLabelWithIcon}>
                                Unggah Bukti Masalah & Dokumen Pendukung
                            </Text>
                        </View>
                        <Text style={s.blockHint}>
                            {'Tangkapan layar obrolan, draf mockup cacat, invoice, atau\nSPK (.PDF, .PNG, .JPG hingga 15MB)'}
                        </Text>

                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={handleAddFile}
                            style={s.dropzoneBox}>
                            <View style={s.uploadIconCircle}>
                                <Feather name="upload-cloud" size={20} color={COLORS.blue} />
                            </View>
                            <Text style={s.dropzoneTitle}>Pilih Berkas atau Tarik ke Sini</Text>
                            <Text style={s.dropzoneSub}>
                                Maksimal 5 lampiran, format .pdf, .png, .jpg, .zip
                            </Text>
                            <View style={s.addFileOutlineBtn}>
                                <Feather name="plus" size={13} color={COLORS.navy} />
                                <Text style={s.addFileOutlineText}>Tambah Bukti Dokumen</Text>
                            </View>
                        </TouchableOpacity>

                        <View style={s.fileStack}>
                            {attachments.map((file) => (
                                <View key={file.id} style={s.attachmentRow}>
                                    <View style={s.attachmentIconBox}>
                                        <Feather
                                            name={file.name.endsWith('.pdf') ? 'file-text' : 'image'}
                                            size={16}
                                            color={COLORS.blue}
                                        />
                                    </View>
                                    <View style={s.attachmentInfo}>
                                        <Text numberOfLines={1} style={s.attachmentName}>
                                            {file.name}
                                        </Text>
                                        <Text style={s.attachmentMeta}>{file.meta}</Text>
                                    </View>
                                    <TouchableOpacity
                                        activeOpacity={0.75}
                                        onPress={() => removeAttachment(file.id)}
                                        style={s.removeFileBtn}>
                                        <Feather name="x" size={15} color={COLORS.textSecondary} />
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Submit & Cancel */}
                    <TouchableOpacity
                        activeOpacity={0.88}
                        onPress={handleSubmitReport}
                        style={s.submitDarkBtn}>
                        <Feather name="send" size={14} color={COLORS.white} />
                        <Text style={s.submitDarkBtnText}>Kirim Laporan Mediasi</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setMode('list')}
                        style={s.cancelSoftBtn}>
                        <Text style={s.cancelSoftBtnText}>Batal</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => Alert.alert('Bantuan CS', 'Menghubungkan ke CS Mediasi POLAR.')}
                        style={s.helpCenterLink}>
                        <Text style={s.helpCenterText}>
                            Butuh klarifikasi atau penanganan mendesak?
                        </Text>
                        <View style={s.rowCenter}>
                            <Feather name="headphones" size={12} color={COLORS.blue} />
                            <Text style={s.helpCenterBlue}>Hubungi CS Kami</Text>
                        </View>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
        );
    }

    if (mode === 'status') {
        const chosenCategory =
            ISSUE_CATEGORIES.find((c) => c.id === selectedCategory)?.title ||
            'Keterlambatan Pengerjaan & Deadlock';

        return (
            <SafeAreaView style={s.safeArea}>
                <StatusBar barStyle="dark-content" />

                <KlienHeader title="Status Pengajuan Laporan" navigation={navigation} />

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={s.statusScroll}>
                    <View style={s.statusHeroCard}>
                        <View style={s.shieldCircle}>
                            <Feather name="shield" size={26} color={COLORS.blue} />
                        </View>

                        <View style={s.waitingPill}>
                            <Feather name="clock" size={11} color={COLORS.blueBadgeText} />
                            <Text style={s.waitingPillText}>Menunggu Tanggapan Admin CS</Text>
                        </View>

                        <Text style={s.statusHeroTitle}>Laporan Berhasil Diajukan!</Text>
                        <Text style={s.statusHeroDesc}>
                            Pengaduan mediasi untuk proyek{' '}
                            <Text style={s.boldDark}>Desain UI/UX Mobile App Kopi Krakatau</Text>{' '}
                            (Freelancer: Bagus Pratama) telah terdaftar di sistem. Tim Mediasi
                            Kemahasiswaan Polinela sedang meninjau berkas kronologi kendala Anda.
                        </Text>

                        <View style={s.slaStrip}>
                            <Text style={s.slaLabel}>Waktu Pengecekan:</Text>
                            <Text style={s.slaValue}>Hari ini, 14:20 WIB</Text>
                        </View>
                    </View>

                    <View style={s.summaryDetailCard}>
                        <View style={s.rowCenter}>
                            <Feather name="file-text" size={14} color={COLORS.navy} />
                            <Text style={s.blockLabelWithIcon}>Ringkasan Informasi Laporan</Text>
                        </View>

                        <View style={s.summaryRowItem}>
                            <Text style={s.summaryKey}>Proyek Terkait:</Text>
                            <Text style={s.summaryValRight}>
                                {'Desain UI/UX Mobile App Kopi Krakatau\n(Milestone 2)'}
                            </Text>
                        </View>

                        <View style={s.summaryRowItem}>
                            <Text style={s.summaryKey}>Freelancer:</Text>
                            <Text style={s.summaryValRight}>Bagus Pratama (D4 TRPL Smt 7)</Text>
                        </View>

                        <View style={s.summaryRowItem}>
                            <Text style={s.summaryKey}>Jenis Kendala:</Text>
                            <Text style={s.summaryValRight}>{chosenCategory}</Text>
                        </View>

                        <View style={s.summaryRowItem}>
                            <Text style={s.summaryKey}>Tingkat Urgensi:</Text>
                            <Text style={s.summaryValRight}>Normal (2–3 hari kerja)</Text>
                        </View>

                        <View style={s.summaryRowItem}>
                            <Text style={s.summaryKey}>Solusi yang Diajukan:</Text>
                            <Text style={s.summaryValRight}>
                                {'Mediasi Bersama DPL untuk\nPerpanjangan Waktu'}
                            </Text>
                        </View>

                        <View style={[s.summaryRowItem, s.noBorder]}>
                            <Text style={s.summaryKey}>Lampiran:</Text>
                            <View style={s.attachmentLinksCol}>
                                {attachments.map((file) => (
                                    <View key={file.id} style={s.fileLinkRow}>
                                        <Feather name="paperclip" size={11} color={COLORS.blue} />
                                        <Text style={s.fileLinkText}>{file.name}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.88}
                        onPress={() => setMode('list')}
                        style={s.submitDarkBtn}>
                        <Text style={s.submitDarkBtnText}>Oke</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => Alert.alert('Bantuan CS', 'Menghubungkan ke CS Mediasi POLAR.')}
                        style={s.helpCenterLink}>
                        <Text style={s.helpCenterText}>
                            Butuh klarifikasi atau penanganan mendesak?
                        </Text>
                        <View style={s.rowCenter}>
                            <Feather name="headphones" size={12} color={COLORS.blue} />
                            <Text style={s.helpCenterBlue}>Hubungi CS Kami</Text>
                        </View>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={s.safeArea}>
            <StatusBar barStyle="dark-content" />

            <KlienHeader title="Laporan" navigation={navigation} />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={s.listScroll}>
                {/* Mediation Center Hero Card */}
                <View style={s.mediationHero}>
                    <View style={s.mediationTop}>
                        <View style={s.mediationTextCol}>
                            <View style={s.rowCenter}>
                                <Feather name="shield" size={12} color={COLORS.blue} />
                                <Text style={s.mediationEyebrow}>LAYANAN MEDIASI KAMPUS</Text>
                            </View>
                            <Text style={s.mediationTitle}>Pusat Laporan & Mediasi</Text>
                            <Text style={s.mediationDesc}>
                                Kelola kendala pengerjaan proyek & mediasi terproteksi langsung oleh
                                Career Center Polinela.
                            </Text>
                        </View>
                        <View style={s.mediationIconSquare}>
                            <MaterialCommunityIcons
                                name="scale-balance"
                                size={20}
                                color={COLORS.blue}
                            />
                        </View>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.88}
                        onPress={() => setMode('create')}
                        style={s.createReportBtn}>
                        <Feather name="plus-circle" size={15} color={COLORS.white} />
                        <Text style={s.createReportBtnText}>Buat Laporan Baru</Text>
                    </TouchableOpacity>
                </View>

                {/* 3 Summary KPI Cards */}
                <View style={s.kpiRow}>
                    <View style={s.kpiCard}>
                        <Text style={s.kpiCaption}>Total</Text>
                        <Text style={s.kpiNum}>4</Text>
                        <Text style={s.kpiSub}>• Arsip</Text>
                    </View>

                    <View style={[s.kpiCard, s.kpiCardActive]}>
                        <Text style={s.kpiCaption}>Mediasi</Text>
                        <Text style={[s.kpiNum, s.kpiNumBlue]}>1</Text>
                        <Text style={[s.kpiSub, s.kpiSubBlue]}>• Aktif</Text>
                    </View>

                    <View style={s.kpiCard}>
                        <Text style={s.kpiCaption}>Selesai</Text>
                        <Text style={s.kpiNum}>3</Text>
                        <Text style={s.kpiSub}>• Mufakat</Text>
                    </View>
                </View>

                {/* Active Mediation Case */}
                <View style={s.activeSectionHeader}>
                    <View style={s.rowCenter}>
                        <View style={s.liveRedDot} />
                        <Text style={s.sectionTitle}>Kasus Dalam Proses Mediasi</Text>
                    </View>
                    <View style={s.openCasePill}>
                        <Text style={s.openCaseText}>{historyItems.filter((item: any) => ['PENDING', 'IN_PROGRESS'].includes(String(item.status))).length} Kasus Terbuka</Text>
                    </View>
                </View>

                <View style={s.caseCard}>
                    <View style={s.caseTopMeta}>
                        <View style={s.caseIdPill}>
                            <Text style={s.caseIdText}>#{historyItems.find((item: any) => ['PENDING', 'IN_PROGRESS'].includes(String(item.status)))?.id || '-'}</Text>
                        </View>
                        <Text style={s.caseDateText}>{historyItems.find((item: any) => ['PENDING', 'IN_PROGRESS'].includes(String(item.status)))?.created_at ? new Date(historyItems.find((item: any) => ['PENDING', 'IN_PROGRESS'].includes(String(item.status))).created_at).toLocaleDateString('id-ID') : '-'}</Text>
                    </View>

                    <Text style={s.caseTitle}>{historyItems.find((item: any) => ['PENDING', 'IN_PROGRESS'].includes(String(item.status)))?.title || 'Tidak ada kasus terbuka'}</Text>
                    <Text style={s.caseFreelancer}>{historyItems.find((item: any) => ['PENDING', 'IN_PROGRESS'].includes(String(item.status)))?.description || '-'}</Text>

                    {/* Stepper Box */}
                    <View style={s.stepperBox}>
                        <View style={s.stepperTopRow}>
                            <Text style={s.stepperLabel}>Status Penanganan:</Text>
                            <View style={s.stageBadge}>
                                <Text style={s.stageBadgeText}>Tahap 2: Mediasi PIC Kampus</Text>
                            </View>
                        </View>

                        <View style={s.stepBarRow}>
                            <View style={s.stepItem}>
                                <View style={s.stepLineDone} />
                                <View style={s.stepCircleDone}>
                                    <Feather name="check" size={10} color={COLORS.white} />
                                </View>
                                <Text style={s.stepCaptionDone}>1. Diterima</Text>
                            </View>

                            <View style={s.stepItem}>
                                <View style={s.stepLineDone} />
                                <View style={s.stepCircleActive}>
                                    <Text style={s.stepCircleActiveText}>2</Text>
                                </View>
                                <Text style={s.stepCaptionActive}>2. Mediasi PIC</Text>
                            </View>

                            <View style={s.stepItem}>
                                <View style={s.stepLinePending} />
                                <View style={s.stepCirclePending}>
                                    <Text style={s.stepCirclePendingText}>3</Text>
                                </View>
                                <Text style={s.stepCaptionPending}>3. Solusi Mufakat</Text>
                            </View>
                        </View>
                    </View>

                    {/* Reported Issue Quote */}
                    <Text style={s.miniBlockLabel}>KENDALA YANG DILAPORKAN</Text>
                    <View style={s.quoteBox}>
                        <Text style={s.quoteText}>
                            "Pekerjaan belum diserahkan hingga batas deadline milestone 2 (Figma
                            Prototype), dan freelancer belum memberikan konfirmasi perbaikan revisi
                            selama 4 hari kerja."
                        </Text>
                    </View>

                    {/* Evidence Chips */}
                    <Text style={s.miniBlockLabel}>Bukti Masalah & Dokumen</Text>
                    <View style={s.evidenceRow}>
                        <View style={s.evidenceChip}>
                            <Feather name="image" size={12} color={COLORS.blue} />
                            <Text style={s.evidenceChipText}>bukti_milestone2.png</Text>
                        </View>
                        <View style={s.evidenceChip}>
                            <Feather name="file-text" size={12} color={COLORS.blue} />
                            <Text style={s.evidenceChipText}>spk_krakatau.pdf</Text>
                        </View>
                    </View>

                    {/* PIC Response Box */}
                    <View style={s.picBox}>
                        <View style={s.picHeaderRow}>
                            <View style={s.rowCenter}>
                                <Feather name="message-square" size={13} color={COLORS.navy} />
                                <Text style={s.picTitle}>Tanggapan PIC Career Center</Text>
                            </View>
                            <Text style={s.picTime}>Hari ini, 09:30 WIB</Text>
                        </View>
                        <Text style={s.picBody}>
                            "Tim Mediasi telah menghubungi Dosen Pembimbing mahasiswa bersangkutan.
                            Mahasiswa sedang dalam pendampingan perbaikan file dan dijadwalkan sesi
                            klarifikasi daring besok pukul 14:00 WIB."
                        </Text>
                        <Text style={s.picAuthor}>
                            — Dr. Ir. Hendra E., M.T. (Koordinator Mediasi Kemahasiswaan Polinela)
                        </Text>
                    </View>

                    {/* Card Buttons */}
                    <View style={s.caseBtnRow}>
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => setMode('create')}
                            style={s.editCaseBtn}>
                            <Feather name="edit-2" size={13} color={COLORS.navy} />
                            <Text style={s.editCaseBtnText}>Edit Laporan</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() =>
                                Alert.alert(
                                    'Batalkan Laporan',
                                    'Apakah Anda yakin ingin membatalkan laporan ini?',
                                )
                            }
                            style={s.cancelCaseBtn}>
                            <Feather name="x-circle" size={13} color={COLORS.redText} />
                            <Text style={s.cancelCaseBtnText}>Batalkan Laporan</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Riwayat Pengaduan */}
                <View style={s.historyHeaderRow}>
                    <View>
                        <Text style={s.sectionTitle}>Riwayat Pengaduan</Text>
                        <Text style={s.historySub}>Arsip mediasi dan keputusan mufakat</Text>
                    </View>
                    <TouchableOpacity activeOpacity={0.8}>
                        <Text style={s.linkSmall}>Semua Terselesaikan</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={s.filterChipsScroll}>
                    {(['Semua', 'Dalam Proses', 'Selesai'] as const).map((tab) => {
                        const active = historyFilter === tab;
                        return (
                            <TouchableOpacity
                                key={tab}
                                activeOpacity={0.85}
                                onPress={() => setHistoryFilter(tab)}
                                style={[
                                    s.historyFilterChip,
                                    active && s.historyFilterChipActive,
                                ]}>
                                <Text
                                    style={[
                                        s.historyFilterText,
                                        active && s.historyFilterTextActive,
                                    ]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        );
                    },
                    )}
                </ScrollView>

                {historyLoading ? (
                    <View style={s.loadingContainer}>
                        <Text style={s.loadingText}>Memuat riwayat pengaduan...</Text>
                    </View>
                ) : historyError ? (
                    <View style={s.errorContainer}>
                        <Text style={s.errorText}>{historyError}</Text>
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={loadHistory}
                            style={s.retryButton}>
                            <Feather name="refresh-cw" size={14} color={COLORS.blue} />
                            <Text style={s.retryButtonText}>Coba Lagi</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    historyItems.map((item) => (
                        <View key={item.id} style={s.historyItemCard}>
                            <View style={s.caseTopMeta}>
                                <Text style={s.historyMetaSmall}>
                                    {item.id} • {item.date}
                                </Text>
                                <View
                                    style={[
                                        s.historyStatusPill,
                                        item.badgeType === 'info'
                                            ? s.historyPillBlue
                                            : s.historyPillGrey,
                                    ]}>
                                    <Text
                                        style={[
                                            s.historyStatusText,
                                            item.badgeType === 'info'
                                                ? s.historyPillBlueText
                                                : s.historyPillGreyText,
                                        ]}>
                                        {item.badge}
                                    </Text>
                                </View>
                            </View>

                            <Text style={s.historyItemTitle}>{item.title}</Text>
                            <Text style={s.historyFreelancer}>Freelancer: {item.freelancer}</Text>
                            <Text style={s.historyDesc}>{item.desc}</Text>

                            <View style={s.historyFooterRow}>
                                <View style={s.rowCenter}>
                                    <Feather name={item.footerIcon} size={12} color={COLORS.blue} />
                                    <Text style={s.historyFooterLeft}>{item.footerLeft}</Text>
                                </View>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={() => setMode('status')}>
                                    <Text style={s.historyBeritaLink}>Berita Acara ›</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))
                )}

                {/* Emergency Banner */}
                <View style={s.emergencyCard}>
                    <View style={s.emergencyTextCol}>
                        <Text style={s.emergencyTitle}>Butuh Pendampingan Darurat?</Text>
                        <Text style={s.emergencyDesc}>
                            Hubungi Hotline Mediasi Kemahasiswaan Polinela via WhatsApp resmi.
                        </Text>
                    </View>
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() =>
                            Alert.alert('Hotline Mediasi', 'Membuka kontak Hotline Polinela.')
                        }
                        style={s.emergencyBtn}>
                        <Feather name="phone-call" size={13} color={COLORS.navy} />
                        <Text style={s.emergencyBtnText}>Bantuan</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <KlienBottomNav navigation={navigation} active="KlienLaporan" />
        </SafeAreaView>
    );
}

const s = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.bgPage,
    },
    rowCenter: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    boldDark: {
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    topHeader: {
        height: 58,
        backgroundColor: COLORS.white,
        paddingHorizontal: 18,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brandBox: {
        width: 28,
        height: 28,
        borderRadius: 7,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    brandWordmark: {
        fontSize: 16,
        fontWeight: '900',
        color: COLORS.navy,
        lineHeight: 18,
    },
    brandSubKlien: {
        fontSize: 9.5,
        fontWeight: '800',
        color: COLORS.blue,
        letterSpacing: 0.5,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBtn: {
        width: 34,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
        position: 'relative',
    },
    notifDot: {
        position: 'absolute',
        top: 6,
        right: 7,
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: COLORS.notifRed,
    },
    avatarCircle: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
    },
    listScroll: {
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 24,
    },
    mediationHero: {
        backgroundColor: COLORS.blueSoft,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DCECF7',
        padding: 14,
    },
    mediationTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 10,
    },
    mediationTextCol: {
        flex: 1,
    },
    mediationEyebrow: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.blue,
        marginLeft: 5,
        letterSpacing: 0.4,
    },
    mediationTitle: {
        fontSize: 16.5,
        fontWeight: '900',
        color: COLORS.textPrimary,
        marginTop: 4,
    },
    mediationDesc: {
        fontSize: 12,
        color: COLORS.textSecondary,
        lineHeight: 17,
        marginTop: 4,
        marginBottom: 14,
    },
    mediationIconSquare: {
        width: 38,
        height: 38,
        borderRadius: 11,
        backgroundColor: COLORS.blueBadgeBg,
        alignItems: 'center',
        justifyContent: 'center',
    },
    createReportBtn: {
        marginTop: 12,
        height: 40,
        borderRadius: 10,
        backgroundColor: COLORS.navy,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },
    createReportBtnText: {
        color: COLORS.white,
        fontSize: 12.5,
        fontWeight: '800',
    },
    kpiRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 12,
    },
    kpiCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: 13,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingVertical: 11,
        alignItems: 'center',
    },
    kpiCardActive: {
        borderColor: '#BBDDF2',
        backgroundColor: '#FAFDFE',
    },
    kpiCaption: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    kpiNum: {
        fontSize: 19,
        fontWeight: '900',
        color: COLORS.textPrimary,
        marginTop: 2,
    },
    kpiNumBlue: {
        color: COLORS.blue,
    },
    kpiSub: {
        fontSize: 10.5,
        fontWeight: '600',
        color: COLORS.textMuted,
        marginTop: 2,
    },
    kpiSubBlue: {
        color: COLORS.blue,
        fontWeight: '700',
    },
    activeSectionHeader: {
        marginTop: 18,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    liveRedDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: COLORS.redText,
        marginRight: 6,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    openCasePill: {
        backgroundColor: COLORS.redSoftBg,
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    openCaseText: {
        fontSize: 10.5,
        fontWeight: '700',
        color: COLORS.redText,
    },
    caseCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 14,
    },
    caseTopMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    caseIdPill: {
        backgroundColor: COLORS.blueSoft,
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    caseIdText: {
        fontSize: 10.5,
        fontWeight: '800',
        color: COLORS.blue,
    },
    caseDateText: {
        fontSize: 11,
        color: COLORS.textMuted,
    },
    caseTitle: {
        fontSize: 14.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginTop: 8,
    },
    caseFreelancer: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    stepperBox: {
        marginTop: 12,
        backgroundColor: COLORS.blueSoft,
        borderRadius: 12,
        padding: 11,
    },
    stepperTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 6,
    },
    stepperLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    stageBadge: {
        backgroundColor: COLORS.blueBadgeBg,
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    stageBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.blueBadgeText,
    },
    stepBarRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        gap: 6,
    },
    stepItem: {
        flex: 1,
        alignItems: 'center',
    },
    stepLineDone: {
        width: '100%',
        height: 3,
        borderRadius: 2,
        backgroundColor: COLORS.blue,
        marginBottom: 6,
    },
    stepLinePending: {
        width: '100%',
        height: 3,
        borderRadius: 2,
        backgroundColor: '#D6E4EE',
        marginBottom: 6,
    },
    stepCircleDone: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: COLORS.blue,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepCircleActive: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepCircleActiveText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '800',
    },
    stepCirclePending: {
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#E1ECF3',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepCirclePendingText: {
        color: COLORS.textMuted,
        fontSize: 10,
        fontWeight: '700',
    },
    stepCaptionDone: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.blue,
        marginTop: 3,
    },
    stepCaptionActive: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.navy,
        marginTop: 3,
    },
    stepCaptionPending: {
        fontSize: 10,
        color: COLORS.textMuted,
        marginTop: 3,
    },
    miniBlockLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.textMuted,
        letterSpacing: 0.4,
        marginTop: 12,
        marginBottom: 6,
    },
    quoteBox: {
        backgroundColor: '#F6F9FB',
        borderRadius: 10,
        borderLeftWidth: 3,
        borderLeftColor: '#CBD8E2',
        padding: 10,
    },
    quoteText: {
        fontSize: 11.5,
        fontStyle: 'italic',
        color: COLORS.textSecondary,
        lineHeight: 17,
    },
    evidenceRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    evidenceChip: {
        backgroundColor: COLORS.blueSoft,
        borderRadius: 8,
        paddingHorizontal: 9,
        paddingVertical: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    evidenceChipText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blue,
    },
    picBox: {
        marginTop: 12,
        backgroundColor: COLORS.blueSoft,
        borderRadius: 12,
        padding: 11,
    },
    picHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    picTitle: {
        fontSize: 12,
        fontWeight: '800',
        color: COLORS.navy,
        marginLeft: 5,
    },
    picTime: {
        fontSize: 10,
        color: COLORS.textMuted,
    },
    picBody: {
        fontSize: 11.5,
        color: COLORS.textPrimary,
        lineHeight: 17,
        marginTop: 6,
    },
    picAuthor: {
        fontSize: 10.5,
        color: COLORS.textSecondary,
        marginTop: 6,
    },
    caseBtnRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 12,
    },
    editCaseBtn: {
        flex: 1,
        height: 36,
        borderRadius: 9,
        backgroundColor: COLORS.blueSoft,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    editCaseBtnText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.navy,
    },
    cancelCaseBtn: {
        flex: 1,
        height: 36,
        borderRadius: 9,
        backgroundColor: COLORS.redSoftBg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    cancelCaseBtnText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.redText,
    },
    historyHeaderRow: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    historySub: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    linkSmall: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.blue,
    },
    filterChipsScroll: {
        paddingVertical: 10,
        gap: 8,
    },
    historyFilterChip: {
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.blueSoft,
        paddingHorizontal: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    historyFilterChipActive: {
        backgroundColor: COLORS.navy,
    },
    historyFilterText: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    historyFilterTextActive: {
        color: COLORS.white,
    },
    historyItemCard: {
        backgroundColor: COLORS.white,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 13,
        marginBottom: 10,
    },
    historyMetaSmall: {
        fontSize: 10.5,
        color: COLORS.textMuted,
    },
    historyStatusPill: {
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    historyPillBlue: {
        backgroundColor: COLORS.blueBadgeBg,
    },
    historyPillGrey: {
        backgroundColor: '#EEF2F5',
    },
    historyStatusText: {
        fontSize: 10,
        fontWeight: '700',
    },
    historyPillBlueText: {
        color: COLORS.blueBadgeText,
    },
    historyPillGreyText: {
        color: COLORS.textSecondary,
    },
    historyItemTitle: {
        fontSize: 13.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginTop: 6,
    },
    historyFreelancer: {
        fontSize: 11,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    historyDesc: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        lineHeight: 16.5,
        marginTop: 6,
    },
    historyFooterRow: {
        marginTop: 10,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F8',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    historyFooterLeft: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blue,
        marginLeft: 5,
    },
    historyBeritaLink: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blue,
    },
    emergencyCard: {
        marginTop: 8,
        backgroundColor: COLORS.navy,
        borderRadius: 16,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
    },
    emergencyTextCol: {
        flex: 1,
    },
    emergencyTitle: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '800',
    },
    emergencyDesc: {
        color: '#C8D8E3',
        fontSize: 11.5,
        lineHeight: 16,
        marginTop: 3,
    },
    emergencyBtn: {
        backgroundColor: COLORS.white,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 9,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    emergencyBtnText: {
        color: COLORS.navy,
        fontSize: 12,
        fontWeight: '800',
    },
    subHeader: {
        height: 54,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    backBtn: {
        width: 34,
        height: 34,
        alignItems: 'center',
        justifyContent: 'center',
    },
    subHeaderTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    headerSpacer: {
        width: 34,
    },
    createScroll: {
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 32,
    },
    createMainTitle: {
        fontSize: 19,
        fontWeight: '900',
        color: COLORS.textPrimary,
    },
    createMainSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
        lineHeight: 17,
        marginTop: 4,
        marginBottom: 14,
    },
    blockCard: {
        backgroundColor: COLORS.white,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 13,
        marginBottom: 12,
    },
    blockHeaderBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    blockLabelWithIcon: {
        fontSize: 12.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginLeft: 6,
    },
    blockHint: {
        fontSize: 11,
        color: COLORS.textSecondary,
        lineHeight: 15.5,
        marginTop: 4,
    },
    selectedProjectBox: {
        marginTop: 10,
        backgroundColor: COLORS.blueSoft,
        borderRadius: 12,
        padding: 11,
    },
    projectCodeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    projectCode: {
        fontSize: 11,
        fontWeight: '800',
        color: COLORS.blue,
    },
    milestoneMiniPill: {
        backgroundColor: COLORS.blueBadgeBg,
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 2,
    },
    milestoneMiniText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.blueBadgeText,
    },
    selectedProjectTitle: {
        fontSize: 14.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
        lineHeight: 20,
        marginTop: 6,
    },
    freelancerMiniRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    freelancerAvatarMini: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: COLORS.navy,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 7,
    },
    freelancerAvatarMiniText: {
        color: COLORS.white,
        fontSize: 9,
        fontWeight: '800',
    },
    freelancerMiniText: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
    },
    radioList: {
        marginTop: 10,
        gap: 8,
    },
    radioCard: {
        borderRadius: 11,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 10,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    radioCardActive: {
        borderColor: COLORS.blue,
        backgroundColor: '#FAFDFE',
    },
    radioOuter: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 1.5,
        borderColor: '#B5C4CE',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
        marginRight: 9,
    },
    radioOuterActive: {
        borderColor: COLORS.blue,
    },
    radioInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.blue,
    },
    radioTextCol: {
        flex: 1,
    },
    radioTitle: {
        fontSize: 12,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    radioDesc: {
        fontSize: 11,
        color: COLORS.textSecondary,
        lineHeight: 15.5,
        marginTop: 2,
    },
    charCounter: {
        fontSize: 10.5,
        color: COLORS.textMuted,
        fontWeight: '600',
    },
    chronologyBox: {
        marginTop: 10,
        minHeight: 104,
        borderRadius: 11,
        borderWidth: 1,
        borderColor: '#D6E3EC',
        backgroundColor: '#FBFDFF',
        padding: 10,
        fontSize: 12,
        color: COLORS.textPrimary,
        lineHeight: 18,
    },
    chronologyFootnote: {
        fontSize: 10.5,
        color: COLORS.textMuted,
        lineHeight: 15,
        marginTop: 6,
    },
    dropzoneBox: {
        marginTop: 10,
        borderRadius: 12,
        borderWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: '#C5DDF0',
        backgroundColor: '#F8FBFE',
        padding: 14,
        alignItems: 'center',
    },
    uploadIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: COLORS.blueBadgeBg,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    dropzoneTitle: {
        fontSize: 12.5,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    dropzoneSub: {
        fontSize: 10.5,
        color: COLORS.textMuted,
        marginTop: 2,
    },
    addFileOutlineBtn: {
        marginTop: 10,
        height: 32,
        borderRadius: 8,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: '#D5E3EE',
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    addFileOutlineText: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.navy,
    },
    fileStack: {
        marginTop: 10,
        gap: 8,
    },
    attachmentRow: {
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: '#FCFDFE',
        paddingHorizontal: 10,
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
    },
    attachmentIconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: COLORS.blueSoft,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 9,
    },
    attachmentInfo: {
        flex: 1,
    },
    attachmentName: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    attachmentMeta: {
        fontSize: 10,
        color: COLORS.textMuted,
        marginTop: 1,
    },
    removeFileBtn: {
        width: 26,
        height: 26,
        alignItems: 'center',
        justifyContent: 'center',
    },
    submitDarkBtn: {
        marginTop: 4,
        height: 44,
        borderRadius: 10,
        backgroundColor: COLORS.navy,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },
    submitDarkBtnText: {
        color: COLORS.white,
        fontSize: 13,
        fontWeight: '800',
    },
    cancelSoftBtn: {
        marginTop: 8,
        height: 42,
        borderRadius: 10,
        backgroundColor: COLORS.blueSoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelSoftBtnText: {
        color: COLORS.navy,
        fontSize: 12.5,
        fontWeight: '700',
    },
    helpCenterLink: {
        marginTop: 14,
        alignItems: 'center',
        gap: 3,
    },
    helpCenterText: {
        fontSize: 11,
        color: COLORS.textMuted,
    },
    helpCenterBlue: {
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.blue,
        marginLeft: 4,
    },
    statusScroll: {
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 28,
    },
    statusHeroCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 16,
        alignItems: 'center',
    },
    shieldCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.blueSoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    waitingPill: {
        marginTop: 10,
        backgroundColor: COLORS.blueBadgeBg,
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    waitingPillText: {
        fontSize: 10.5,
        fontWeight: '700',
        color: COLORS.blueBadgeText,
    },
    statusHeroTitle: {
        fontSize: 17,
        fontWeight: '900',
        color: COLORS.textPrimary,
        marginTop: 10,
    },
    statusHeroDesc: {
        fontSize: 12,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 17.5,
        marginTop: 6,
    },
    slaStrip: {
        marginTop: 12,
        width: '100%',
        backgroundColor: '#F6F9FB',
        borderRadius: 9,
        paddingHorizontal: 12,
        paddingVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    slaLabel: {
        fontSize: 11,
        color: COLORS.textSecondary,
    },
    slaValue: {
        fontSize: 11,
        fontWeight: '800',
        color: COLORS.textPrimary,
    },
    summaryDetailCard: {
        marginTop: 12,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 14,
    },
    summaryRowItem: {
        paddingVertical: 9,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F8',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 10,
    },
    noBorder: {
        borderBottomWidth: 0,
    },
    summaryKey: {
        fontSize: 11.5,
        color: COLORS.textSecondary,
        width: '38%',
    },
    summaryValRight: {
        flex: 1,
        fontSize: 11.5,
        fontWeight: '700',
        color: COLORS.textPrimary,
        textAlign: 'right',
        lineHeight: 16,
    },
    attachmentLinksCol: {
        flex: 1,
        alignItems: 'flex-end',
        gap: 4,
    },
    fileLinkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    fileLinkText: {
        fontSize: 11,
        fontWeight: '700',
        color: COLORS.blue,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
    },
    loadingText: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
    },
    errorText: {
        fontSize: 14,
        color: COLORS.redText,
        marginBottom: 10,
    },
    retryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: COLORS.blueSoft,
    },
    retryButtonText: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.blue,
        marginLeft: 4,
    },
});