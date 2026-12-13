import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Order, ordersApi } from '../services/orders.api';
import HeaderMahasiswa from './HeaderMahasiswa';
import NavbarMahasiswa, { NavTabKey } from './NavbarMahasiswa';

type Props = {
  navigation?: any;
};

type FilterTabKey = 'Berjalan' | 'Perlu Tindakan' | 'Riwayat';

export default function ProyekMahasiswaScreen({ navigation }: Props) {
  const [selectedFilter, setSelectedFilter] = useState<FilterTabKey>('Berjalan');
  const [activeTab, setActiveTab] = useState<NavTabKey>('Proyek');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    let active = true;
    ordersApi
      .list()
      .then(result => active && setOrders(result.data || []))
      .catch(() => active && setOrders([]))
      .finally(() => active && setLoadingOrders(false));
    return () => {
      active = false;
    };
  }, []);

  const runningOrders = orders.filter(order =>
    ['PENDING', 'IN_PROGRESS', 'DELIVERED', 'REVISION'].includes(String(order.status)),
  );
  const historyOrders = orders.filter(order =>
    ['COMPLETED', 'CANCELLED'].includes(String(order.status)),
  );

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

  return (
    <View style={styles.container}>
      {/* Header */}
      <HeaderMahasiswa
        navigation={navigation}
        subtitle="PROYEK SAYA"
        hasUnreadNotification={false}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Judul Halaman */}
        <Text style={styles.pageTitle}>Proyek/riwayat pengerjaan</Text>
        <Text style={styles.pageSubtitle}>
          Kelola pesanan klien aktif dan pantau riwayat proyekmu secara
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
              <Text style={styles.badgeNavyText}>{runningOrders.length}</Text>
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
              <Text style={styles.badgeRedText}>{orders.filter(order => String(order.status) === 'REVISION').length}</Text>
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
              <Text style={styles.badgeBlueText}>{historyOrders.length}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ==================== PROYEK AKTIF SAYA ==================== */}
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionTitleWithDot}>
            <Text style={styles.sectionTitle}>Proyek Aktif Saya</Text>
            <View style={styles.greenDot} />
          </View>
          <Text style={styles.updateTimeText}>Update 12m lalu</Text>
        </View>

        {loadingOrders ? (
          <Text style={{ color: '#64748B', marginBottom: 12 }}>Memuat pesanan proyek...</Text>
        ) : orders.length === 0 ? (
          <Text style={{ color: '#64748B', marginBottom: 12 }}>Belum ada pesanan proyek.</Text>
        ) : (
          runningOrders.map(order => (
            <TouchableOpacity
              key={String(order.id)}
              activeOpacity={0.8}
              onPress={() => navigation?.navigate('DetailProyekMahasiswa', { orderId: order.id, order })}
              style={{ backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 14, marginBottom: 10 }}>
              <Text style={{ color: '#0F2942', fontWeight: '700' }}>{String(order.title || order.gig_title || `Pesanan #${order.id}`)}</Text>
              <Text style={{ color: '#64748B', marginTop: 4 }}>Status: {String(order.status || 'PENDING')}</Text>
              {order.deadline ? <Text style={{ color: '#64748B', marginTop: 4 }}>Tenggat: {String(order.deadline)}</Text> : null}
            </TouchableOpacity>
          ))
        )}

        {/* Card Proyek Aktif 2: Perlu Revisi */}
        {runningOrders.length > 1 && (
          <View style={[styles.projectCard, styles.topBorderAmber]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.projectIconBox}>
                <Image
                  source={require('../assets/Mahasiswa/laptop.png')}
                  style={styles.projectAssetIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.projectHeaderInfo}>
                <View style={styles.pillRevision}>
                  <Image
                    source={require('../assets/Mahasiswa/inforevisi.png')}
                    style={styles.pillRevisionIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.pillRevisionText}>Perlu Revisi</Text>
                </View>
                <Text style={styles.projectTitle}>
                  Pembuatan Modul REST API Sistem Presensi Mahasiswa
                </Text>
                <Text style={styles.clientName}>Startup AgriTech Solusindo</Text>
              </View>
            </View>

            <View style={styles.deadlineBox}>
              <Text style={styles.deadlineLabel}>Tenggat Revisi</Text>
              <View style={styles.inlineIconRow}>
                <Image
                  source={require('../assets/Mahasiswa/warning.png')}
                  style={styles.deadlineDangerIcon}
                  resizeMode="contain"
                />
                <Text style={styles.deadlineValueDanger}>
                  31 Okt (6 hari lagi)
                </Text>
              </View>
            </View>

            {/* Catatan Klien */}
            <View style={styles.clientNoteBox}>
              <View style={styles.clientNoteHeader}>
                <Image
                  source={require('../assets/Mahasiswa/ic-pesandanger.png')}
                  style={styles.clientNoteIcon}
                  resizeMode="contain"
                />
                <Text style={styles.clientNoteTitle}>Catatan Klien:</Text>
              </View>
              <Text style={styles.clientNoteBody}>
                "Perlu penyesuaian endpoint otentikasi JWT dan format respons QR
                Code agar kompatibel dengan scanner kampus."
              </Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.chatSquareBtn}
                activeOpacity={0.8}
                onPress={() =>
                  navigation?.navigate('ChatProyekMahasiswa', {
                    clientName: 'Startup AgriTech Solusindo',
                    clientOrg: 'Klien Industri • Bandar Lampung',
                  })
                }>
                <Image
                  source={require('../assets/Mahasiswa/ic-pesan.png')}
                  style={styles.chatSquareAssetIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.primaryBtnFlex}
                activeOpacity={0.8}
                onPress={() =>
                  navigation?.navigate('KirimHasilKerjaMahasiswa', {
                    isRevision: true,
                  })
                }>
                <Image
                  source={require('../assets/Mahasiswa/upload.png')}
                  style={styles.primaryAssetIcon}
                  resizeMode="contain"
                />
                <Text style={styles.primaryBtnText}>Revisi</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ==================== RIWAYAT PENGERJAAN PROYEK ==================== */}
        <View style={styles.historySectionHeader}>
          <Text style={styles.sectionTitle}>Riwayat Pengerjaan Proyek</Text>
          <Text style={styles.historySubtitle}>
            Total {historyOrders.length} Proyek Tuntas • Rata-rata 4.9/5.0
          </Text>
        </View>

        {historyOrders.length === 0 ? (
          <View style={styles.noDataBox}>
            <Text style={styles.noDataText}>
              Belum ada riwayat pengerjaan proyek.
            </Text>
          </View>
        ) : (
          historyOrders.map((order, index) => (
            <View
              key={String(order.id)}
              style={[
                styles.projectCard,
                index === 0 ? styles.topBorderTeal : styles.borderTopNone,
              ]}>
              <View style={styles.cardHeaderRow}>
                <View style={styles.projectIconBox}>
                  <Image
                    source={require('../assets/Mahasiswa/ic-proyek.png')}
                    style={styles.projectAssetIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.projectHeaderInfo}>
                  <View style={styles.completedMetaRow}>
                    <View style={styles.pillCompleted}>
                      <Image
                        source={require('../assets/Mahasiswa/checkbox.png')}
                        style={styles.pillCompletedIcon}
                        resizeMode="contain"
                      />
                      <Text style={styles.pillCompletedText}>Selesai</Text>
                    </View>
                    <Text style={styles.completedDate}>
                      {order.completedDate}
                    </Text>
                  </View>
                  <Text style={styles.projectTitle}>
                    {order.title}
                  </Text>
                  <Text style={styles.clientName}>
                    {order.clientName}
                  </Text>
                </View>
              </View>

              <View style={styles.disbursedRow}>
                <View style={styles.pillDisbursed}>
                  <Image
                    source={require('../assets/Mahasiswa/checkbox.png')}
                    style={styles.pillDisbursedIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.pillDisbursedText}>Dana Dicairkan</Text>
                  <Image
                    source={require('../assets/Mahasiswa/checkbox.png')}
                    style={styles.pillDisbursedIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* Ulasan Klien */}
              <View style={styles.reviewBox}>
                <View style={styles.reviewHeaderRow}>
                  <View style={styles.starsRow}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <Image
                        key={star}
                        source={require('../assets/Mahasiswa/star.png')}
                        style={styles.starAssetIcon}
                        resizeMode="contain"
                      />
                    ))}
                    <Text style={styles.ratingScore}>5.0</Text>
                  </View>
                  <Text style={styles.reviewLabel}>Ulasan Klien</Text>
                </View>
                <Text style={styles.reviewQuote}>
                  "Pengerjaan sangat memuaskan, komunikasi aktif dan memahami
                  kebutuhan sistem koperasi. Sangat direkomendasikan!"
                </Text>
              </View>

              <TouchableOpacity
                style={styles.outlineBtnFull}
                activeOpacity={0.8}
                onPress={() =>
                  navigation?.navigate('DetailProyekSelesaiMahasiswa', {
                    project: {
                      title: 'Aplikasi Pendataan Panen Kopi\nBerbasis Web',
                      completedDate: '15 Okt 2024',
                    },
                  })
                }>
                <Image
                  source={require('../assets/Mahasiswa/info.png')}
                  style={styles.outlineAssetIcon}
                  resizeMode="contain"
                />
                <Text style={styles.outlineBtnText}>Detail Proyek</Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        {/* Card Riwayat 2 */}
        {historyOrders.length > 1 && (
          <View style={[styles.projectCard, styles.topBorderTeal]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.projectIconBox}>
                <Image
                  source={require('../assets/Mahasiswa/desain.png')}
                  style={styles.projectAssetIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.projectHeaderInfo}>
                <View style={styles.completedMetaRow}>
                  <View style={styles.pillCompleted}>
                    <Image
                      source={require('../assets/Mahasiswa/checkbox.png')}
                      style={styles.pillCompletedIcon}
                      resizeMode="contain"
                    />
                    <Text style={styles.pillCompletedText}>Selesai</Text>
                  </View>
                  <Text style={styles.completedDate}>28 Sep 2024</Text>
                </View>
                <Text style={styles.projectTitle}>
                  Branding & Desain Kemasan Produk UMKM Olahan Pisang
                </Text>
                <Text style={styles.clientName}>CV Siger Agro Mandiri</Text>
              </View>
            </View>

            <View style={styles.disbursedRow}>
              <View style={styles.pillDisbursed}>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.pillDisbursedIcon}
                  resizeMode="contain"
                />
                <Text style={styles.pillDisbursedText}>Dana Dicairkan</Text>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.pillDisbursedIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* Ulasan Klien */}
            <View style={styles.reviewBox}>
              <View style={styles.reviewHeaderRow}>
                <View style={styles.starsRow}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <Image
                      key={star}
                      source={require('../assets/Mahasiswa/star.png')}
                      style={styles.starAssetIcon}
                      resizeMode="contain"
                    />
                  ))}
                  <Text style={styles.ratingScore}>4.8</Text>
                </View>
                <Text style={styles.reviewLabel}>Ulasan Klien</Text>
              </View>
              <Text style={styles.reviewQuote}>
                "Hasil desain estetik dan siap cetak packaging. Sesuai standar
                industri kreatif."
              </Text>
            </View>

            <TouchableOpacity
              style={styles.outlineBtnFull}
              activeOpacity={0.8}
              onPress={() =>
                navigation?.navigate('DetailProyekSelesaiMahasiswa', {
                  project: {
                    title: 'Branding & Desain Kemasan Produk UMKM Olahan Pisang',
                    completedDate: '28 Sep 2024',
                  },
                })
              }>
              <Image
                source={require('../assets/Mahasiswa/info.png')}
                style={styles.outlineAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.outlineBtnText}>Detail Proyek</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ==================== CTA PROYEK BARU ==================== */}
        <View style={styles.ctaSection}>
          <View style={styles.compassCircle}>
            <Image
              source={require('../assets/Mahasiswa/compass.png')}
              style={styles.compassAssetIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.ctaTitle}>Siap Mengambil Proyek Baru?</Text>
          <Text style={styles.ctaDesc}>
            Banyak UMKM dan instansi Lampung sedang mencari keahlian teknologi
            dari mahasiswa Polinela.
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            activeOpacity={0.85}
            onPress={() => navigation?.navigate('LowonganMahasiswa')}>
            <Image
              source={require('../assets/Mahasiswa/ic-lowongan.png')}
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
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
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
    lineHeight: 18,
  },

  // SEGMENTED TABS
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#EBF4FA',
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#DCE9F5',
  },
  segmentTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 9,
    gap: 5,
  },
  segmentTabActive: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },
  segmentText: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#475569',
    textAlign: 'center',
  },
  segmentTextActive: {
    fontFamily: 'Inter-Bold',
    color: '#0F2942',
  },
  badgeNavy: {
    backgroundColor: '#15344E',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeNavyText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#FFFFFF',
  },
  badgeRedSoft: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeRedText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#DC2626',
  },
  badgeBlueSoft: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeBlueText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#2563EB',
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
    gap: 6,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#0D9488',
  },
  updateTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },

  // CARDS
  projectCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderTopWidth: 3,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  topBorderNavy: {
    borderTopColor: '#2563EB',
  },
  topBorderAmber: {
    borderTopColor: '#F59E0B',
  },
  topBorderTeal: {
    borderTopColor: '#14B8A6',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  projectIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectAssetIcon: {
    width: 20,
    height: 20,
    tintColor: '#15344E',
  },
  projectHeaderInfo: {
    flex: 1,
  },
  pillRunning: {
    alignSelf: 'flex-start',
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 4,
  },
  pillRunningText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#0F766E',
  },
  pillRevision: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 4,
  },
  pillRevisionIcon: {
    width: 11,
    height: 11,
    tintColor: '#B45309',
  },
  pillRevisionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#B45309',
  },
  projectTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
    lineHeight: 20,
  },
  clientName: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },

  // DEADLINE BOX
  deadlineBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  deadlineLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
  inlineIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  deadlineNormalIcon: {
    width: 13,
    height: 13,
    tintColor: '#0F2942',
  },
  deadlineDangerIcon: {
    width: 13,
    height: 13,
    tintColor: '#DC2626',
  },
  deadlineValueNormal: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F2942',
  },
  deadlineValueDanger: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#DC2626',
  },

  // CLIENT NOTE
  clientNoteBox: {
    backgroundColor: '#FEF2F2',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#FECACA',
    marginBottom: 12,
  },
  clientNoteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 4,
  },
  clientNoteIcon: {
    width: 13,
    height: 13,
    tintColor: '#B91C1C',
  },
  clientNoteTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#B91C1C',
  },
  clientNoteBody: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    lineHeight: 16,
  },

  // BUTTONS
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  outlineBtnHalf: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnFull: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#0F2942',
  },
  outlineBtnText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F2942',
  },
  primaryBtnHalf: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#15344E',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnFlex: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: '#15344E',
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  primaryBtnText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  chatSquareBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#EBF4FA',
    borderWidth: 1,
    borderColor: '#D6E6F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatSquareAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#15344E',
  },

  // RIWAYAT SECTION
  historySectionHeader: {
    marginTop: 6,
    marginBottom: 12,
  },
  historySubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  completedMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  pillCompleted: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  pillCompletedIcon: {
    width: 10,
    height: 10,
    tintColor: '#0F766E',
  },
  pillCompletedText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#0F766E',
  },
  completedDate: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  disbursedRow: {
    backgroundColor: '#F4F8FC',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  pillDisbursed: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  pillDisbursedIcon: {
    width: 10,
    height: 10,
    tintColor: '#0F766E',
  },
  pillDisbursedText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#0F766E',
  },
  reviewBox: {
    backgroundColor: '#EBF4FA',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  starAssetIcon: {
    width: 12,
    height: 12,
    tintColor: '#F59E0B',
  },
  ratingScore: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
    marginLeft: 4,
  },
  reviewLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
  reviewQuote: {
    fontFamily: 'Inter-Regular',
    fontStyle: 'italic',
    fontSize: 11,
    color: '#334155',
    lineHeight: 16,
  },

  // CTA SECTION
  ctaSection: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginTop: 4,
  },
  compassCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  compassAssetIcon: {
    width: 22,
    height: 22,
    tintColor: '#15344E',
  },
  ctaTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
    marginBottom: 4,
  },
  ctaDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 14,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#15344E',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  ctaAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  ctaButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: '#FFFFFF',
  },
  noDataBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  noDataText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  borderTopNone: {
    borderTopWidth: 0,
  },
});