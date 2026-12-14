import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
  Linking,
} from 'react-native';

export const DETAIL_PROYEK_SELESAI_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  clientAvatar: require('../assets/kandidat/profile-rayhan.png'),
  calendar: require('../assets/Mahasiswa/calendar.png'),
  chat: require('../assets/Mahasiswa/chat.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  pdf: require('../assets/Mahasiswa/pdf.png'),
  folder: require('../assets/Mahasiswa/folder.png'),
  download: require('../assets/Mahasiswa/download.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

const MILESTONE_HISTORY = [
  {
    id: '1',
    title: 'M1: Wireframe UI/UX & Flow K',
    price: 'Rp 150rb',
    date: 'Selesai 12 Okt 2024',
  },
  {
    id: '2',
    title: 'M2: Setup Frontend Next.js &',
    price: 'Rp 200rb',
    date: 'Selesai 20 Okt 2024',
  },
  {
    id: '3',
    title: 'M3: Katalog Produk & Checko',
    price: 'Rp 350rb',
    date: 'Selesai 28 Okt 2024',
  },
  {
    id: '4',
    title: 'M4: Handover, Final Testing &',
    price: 'Rp 150rb',
    date: 'Selesai 04 Nov 2024',
  },
];

export default function DetailProyekSelesaiMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [isFeatured, setIsFeatured] = useState(false);

  const project = route?.params?.project || {
    title: 'Aplikasi Pendataan Panen Kopi Berbasis Web',
    completedDate: '15 Okt 2024',
  };

  const handleToggleFeatured = () => {
    setIsFeatured(prev => !prev);
    Alert.alert(
      !isFeatured ? 'Portofolio Unggulan' : 'Dihapus dari Unggulan',
      !isFeatured
        ? 'Proyek ini berhasil ditambahkan ke daftar Portofolio Unggulan di profilmu!'
        : 'Proyek dihapus dari daftar Portofolio Unggulan.',
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.navigate('ProyekMahasiswa')}>
          <Image
            source={DETAIL_PROYEK_SELESAI_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Detail Proyek Selesai</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* ==================== HEADER INFO PROYEK SELESAI ==================== */}
        <View style={styles.headerInfoSection}>
          <View style={styles.statusDateRow}>
            <View style={styles.completedPill}>
              <View style={styles.completedCheckCircle}>
                <Image
                  source={DETAIL_PROYEK_SELESAI_ASSETS.checkbox}
                  style={styles.completedCheckAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.completedPillText}>Proyek Selesai</Text>
            </View>

            <View style={styles.completedDateRow}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.calendar}
                style={styles.completedDateAsset}
                resizeMode="contain"
              />
              <Text style={styles.completedDateText}>
                {project.completedDate || '15 Okt 2024'}
              </Text>
            </View>
          </View>

          <Text style={styles.projectTitle}>
            {project.title || 'Aplikasi Pendataan Panen Kopi Berbasis Web'}
          </Text>
        </View>

        {/* ==================== CARD 1: ULASAN & TESTIMONI KLIEN ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleLeft}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.chat}
                style={styles.sectionHeaderAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.sectionHeaderTitle}>
                Ulasan & Testimoni Klien
              </Text>
            </View>

            <View style={styles.ratingScorePill}>
              <Text style={styles.ratingScoreText}>★ 5.0</Text>
            </View>
          </View>

          {/* Box Testimoni Klien */}
          <View style={styles.testimonialInnerBox}>
            <View style={styles.clientRow}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.clientAvatar}
                style={styles.clientAvatar}
                resizeMode="cover"
              />
              <View style={styles.clientMeta}>
                <Text style={styles.clientName}>Hendra Wijaya</Text>
                <Text style={styles.clientRole}>
                  Direktur Operasional CV Agro Lampung Mandiri
                </Text>
              </View>
            </View>

            {/* Bintang + Label Sempurna */}
            <View style={styles.starsRow}>
              <Text style={styles.starsText}>★★★★★</Text>
              <Text style={styles.perfectText}>Sempurna (5/5)</Text>
            </View>

            {/* Kutipan Ulasan */}
            <Text style={styles.quoteText}>
              “Pengerjaan sangat profesional, responsif terhadap revisi, dan
              hasil implementasi mobile catalog melebihi ekspektasi kami. Sangat
              merekomendasikan mahasiswa Polinela untuk digitalisasi UMKM
              daerah!”
            </Text>

            {/* 3 Kotak Skor Metrik */}
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Kualitas Kode</Text>
                <Text style={styles.metricScore}>5.0 ★</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Komunikasi</Text>
                <Text style={styles.metricScore}>5.0 ★</Text>
              </View>

              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>Tepat Waktu</Text>
                <Text style={styles.metricScore}>5.0 ★</Text>
              </View>
            </View>
          </View>

          {/* Banner Ulasan Balik */}
          <View style={styles.feedbackBanner}>
            <View style={styles.feedbackBadgeCircle}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.checkbox}
                style={styles.feedbackBadgeAsset}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.feedbackText}>
              Anda telah memberikan ulasan balik untuk klien ini{' '}
              <Text style={styles.feedbackBold}>★ 5.0 (Klien Teladan)</Text>
            </Text>
          </View>
        </View>

        {/* ==================== CARD 2: RIWAYAT MILESTONE ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleLeft}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.checkbox}
                style={styles.sectionHeaderAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.sectionHeaderTitle}>Riwayat Milestone</Text>
            </View>
            <Text style={styles.milestoneCountText}>4 / 4 Tuntas</Text>
          </View>

          {MILESTONE_HISTORY.map((item, idx) => (
            <View
              key={item.id}
              style={[
                styles.milestoneItemBox,
                idx === MILESTONE_HISTORY.length - 1 && { marginBottom: 0 },
              ]}>
              <View style={styles.milestoneCheckCircle}>
                <Image
                  source={DETAIL_PROYEK_SELESAI_ASSETS.checkbox}
                  style={styles.milestoneCheckAsset}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.milestoneMeta}>
                <View style={styles.milestoneTitleRow}>
                  <Text style={styles.milestoneTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.milestonePrice}>{item.price}</Text>
                </View>

                <Text style={styles.milestoneSubRow}>
                  {item.date} •{' '}
                  <Text style={styles.approvedText}>Disetujui</Text>
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* ==================== CARD 3: ASET & BERKAS SERAH TERIMA ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleLeft}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.folder}
                style={styles.sectionHeaderAssetIcon}
                resizeMode="contain"
              />
              <Text style={styles.sectionHeaderTitle}>
                Aset & Berkas Serah Terima
              </Text>
            </View>
            <Text style={styles.verifiedTagText}>Telah Diverifikasi</Text>
          </View>

          {/* Item 1: Live Production URL */}
          <TouchableOpacity
            style={styles.assetRowBox}
            activeOpacity={0.8}
            onPress={() =>
              Linking.openURL('https://kopi-robusta-lampung.com')
            }>
            <View style={styles.assetIconCircle}>
              <Text style={styles.assetBadgeLabel}>WEB</Text>
            </View>
            <View style={styles.assetMeta}>
              <Text style={styles.assetTitle}>Live Production URL</Text>
              <Text style={styles.assetMonoText} numberOfLines={1}>
                kopi-robusta-lampung.com
              </Text>
            </View>
            <Text style={styles.assetActionIcon}>↗</Text>
          </TouchableOpacity>

          {/* Item 2: GitHub Repository (Archived) */}
          <TouchableOpacity
            style={styles.assetRowBox}
            activeOpacity={0.8}
            onPress={() =>
              Linking.openURL(
                'https://github.com/polinela-work/agro-lampung-katalog',
              )
            }>
            <View style={styles.assetIconCircle}>
              <Text style={styles.assetCodeText}>{'<>'}</Text>
            </View>
            <View style={styles.assetMeta}>
              <Text style={styles.assetTitle}>
                GitHub Repository (Archived)
              </Text>
              <Text style={styles.assetMonoText} numberOfLines={1}>
                polinela-work/agro-lampung-katalog
              </Text>
            </View>
            <Text style={styles.assetActionIcon}>↗</Text>
          </TouchableOpacity>

          {/* Item 3: Handover_Final_Dokumentasi.pdf */}
          <TouchableOpacity
            style={styles.assetRowBox}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Unduh Berkas',
                'Mengunduh Handover_Final_Dokumentasi.pdf',
              )
            }>
            <View style={styles.assetIconPdf}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.pdf}
                style={styles.assetFileImg}
                resizeMode="contain"
              />
            </View>
            <View style={styles.assetMeta}>
              <Text style={styles.assetTitle} numberOfLines={1}>
                Handover_Final_Dokumentasi.pdf
              </Text>
              <Text style={styles.assetSubDetail}>
                Dokumen Panduan CMS • 4.2 MB
              </Text>
            </View>
            <Image
              source={DETAIL_PROYEK_SELESAI_ASSETS.download}
              style={styles.assetDownloadImg}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* Item 4: Release_v1.0_Final.zip */}
          <TouchableOpacity
            style={[styles.assetRowBox, { marginBottom: 0 }]}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert('Unduh Berkas', 'Mengunduh Release_v1.0_Final.zip')
            }>
            <View style={styles.assetIconZip}>
              <Image
                source={DETAIL_PROYEK_SELESAI_ASSETS.folder}
                style={styles.assetZipImg}
                resizeMode="contain"
              />
            </View>
            <View style={styles.assetMeta}>
              <Text style={styles.assetTitle} numberOfLines={1}>
                Release_v1.0_Final.zip
              </Text>
              <Text style={styles.assetSubDetail}>
                Source Bundle & Assets • 24.5 MB
              </Text>
            </View>
            <Image
              source={DETAIL_PROYEK_SELESAI_ASSETS.download}
              style={styles.assetDownloadImg}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ==================== BOTTOM BAR ==================== */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.portfolioButton,
            isFeatured && styles.portfolioButtonActive,
          ]}
          activeOpacity={0.85}
          onPress={handleToggleFeatured}>
          <Text style={styles.portfolioStarIcon}>★</Text>
          <Text style={styles.portfolioButtonText}>
            {isFeatured
              ? 'Terpasang di Portofolio Unggulan'
              : 'Jadikan Portofolio Unggulan'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // TOP BAR
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 20,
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
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  // HEADER INFO
  headerInfoSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  statusDateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  completedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#06263D',
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 7,
  },
  completedCheckCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#99F6E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedCheckAsset: {
    width: 9,
    height: 9,
    tintColor: '#06263D',
  },
  completedPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#FFFFFF',
  },
  completedDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  completedDateAsset: {
    width: 14,
    height: 14,
    tintColor: '#475569',
  },
  completedDateText: {
    fontFamily: 'Inter-Medium',
    fontSize: 13,
    color: '#475569',
  },
  projectTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 21,
    color: '#0F172A',
    lineHeight: 28,
  },

  // CARD SECTION
  cardSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
  },
  sectionTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  sectionHeaderAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#1D4E6E',
  },
  sectionHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },

  // ULASAN & TESTIMONI
  ratingScorePill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 12,
  },
  ratingScoreText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#D97706',
  },
  testimonialInnerBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    marginBottom: 11,
  },
  clientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 11,
  },
  clientAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#CBD5E1',
  },
  clientMeta: {
    flex: 1,
  },
  clientName: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
  },
  clientRole: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 17.5,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 9,
  },
  starsText: {
    fontSize: 15,
    color: '#F59E0B',
  },
  perfectText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#64748B',
  },
  quoteText: {
    fontFamily: 'Inter-Regular',
    fontStyle: 'italic',
    fontSize: 14,
    color: '#1E293B',
    lineHeight: 21,
    marginBottom: 13,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 9,
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 4,
    textAlign: 'center',
  },
  metricScore: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF5FC',
    borderRadius: 13,
    padding: 13,
    borderWidth: 1,
    borderColor: '#DCE9F5',
    gap: 10,
  },
  feedbackBadgeCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackBadgeAsset: {
    width: 12,
    height: 12,
    tintColor: '#1D4E6E',
  },
  feedbackText: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
  },
  feedbackBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },

  // RIWAYAT MILESTONE
  milestoneCountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#286184',
  },
  milestoneItemBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 13,
    padding: 13,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    gap: 12,
  },
  milestoneCheckCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  milestoneCheckAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  milestoneMeta: {
    flex: 1,
  },
  milestoneTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  milestoneTitle: {
    flex: 1,
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  milestonePrice: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
  },
  milestoneSubRow: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 3,
  },
  approvedText: {
    fontFamily: 'Inter-SemiBold',
    color: '#286184',
  },

  // ASET & BERKAS SERAH TERIMA
  verifiedTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#286184',
  },
  assetRowBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 13,
    padding: 13,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    gap: 12,
  },
  assetIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  assetBadgeLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#06263D',
  },
  assetIconPdf: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  assetFileImg: {
    width: 20,
    height: 20,
    tintColor: '#DC2626',
  },
  assetIconZip: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  assetZipImg: {
    width: 20,
    height: 20,
    tintColor: '#D97706',
  },
  assetCodeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#06263D',
  },
  assetMeta: {
    flex: 1,
  },
  assetTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  assetMonoText: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 12,
    color: '#286184',
    marginTop: 2,
  },
  assetSubDetail: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },
  assetActionIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 17,
    color: '#286184',
  },
  assetDownloadImg: {
    width: 18,
    height: 18,
    tintColor: '#286184',
  },

  // BOTTOM BAR
  bottomBar: {
    backgroundColor: '#F4F8FC',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: '#E8EFF6',
  },
  portfolioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 13,
    paddingVertical: 15,
    gap: 8,
  },
  portfolioButtonActive: {
    backgroundColor: '#0F4C5C',
  },
  portfolioStarIcon: {
    fontSize: 16,
    color: '#81E6D9',
  },
  portfolioButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15,
    color: '#FFFFFF',
  },
});