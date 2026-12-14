import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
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
  backArrow: require('../assets/Mahasiswa/lamaranmahasiswa/ic-back.png'),
  logoTelkom: require('../assets/Mahasiswa/lamaranmahasiswa/avatar-telkom.png'),
  logoBankLampung: require('../assets/Mahasiswa/lamaranmahasiswa/avatar-bank-lampung.png'),
  logoDigitalMedia: require('../assets/Mahasiswa/lamaranmahasiswa/avatar-digital-media.png'),
  logoNusantaraAgro: require('../assets/Mahasiswa/lamaranmahasiswa/avatar-nusantara-agro.png'),
  statusHourglass: require('../assets/Mahasiswa/lamaranmahasiswa/ic-status-hourglass.png'),
  statusEye: require('../assets/Mahasiswa/lamaranmahasiswa/ic-status-eye.png'),
  statusRejected: require('../assets/Mahasiswa/lamaranmahasiswa/ic-status-rejected.png'),
  statusClosed: require('../assets/Mahasiswa/lamaranmahasiswa/ic-status-closed.png'),
  arrowRightWhite: require('../assets/Mahasiswa/lamaranmahasiswa/ic-arrow-right-white.png'),
  bulbIdea: require('../assets/Mahasiswa/lamaranmahasiswa/ic-bulb.png'),
  shieldVerified: require('../assets/Mahasiswa/lamaranmahasiswa/ic-shield-verified.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

type FilterTabKey = 'Semua' | 'Terkirim' | 'Dibaca' | 'Ditolak';

type ApplicationItem = {
  id: string;
  filterGroup: 'Terkirim' | 'Dibaca' | 'Ditolak';
  jobTitle: string;
  companyName: string;
  locationMode: string;
  logoSource: ImageSourcePropType;
  statusType: 'terkirim' | 'dibaca' | 'ditolak_red' | 'ditolak_closed';
  statusIcon: ImageSourcePropType;
  statusHeader: string;
  statusDate: string;
  statusDesc: string;
  actionButtonType?: 'detail_primary' | 'evaluasi_outline' | null;
};

const APPLICATION_LIST: ApplicationItem[] = [
  {
    id: '1',
    filterGroup: 'Terkirim',
    jobTitle: 'Frontend Web Developer Intern',
    companyName: 'PT Telkom Indonesia (Persero) Tbk',
    locationMode: 'Witel Lampung • Hybrid (On-Site & Remote)',
    logoSource: ASSETS.logoTelkom,
    statusType: 'terkirim',
    statusIcon: ASSETS.statusHourglass,
    statusHeader: 'Terkirim •',
    statusDate: 'Hari ini, 28 Okt 2024',
    statusDesc:
      'Menunggu Antrean Review HRD. Berkas portofolio SIAKAD Polinela Anda telah diamankan.',
    actionButtonType: 'detail_primary',
  },
  {
    id: '2',
    filterGroup: 'Dibaca',
    jobTitle: 'UI/UX Designer Intern',
    companyName: 'PT Bank Lampung (Persero)',
    locationMode: 'Kantor Pusat Teluk Betung • On-Site',
    logoSource: ASSETS.logoBankLampung,
    statusType: 'dibaca',
    statusIcon: ASSETS.statusEye,
    statusHeader: 'Dibaca oleh HRD •',
    statusDate: '24 Okt 2024 (4 hari lalu)',
    statusDesc:
      'Sedang dalam tahap seleksi berkas portofolio Figma & design system Polinela.',
    actionButtonType: 'detail_primary',
  },
  {
    id: '3',
    filterGroup: 'Ditolak',
    jobTitle: 'Mobile App Developer (Flutter)',
    companyName: 'CV Digital Media Lampung',
    locationMode: 'Kedaton, Bandar Lampung • Remote',
    logoSource: ASSETS.logoDigitalMedia,
    statusType: 'ditolak_red',
    statusIcon: ASSETS.statusRejected,
    statusHeader: 'Belum Sesuai (Ditolak) •',
    statusDate: '15 Okt 2024',
    statusDesc:
      'Kualifikasi kuota telah terpenuhi. Tetap semangat! Rekomendasi lowongan serupa telah disiapkan di POLAR Hub.',
    actionButtonType: 'evaluasi_outline',
  },
  {
    id: '4',
    filterGroup: 'Ditolak',
    jobTitle: 'Fullstack Web Intern (Laravel & V',
    companyName: 'PT Nusantara Agro Industri',
    locationMode: 'Natar, Lampung Selatan • On-Site',
    logoSource: ASSETS.logoNusantaraAgro,
    statusType: 'ditolak_closed',
    statusIcon: ASSETS.statusClosed,
    statusHeader: 'Ditolak • Perekrutan Ditutup •',
    statusDate: '02 Okt 2024',
    statusDesc:
      'Posisi ditutup lebih awal oleh pihak industri karena periode kuota program telah selesai.',
    actionButtonType: null,
  },
];

export default function StatusLamaranMahasiswaScreen({ navigation }: Props) {
  const [selectedTab, setSelectedTab] = useState<FilterTabKey>('Semua');
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [studentIdentity, setStudentIdentity] = useState('MAHASISWA POLINELA');

  useEffect(() => {
    let mounted = true;
    profileApi
      .getStudentProfile()
      .then((res: any) => {
        if (!mounted || !res?.data) return;
        const p = res.data;
        const name = String(p.name || 'Mahasiswa').toUpperCase();
        const prog = String(p.study_program || p.major || 'POLINELA').toUpperCase();
        setStudentIdentity(`${name} (${prog})`);
      })
      .catch(() => {});
    const loadApps = () => {
      applicationsApi
        .myApplications()
        .then((res: any) => {
          if (!mounted) return;
          const raw = Array.isArray(res?.data) ? res.data : [];
          setApplications(
            raw.map((app: any): ApplicationItem => {
              const st = String(app.status || 'SUBMITTED').toUpperCase();
              const isRejected = st === 'REJECTED';
              const isReviewing = st === 'REVIEWING' || st === 'ACCEPTED' || st === 'HIRED';
              const filterGroup: ApplicationItem['filterGroup'] = isRejected
                ? 'Ditolak'
                : isReviewing
                  ? 'Dibaca'
                  : 'Terkirim';
              const statusType: ApplicationItem['statusType'] = isRejected
                ? 'ditolak_red'
                : isReviewing
                  ? 'dibaca'
                  : 'terkirim';
              const statusHeader =
                st === 'ACCEPTED' || st === 'HIRED'
                  ? 'Diterima •'
                  : st === 'REVIEWING'
                    ? 'Dibaca oleh HRD •'
                    : st === 'REJECTED'
                      ? 'Belum Lolos •'
                      : 'Terkirim •';
              const statusDesc =
                st === 'ACCEPTED' || st === 'HIRED'
                  ? 'Selamat! Lamaran Anda disetujui perusahaan untuk melanjutkan proses penerimaan.'
                  : st === 'REVIEWING'
                    ? 'Berkas Anda sedang ditinjau oleh tim HRD perusahaan mitra.'
                    : st === 'REJECTED'
                      ? 'Perusahaan belum dapat melanjutkan lamaran Anda pada posisi ini.'
                      : 'Menunggu antrean review HRD. Berkas lamaran Anda telah tersimpan.';
              const dateLabel = app.applied_at
                ? new Date(String(app.applied_at)).toLocaleDateString('id-ID', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })
                : '-';
              return {
                id: String(app.id_application || app.id),
                filterGroup,
                jobTitle: String(app.job_title || 'Lowongan Kerja'),
                companyName: String(app.company_name || 'Perusahaan Mitra'),
                locationMode: `${app.location || 'Bandar Lampung'}${app.work_model ? ` • ${app.work_model}` : ''}`,
                logoSource: app.company_logo_url ? { uri: app.company_logo_url } : ASSETS.logoTelkom,
                statusType,
                statusIcon: isRejected
                  ? ASSETS.statusRejected
                  : isReviewing
                    ? ASSETS.statusEye
                    : ASSETS.statusHourglass,
                statusHeader,
                statusDate: dateLabel,
                statusDesc,
                actionButtonType: isRejected ? 'evaluasi_outline' : 'detail_primary',
              };
            }),
          );
        })
        .catch(() => {
          if (mounted) setApplications([]);
        });
    };
    loadApps();
    const unsub = navigation?.addListener?.('focus', loadApps);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const filteredApplications = useMemo(() => {
    const list = Array.isArray(applications) ? applications : [];
    if (selectedTab === 'Semua') return list;
    return list.filter(item => item.filterGroup === selectedTab);
  }, [selectedTab, applications]);

  const getStatusBoxStyles = (type: ApplicationItem['statusType']) => {
    switch (type) {
      case 'terkirim':
        return {
          boxBg: '#E4F1FC',
          iconCircleBg: '#C8E3FA',
          iconTint: '#1D5C85',
          headerColor: '#1B567C',
          dateColor: '#3B6A88',
          descColor: '#2A5572',
        };
      case 'dibaca':
        return {
          boxBg: '#E2F6F4',
          iconCircleBg: '#BBECE8',
          iconTint: '#0F766E',
          headerColor: '#0F766E',
          dateColor: '#1E6B64',
          descColor: '#245E59',
        };
      case 'ditolak_red':
        return {
          boxBg: '#FDECEC',
          iconCircleBg: '#FAD4D4',
          iconTint: '#DC2626',
          headerColor: '#D62828',
          dateColor: '#6B3A3A',
          descColor: '#5B3A3A',
        };
      case 'ditolak_closed':
      default:
        return {
          boxBg: '#E8F0F8',
          iconCircleBg: '#D4E2F0',
          iconTint: '#475569',
          headerColor: '#334155',
          dateColor: '#64748B',
          descColor: '#475569',
        };
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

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
        <Text style={styles.topBarTitle}>Lamaran Terkirim</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Sub-info Mahasiswa + Badge 4 Terdata */}
        <View style={styles.studentMetaRow}>
          <View style={styles.studentInfoLeft}>
            <View style={styles.tealDot} />
            <Text style={styles.studentIdentityText}>
              {studentIdentity}
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{applications.length} Terdata</Text>
          </View>
        </View>

        {/* Judul & Deskripsi Halaman */}
        <Text style={styles.pageTitle}>Lamaran Saya</Text>
        <Text style={styles.pageSubtitle}>
          Pantau progres review berkas, status verifikasi akademik, dan respon
          HRD secara real-time.
        </Text>

        {/* Segmented Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterTabsRow}>
          {(
            [
              { key: 'Semua', label: 'Semua (4)' },
              { key: 'Terkirim', label: 'Terkirim (1)' },
              { key: 'Dibaca', label: 'Dibaca (1)' },
              { key: 'Ditolak', label: 'Ditolak (2)' },
            ] as { key: FilterTabKey; label: string }[]
          ).map(tab => {
            const isActive = selectedTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.filterPill, isActive && styles.filterPillActive]}
                activeOpacity={0.85}
                onPress={() => setSelectedTab(tab.key)}>
                <Text
                  style={[
                    styles.filterPillText,
                    isActive && styles.filterPillTextActive,
                  ]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Daftar Kartu Lamaran */}
        {filteredApplications.map(item => {
          const theme = getStatusBoxStyles(item.statusType);

          return (
            <View key={item.id} style={styles.applicationCard}>
              {/* Header Card: Logo + Posisi + Perusahaan + Lokasi */}
              <View style={styles.cardTopRow}>
                <View style={styles.logoWrapper}>
                  <Image
                    source={item.logoSource}
                    style={styles.logoImage}
                    resizeMode="cover"
                  />
                </View>

                <View style={styles.jobInfoCol}>
                  <Text style={styles.jobTitle} numberOfLines={1}>
                    {item.jobTitle}
                  </Text>
                  <Text style={styles.companyName} numberOfLines={1}>
                    {item.companyName}
                  </Text>
                  <Text style={styles.locationModeText} numberOfLines={1}>
                    {item.locationMode}
                  </Text>
                </View>
              </View>

              {/* Status Box Berwarna */}
              <View
                style={[
                  styles.statusBox,
                  { backgroundColor: theme.boxBg },
                  !item.actionButtonType && { marginBottom: 0 },
                ]}>
                <View
                  style={[
                    styles.statusIconCircle,
                    { backgroundColor: theme.iconCircleBg },
                  ]}>
                  <Image
                    source={item.statusIcon}
                    style={[styles.statusIconImage, { tintColor: theme.iconTint }]}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.statusTextCol}>
                  <Text style={styles.statusTitleLine}>
                    <Text
                      style={[
                        styles.statusHeaderBold,
                        { color: theme.headerColor },
                      ]}>
                      {item.statusHeader}{' '}
                    </Text>
                    <Text
                      style={[
                        styles.statusDateText,
                        { color: theme.dateColor },
                      ]}>
                      {item.statusDate}
                    </Text>
                  </Text>

                  <Text
                    style={[
                      styles.statusDescText,
                      { color: theme.descColor },
                    ]}>
                    {item.statusDesc}
                  </Text>
                </View>
              </View>

              {/* Tombol Aksi Bawah Card */}
              {item.actionButtonType === 'detail_primary' && (
                <TouchableOpacity
                  style={styles.primaryDetailBtn}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation?.navigate('DetailLamaranMahasiswa', {
                      application: item,
                    })
                  }>
                  <Text style={styles.primaryDetailBtnText}>Detail Lamaran</Text>
                  <Image
                    source={ASSETS.arrowRightWhite}
                    style={styles.primaryDetailArrowIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              )}

              {item.actionButtonType === 'evaluasi_outline' && (
                <TouchableOpacity
                  style={styles.outlineEvalBtn}
                  activeOpacity={0.85}
                  onPress={() =>
                    Alert.alert(
                      'Evaluasi & Rekomendasi',
                      'Menampilkan catatan evaluasi kualifikasi dan rekomendasi lowongan serupa di POLAR Hub.',
                    )
                  }>
                  <Image
                    source={ASSETS.bulbIdea}
                    style={styles.outlineEvalIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.outlineEvalBtnText}>
                    Lihat Evaluasi & Rekomendasi
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}

        {/* Footer Security Badge */}
        <View style={styles.footerShieldRow}>
          <Image
            source={ASSETS.shieldVerified}
            style={styles.footerShieldIcon}
            resizeMode="contain"
          />
          <Text style={styles.footerShieldText}>POLAR Career Shield</Text>
        </View>
      </ScrollView>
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

  // TOP BAR
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 22 : 24,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EFF6',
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
    paddingBottom: 36,
  },

  // STUDENT META HEADER
  studentMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  studentInfoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  tealDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#148F77',
  },
  studentIdentityText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1E658E',
    letterSpacing: 0.3,
  },
  countBadge: {
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  countBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E658E',
  },

  pageTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#0B2545',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  pageSubtitle: {
    fontSize: 13.5,
    color: '#526375',
    lineHeight: 20,
    marginBottom: 16,
  },

  // FILTER TABS
  filterTabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3FB',
    borderRadius: 16,
    padding: 5,
    marginBottom: 16,
    gap: 6,
  },
  filterPill: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 12,
  },
  filterPillActive: {
    backgroundColor: '#07273C',
  },
  filterPillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#4B5D6E',
  },
  filterPillTextActive: {
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // APPLICATION CARD
  applicationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 14,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 13,
  },
  logoWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  jobInfoCol: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 2,
  },
  companyName: {
    fontSize: 12.5,
    color: '#5A6B7C',
    marginBottom: 3,
  },
  locationModeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E658E',
  },

  // STATUS BOX
  statusBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 14,
    padding: 13,
    marginBottom: 13,
    gap: 11,
  },
  statusIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  statusIconImage: {
    width: 15,
    height: 15,
  },
  statusTextCol: {
    flex: 1,
  },
  statusTitleLine: {
    marginBottom: 4,
    lineHeight: 18,
  },
  statusHeaderBold: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  statusDateText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusDescText: {
    fontSize: 12.5,
    lineHeight: 18.5,
  },

  // CARD ACTION BUTTONS
  primaryDetailBtn: {
    flexDirection: 'row',
    backgroundColor: '#07273C',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryDetailBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  primaryDetailArrowIcon: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  outlineEvalBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F2FC',
    borderRadius: 12,
    paddingVertical: 12,
    gap: 8,
  },
  outlineEvalIcon: {
    width: 16,
    height: 16,
    tintColor: '#1E658E',
  },
  outlineEvalBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E658E',
  },

  // FOOTER
  footerShieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    gap: 7,
  },
  footerShieldIcon: {
    width: 16,
    height: 16,
    tintColor: '#1E658E',
  },
  footerShieldText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#64748B',
  },
});