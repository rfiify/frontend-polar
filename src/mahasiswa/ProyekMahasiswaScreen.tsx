import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import HeaderMahasiswa from './HeaderMahasiswa';
import NavbarMahasiswa, { NavTabKey } from './NavbarMahasiswa';
import { profileApi } from '../services/profile.api';

const ASSETS = {
  office: require('../assets/Mahasiswa/proyek/office.png'),
  clock: require('../assets/Mahasiswa/proyek/clock.png'),
  upload: require('../assets/Mahasiswa/proyek/upload.png'),
  laptop: require('../assets/Mahasiswa/proyek/laptop.png'),
  inforevisi: require('../assets/Mahasiswa/proyek/inforevisi.png'),
  warning: require('../assets/Mahasiswa/proyek/warning.png'),
  pesanDanger: require('../assets/Mahasiswa/proyek/ic-pesandanger.png'),
  pesan: require('../assets/Mahasiswa/proyek/ic-pesan.png'),
  proyek: require('../assets/Mahasiswa/proyek/ic-proyek.png'),
  checkbox: require('../assets/Mahasiswa/proyek/checkbox.png'),
  star: require('../assets/Mahasiswa/proyek/star.png'),
  info: require('../assets/Mahasiswa/proyek/info.png'),
  desain: require('../assets/Mahasiswa/proyek/desain.png'),
  compass: require('../assets/Mahasiswa/proyek/compass.png'),
  lowongan: require('../assets/Mahasiswa/proyek/ic-lowongan.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

type FilterTabKey = 'Berjalan' | 'Perlu Tindakan' | 'Riwayat';

type ActiveProjectItem = {
  id: string;
  raw?: any;
  kind: 'running' | 'revision';
  icon: ImageSourcePropType;
  badgeText: string;
  title: string;
  client: string;
  deadlineLabel: string;
  deadlineValue: string;
  clientNote?: string;
  detailRoute: string;
  submitRoute: string;
  isRevision: boolean;
  chatOrg?: string;
};

type HistoryProjectItem = {
  id: string;
  raw?: any;
  icon: ImageSourcePropType;
  completedDate: string;
  title: string;
  client: string;
  rating: string;
  reviewQuote: string;
};

export default function ProyekMahasiswaScreen({ navigation }: Props) {
  const [selectedFilter, setSelectedFilter] = useState<FilterTabKey>('Berjalan');
  const [activeTab, setActiveTab] = useState<NavTabKey>('Proyek');
  const [activeProjects, setActiveProjects] = useState<ActiveProjectItem[]>([]);
  const [historyProjects, setHistoryProjects] = useState<HistoryProjectItem[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadOrders = () => {
      profileApi
        .getStudentOrders('?per_page=30')
        .then((res: any) => {
          if (!mounted) return;
          const rows = Array.isArray(res?.data) ? res.data : [];
          const act: ActiveProjectItem[] = [];
          const hist: HistoryProjectItem[] = [];
          rows.forEach((o: any) => {
            const st = String(o.status || '').toUpperCase();
            const isCompleted =
              st === 'COMPLETED' || st === 'CANCELLED' || st === 'DECLINED';
            const isRevision = st === 'REVISION' || st === 'WAITING_PAYMENT';
            if (isCompleted) {
              hist.push({
                id: String(o.id_marketplace_order || o.id),
                raw: o,
                icon: ASSETS.proyek,
                completedDate: o.completed_at
                  ? new Date(String(o.completed_at)).toLocaleDateString('id-ID', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })
                  : st,
                title: String(o.service_title || 'Proyek POLAR'),
                client: `${o.buyer_type || 'Klien'} • ${o.order_code || ''}`,
                rating: '5.0',
                reviewQuote: String(o.brief || 'Proyek selesai dikerjakan.'),
              });
            } else {
              act.push({
                id: String(o.id_marketplace_order || o.id),
                raw: o,
                kind: isRevision ? 'revision' : 'running',
                icon: isRevision ? ASSETS.laptop : ASSETS.office,
                badgeText:
                  st === 'REVISION'
                    ? 'Perlu Revisi'
                    : st === 'DELIVERED'
                      ? 'Menunggu Review'
                      : st === 'WAITING_PAYMENT'
                        ? 'Menunggu Pembayaran'
                        : '• Berjalan',
                title: String(o.service_title || 'Proyek POLAR'),
                client: `${o.buyer_type || 'Klien'} • ${o.order_code || ''}`,
                deadlineLabel: isRevision ? 'Tenggat Revisi' : 'Tenggat Waktu',
                deadlineValue: o.deadline
                  ? new Date(String(o.deadline)).toLocaleDateString('id-ID', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })
                  : 'Fleksibel',
                clientNote: o.revision_message || undefined,
                detailRoute: 'DetailProyekMahasiswa',
                submitRoute: 'KirimHasilKerjaMahasiswa',
                isRevision,
                chatOrg: o.order_code || 'Proyek POLAR',
              });
            }
          });
          setActiveProjects(act);
          setHistoryProjects(hist);
        })
        .catch(() => {});
    };
    loadOrders();
    const unsub = navigation?.addListener?.('focus', loadOrders);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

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

  const visibleActiveProjects = useMemo(() => {
    if (selectedFilter === 'Riwayat') {
      return [];
    }
    if (selectedFilter === 'Perlu Tindakan') {
      return activeProjects.filter(item => item.kind === 'revision');
    }
    return activeProjects;
  }, [selectedFilter, activeProjects]);

  const revisionCount = useMemo(
    () => activeProjects.filter(item => item.kind === 'revision').length,
    [activeProjects],
  );

  const showHistorySection =
    selectedFilter === 'Berjalan' || selectedFilter === 'Riwayat';

  const renderHistoryCard = (item: HistoryProjectItem) => (
    <View key={item.id} style={[styles.projectCard, styles.topBorderTeal]}>
      <View style={styles.cardHeaderRow}>
        <View style={styles.projectIconBox}>
          <Image
            source={item.icon}
            style={styles.projectAssetIcon}
            resizeMode="contain"
          />
        </View>
        <View style={styles.projectHeaderInfo}>
          <View style={styles.completedMetaRow}>
            <View style={styles.pillCompleted}>
              <Image
                source={ASSETS.checkbox}
                style={styles.pillCompletedIcon}
                resizeMode="contain"
              />
              <Text style={styles.pillCompletedText}>Selesai</Text>
            </View>
            <View style={styles.pillDate}>
              <Text style={styles.completedDate}>{item.completedDate}</Text>
            </View>
          </View>
          <Text style={styles.projectTitle}>{item.title}</Text>
          <Text style={styles.clientName}>{item.client}</Text>
        </View>
      </View>

      <View style={styles.disbursedRow}>
        <View style={styles.pillDisbursed}>
          <Image
            source={ASSETS.checkbox}
            style={styles.pillDisbursedIcon}
            resizeMode="contain"
          />
          <Text style={styles.pillDisbursedText}>Dana Dicairkan ✓</Text>
        </View>
      </View>

      <View style={styles.reviewBox}>
        <View style={styles.reviewHeaderRow}>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map(star => (
              <Image
                key={star}
                source={ASSETS.star}
                style={styles.starAssetIcon}
                resizeMode="contain"
              />
            ))}
            <Text style={styles.ratingScore}>{item.rating}</Text>
          </View>
          <Text style={styles.reviewLabel}>Ulasan Klien</Text>
        </View>
        <Text style={styles.reviewQuote}>{item.reviewQuote}</Text>
      </View>

      <TouchableOpacity
        style={styles.softDetailBtn}
        activeOpacity={0.8}
        onPress={() =>
          navigation?.navigate('DetailProyekSelesaiMahasiswa', {
            project: {
              title: item.title,
              completedDate: item.completedDate,
            },
          })
        }>
        <Image
          source={ASSETS.info}
          style={styles.softDetailIcon}
          resizeMode="contain"
        />
        <Text style={styles.softDetailText}>Detail Proyek</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <HeaderMahasiswa
        navigation={navigation}
        subtitle="PROYEK SAYA"
        hasUnreadNotification={false}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Judul Halaman */}
        <Text style={styles.pageTitle}>Proyek/riwayat pengerjaan</Text>
        <Text style={styles.pageSubtitle}>
          Kelola pesanan klien aktif dan pantau riwayat proyekmu{'\n'}secara
          transparan.
        </Text>

        {/* Segmented Filter Tabs */}
        <View style={styles.segmentContainer}>
          <TouchableOpacity
            style={[
              styles.segmentTab,
              selectedFilter === 'Berjalan' && styles.segmentTabActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('Berjalan')}>
            <Text
              style={[
                styles.segmentText,
                selectedFilter === 'Berjalan' && styles.segmentTextActive,
              ]}>
              Berjalan
            </Text>
            <View style={styles.badgeNavy}>
              <Text style={styles.badgeNavyText}>{activeProjects.length}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentTab,
              selectedFilter === 'Perlu Tindakan' && styles.segmentTabActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('Perlu Tindakan')}>
            <Text
              style={[
                styles.segmentText,
                selectedFilter === 'Perlu Tindakan' && styles.segmentTextActive,
              ]}>
              Perlu{'\n'}Tindakan
            </Text>
            <View style={styles.badgeRedSoft}>
              <Text style={styles.badgeRedText}>{revisionCount}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentTab,
              selectedFilter === 'Riwayat' && styles.segmentTabActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setSelectedFilter('Riwayat')}>
            <Text
              style={[
                styles.segmentText,
                selectedFilter === 'Riwayat' && styles.segmentTextActive,
              ]}>
              Riwayat
            </Text>
            <View style={styles.badgeBlueSoft}>
              <Text style={styles.badgeBlueText}>{historyProjects.length}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ==================== PROYEK AKTIF SAYA ==================== */}
        {visibleActiveProjects.length > 0 && (
          <>
            <View style={styles.sectionHeaderRow}>
              <View style={styles.sectionTitleWithDot}>
                <Text style={styles.sectionTitle}>Proyek Aktif Saya</Text>
                <View style={styles.navyDot} />
              </View>
              <Text style={styles.updateTimeText}>Update 12m lalu</Text>
            </View>

            {visibleActiveProjects.map(project => {
              const isRevisionCard = project.kind === 'revision';
              return (
                <View
                  key={project.id}
                  style={[
                    styles.projectCard,
                    isRevisionCard
                      ? styles.topBorderAmber
                      : styles.topBorderNavy,
                  ]}>
                  <View style={styles.cardHeaderRow}>
                    <View style={styles.projectIconBox}>
                      <Image
                        source={project.icon}
                        style={styles.projectAssetIcon}
                        resizeMode="contain"
                      />
                    </View>
                    <View style={styles.projectHeaderInfo}>
                      {isRevisionCard ? (
                        <View style={styles.pillRevision}>
                          <Image
                            source={ASSETS.inforevisi}
                            style={styles.pillRevisionIcon}
                            resizeMode="contain"
                          />
                          <Text style={styles.pillRevisionText}>
                            {project.badgeText}
                          </Text>
                        </View>
                      ) : (
                        <View style={styles.pillRunning}>
                          <Text style={styles.pillRunningText}>
                            {project.badgeText}
                          </Text>
                        </View>
                      )}
                      <Text style={styles.projectTitle}>{project.title}</Text>
                      <Text style={styles.clientName}>{project.client}</Text>
                    </View>
                  </View>

                  <View style={styles.deadlineBox}>
                    <Text style={styles.deadlineLabel}>
                      {project.deadlineLabel}
                    </Text>
                    <View style={styles.inlineIconRow}>
                      <Image
                        source={isRevisionCard ? ASSETS.warning : ASSETS.clock}
                        style={
                          isRevisionCard
                            ? styles.deadlineDangerIcon
                            : styles.deadlineNormalIcon
                        }
                        resizeMode="contain"
                      />
                      <Text
                        style={
                          isRevisionCard
                            ? styles.deadlineValueDanger
                            : styles.deadlineValueNormal
                        }>
                        {project.deadlineValue}
                      </Text>
                    </View>
                  </View>

                  {project.clientNote ? (
                    <View style={styles.clientNoteBox}>
                      <View style={styles.clientNoteHeader}>
                        <Image
                          source={ASSETS.pesanDanger}
                          style={styles.clientNoteIcon}
                          resizeMode="contain"
                        />
                        <Text style={styles.clientNoteTitle}>Catatan Klien:</Text>
                      </View>
                      <Text style={styles.clientNoteBody}>
                        {project.clientNote}
                      </Text>
                    </View>
                  ) : null}

                  {isRevisionCard ? (
                    <View style={styles.actionRow}>
                      <TouchableOpacity
                        style={styles.chatSquareBtn}
                        activeOpacity={0.8}
                        onPress={() =>
                          navigation?.navigate('ChatProyekMahasiswa', {
                            clientName: project.client,
                            clientOrg: project.chatOrg,
                          })
                        }>
                        <Image
                          source={ASSETS.pesan}
                          style={styles.chatSquareAssetIcon}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.primaryBtnFlex}
                        activeOpacity={0.85}
                        onPress={() =>
                          navigation?.navigate(project.submitRoute, {
                            orderId: project.id,
                            order: project.raw,
                            isRevision: true,
                          })
                        }>
                        <Image
                          source={ASSETS.upload}
                          style={styles.primaryAssetIcon}
                          resizeMode="contain"
                        />
                        <Text style={styles.primaryBtnText}>Revisi</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.primaryBtnFullStacked}
                      activeOpacity={0.85}
                      onPress={() =>
                        navigation?.navigate(project.submitRoute, {
                          orderId: project.id,
                          order: project.raw,
                          isRevision: false,
                        })
                      }>
                      <Image
                        source={ASSETS.upload}
                        style={styles.primaryLargeIcon}
                        resizeMode="contain"
                      />
                      <Text style={styles.primaryStackedText}>
                        Kirim Hasil{'\n'}Kerja
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </>
        )}

        {/* ==================== RIWAYAT PENGERJAAN PROYEK ==================== */}
        {showHistorySection && (
          <>
            <View style={styles.historySectionHeader}>
              <Text style={styles.sectionTitle}>Riwayat Pengerjaan Proyek</Text>
              <Text style={styles.historySubtitle}>
                Total {historyProjects.length} Proyek Tuntas
              </Text>
            </View>

            {historyProjects.map(renderHistoryCard)}
          </>
        )}

        {/* ==================== CTA PROYEK BARU ==================== */}
        <View style={styles.ctaCard}>
          <View style={styles.compassCircle}>
            <Image
              source={ASSETS.compass}
              style={styles.compassAssetIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.ctaTitle}>Siap Mengambil Proyek Baru?</Text>
          <Text style={styles.ctaDesc}>
            Banyak UMKM dan instansi Lampung sedang{'\n'}mencari keahlian
            teknologi dari mahasiswa{'\n'}Polinela.
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            activeOpacity={0.85}
            onPress={() => navigation?.navigate('LowonganMahasiswa')}>
            <Image
              source={ASSETS.lowongan}
              style={styles.ctaAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.ctaButtonText}>Jelajahi Lowongan Proyek</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Navbar Bawah */}
      <NavbarMahasiswa activeTab={activeTab} onSelectTab={handleTabChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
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
    marginBottom: 16,
    lineHeight: 20,
  },

  // SEGMENTED TABS
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#E9F2FA',
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#DCE8F4',
  },
  segmentTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    paddingHorizontal: 6,
    borderRadius: 11,
    gap: 6,
  },
  segmentTabActive: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#0B243B',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 3,
  },
  segmentText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12.5,
    color: '#334155',
    textAlign: 'center',
    lineHeight: 16,
  },
  segmentTextActive: {
    fontFamily: 'Inter-Bold',
    color: '#0B243B',
  },
  badgeNavy: {
    backgroundColor: '#0A273B',
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeNavyText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#FFFFFF',
  },
  badgeRedSoft: {
    backgroundColor: '#FADBD8',
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeRedText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#C0392B',
  },
  badgeBlueSoft: {
    backgroundColor: '#DCEBFA',
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeBlueText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#2E77B8',
  },

  // SECTION HEADER
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitleWithDot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0B243B',
  },
  navyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2E6F95',
  },
  updateTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },

  // CARDS
  projectCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    borderTopWidth: 3.5,
    marginBottom: 16,
    shadowColor: '#0B243B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1.5,
  },
  topBorderNavy: {
    borderTopColor: '#2B729B',
  },
  topBorderAmber: {
    borderTopColor: '#F59E0B',
  },
  topBorderTeal: {
    borderTopColor: '#22B5A7',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  projectIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#E6F1FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectAssetIcon: {
    width: 22,
    height: 22,
    tintColor: '#0B243B',
  },
  projectHeaderInfo: {
    flex: 1,
  },
  pillRunning: {
    alignSelf: 'flex-start',
    backgroundColor: '#D6F3EE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 6,
  },
  pillRunningText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#128B7E',
  },
  pillRevision: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FEF1C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 6,
  },
  pillRevisionIcon: {
    width: 13,
    height: 13,
    tintColor: '#C27803',
  },
  pillRevisionText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#C27803',
  },
  projectTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
    lineHeight: 22,
  },
  clientName: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#5A6B7C',
    marginTop: 4,
    lineHeight: 18,
  },

  // DEADLINE BOX
  deadlineBox: {
    backgroundColor: '#EDF5FC',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  deadlineLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#5A6B7C',
  },
  inlineIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 3,
  },
  deadlineNormalIcon: {
    width: 15,
    height: 15,
    tintColor: '#0B243B',
  },
  deadlineDangerIcon: {
    width: 15,
    height: 15,
    tintColor: '#D93829',
  },
  deadlineValueNormal: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0B243B',
  },
  deadlineValueDanger: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#D93829',
  },

  // CLIENT NOTE
  clientNoteBox: {
    backgroundColor: '#FDECEC',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F7C9C5',
    marginBottom: 14,
  },
  clientNoteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 5,
  },
  clientNoteIcon: {
    width: 15,
    height: 15,
    tintColor: '#B83227',
  },
  clientNoteTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#B83227',
  },
  clientNoteBody: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#334155',
    lineHeight: 19,
  },

  // BUTTONS
  primaryBtnFullStacked: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A273B',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 10,
  },
  primaryLargeIcon: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  primaryStackedText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#FFFFFF',
    lineHeight: 19,
    textAlign: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  chatSquareBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E7F2FC',
    borderWidth: 1,
    borderColor: '#D4E6F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatSquareAssetIcon: {
    width: 20,
    height: 20,
    tintColor: '#0B243B',
  },
  primaryBtnFlex: {
    flex: 1,
    height: 48,
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#0A273B',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  primaryBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#FFFFFF',
  },
  softDetailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E7F2FC',
    borderRadius: 12,
    paddingVertical: 13,
    gap: 8,
  },
  softDetailIcon: {
    width: 17,
    height: 17,
    tintColor: '#0B243B',
  },
  softDetailText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0B243B',
  },

  // RIWAYAT SECTION
  historySectionHeader: {
    marginTop: 2,
    marginBottom: 12,
  },
  historySubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  completedMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  pillCompleted: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#D6F3EE',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  pillCompletedIcon: {
    width: 12,
    height: 12,
    tintColor: '#128B7E',
  },
  pillCompletedText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#128B7E',
  },
  pillDate: {
    backgroundColor: '#EBF2F8',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  completedDate: {
    fontFamily: 'Inter-Medium',
    fontSize: 11.5,
    color: '#475569',
  },
  disbursedRow: {
    backgroundColor: '#EDF5FC',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  pillDisbursed: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#D6F3EE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pillDisbursedIcon: {
    width: 12,
    height: 12,
    tintColor: '#128B7E',
  },
  pillDisbursedText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#128B7E',
  },
  reviewBox: {
    backgroundColor: '#EDF5FC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  starAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#F59E0B',
  },
  ratingScore: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
    marginLeft: 4,
  },
  reviewLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  reviewQuote: {
    fontFamily: 'Inter-Regular',
    fontStyle: 'italic',
    fontSize: 12.5,
    color: '#334155',
    lineHeight: 18.5,
  },

  // CTA SECTION
  ctaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginTop: 4,
  },
  compassCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E7F2FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  compassAssetIcon: {
    width: 26,
    height: 26,
    tintColor: '#0B243B',
  },
  ctaTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0B243B',
    marginBottom: 6,
    textAlign: 'center',
  },
  ctaDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#5A6B7C',
    textAlign: 'center',
    lineHeight: 19.5,
    marginBottom: 18,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0A273B',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
  },
  ctaAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  ctaButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
});