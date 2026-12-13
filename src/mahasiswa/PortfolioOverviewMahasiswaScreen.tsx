import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
  ImageSourcePropType,
} from 'react-native';

type Props = {
  navigation?: any;
};

type PortfolioItem = {
  id: string;
  thumbnail: ImageSourcePropType;
  categoryLabel: string;
  categoryIcon: ImageSourcePropType;
  partnerBadge?: string;
  mediaBadge: string;
  mediaIcon: ImageSourcePropType;
  title: string;
  description: string;
  tags: string[];
};

const PORTFOLIO_LIST: PortfolioItem[] = [
  {
    id: '1',
    thumbnail: require('../assets/Mahasiswa/portfolio-smart-farming.png'),
    categoryLabel: 'IoT & Web',
    categoryIcon: require('../assets/Mahasiswa/leaf.png'),
    mediaBadge: '3 Media',
    mediaIcon: require('../assets/Mahasiswa/image-gallery.png'),
    title: 'Sistem Monitoring Smart Farming Polinela',
    description:
      'Platform telemetri hidroponik presisi berbasis IoT untuk greenhouse Kampus Polinela....',
    tags: ['React.js', 'Node.js', 'ESP32 Arduino', 'MQTT'],
  },
  {
    id: '2',
    thumbnail: require('../assets/Mahasiswa/portfolio-uiux-tani.png'),
    categoryLabel: 'Desain UI/UX',
    categoryIcon: require('../assets/Mahasiswa/desain.png'),
    partnerBadge: 'Mitra MBKM',
    mediaBadge: 'Video (0:45) + 4 Layar',
    mediaIcon: require('../assets/Mahasiswa/vidio.png'),
    title: 'Redesain UI/UX Marketplace Hasil Tani Lampung',
    description:
      'Riset pengguna dan prototipe mobile app berfokus pada kemudahan akses petani lokal',
    tags: ['Figma', 'Design System', 'User Testing', 'Prototyping'],
  },
  {
    id: '3',
    thumbnail: require('../assets/Mahasiswa/portfolio-rekam-medis.png'),
    categoryLabel: 'Mobile App',
    categoryIcon: require('../assets/Mahasiswa/phone.png'),
    partnerBadge: 'Proyek D3/D4 Veteriner',
    mediaBadge: 'APK v1.2 Build',
    mediaIcon: require('../assets/Mahasiswa/image-gallery.png'),
    title: 'Aplikasi Rekam Medis Hewan Klinik Polinela',
    description:
      'Aplikasi pencatatan rekam medis hewan terintegrasi barcode scan pasien, rekam...',
    tags: ['Flutter', 'Firebase Firestore', 'Cloud Messaging'],
  },
];

export default function PortfolioOverviewMahasiswaScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'all' | 'docs'>('all');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerLogoSquare}>
          <Image
            source={require('../assets/Mahasiswa/grad-cap.png')}
            style={styles.headerLogoAsset}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.topHeaderTitle}>Portfolio Overview</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.profileTopRow}>
            <View style={styles.avatarWrapper}>
              <Image
                source={require('../assets/kandidat/profile-rayhan.png')}
                style={styles.avatarImage}
                resizeMode="cover"
              />
              <View style={styles.avatarVerifiedDot}>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.avatarCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.profileMetaCol}>
              <Text style={styles.profileName}>Rayhan Pratama</Text>

              <View style={styles.verifiedGreenPill}>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.verifiedPillCheck}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedPillText}>Terverifikasi</Text>
              </View>

              <Text style={styles.majorText} numberOfLines={1}>
                D4 Manajemen Informatika • NPM
              </Text>

              <View style={styles.campusRow}>
                <Image
                  source={require('../assets/Mahasiswa/office.png')}
                  style={styles.campusAsset}
                  resizeMode="contain"
                />
                <Text style={styles.campusText} numberOfLines={1}>
                  Politeknik Negeri Lampung
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.shareCircleBtn}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Bagikan Portofolio',
                  'Tautan portofolio resmi Rayhan Pratama telah disalin.',
                )
              }>
              <Image
                source={require('../assets/Mahasiswa/share.png')}
                style={styles.shareAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.syncBar}>
            <Image
              source={require('../assets/Mahasiswa/tamengceklis.png')}
              style={styles.syncShieldAsset}
              resizeMode="contain"
            />
            <Text style={styles.syncText} numberOfLines={1}>
              Portofolio Resmi POLAR • Sinkronisasi SIAKAD-MBKM
            </Text>
          </View>

          <View style={styles.totalWorkBox}>
            <Text style={styles.totalWorkNumber}>6</Text>
            <Text style={styles.totalWorkLabel}>Total Karya</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.addPortfolioButton}
          activeOpacity={0.85}
          onPress={() => navigation?.navigate('TambahPortofolioMahasiswa')}>
          <Image
            source={require('../assets/Mahasiswa/plus-circle.png')}
            style={styles.addPortfolioAsset}
            resizeMode="contain"
          />
          <Text style={styles.addPortfolioText}>+ Tambah Portofolio</Text>
        </TouchableOpacity>

        <View style={styles.filterTabRow}>
          <TouchableOpacity
            style={[
              styles.filterTabPill,
              activeTab === 'all' && styles.filterTabPillActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setActiveTab('all')}>
            <Text
              style={[
                styles.filterTabText,
                activeTab === 'all' && styles.filterTabTextActive,
              ]}>
              Semua Karya
            </Text>
            <View
              style={[
                styles.filterCountBadge,
                activeTab === 'all' && styles.filterCountBadgeActive,
              ]}>
              <Text
                style={[
                  styles.filterCountText,
                  activeTab === 'all' && styles.filterCountTextActive,
                ]}>
                6
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterTabPill,
              activeTab === 'docs' && styles.filterTabPillActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setActiveTab('docs')}>
            <Text
              style={[
                styles.filterTabText,
                activeTab === 'docs' && styles.filterTabTextActive,
              ]}>
              Dokumen & Sertifikat
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cvCard}>
          <View style={styles.cvTopRow}>
            <View style={styles.cvDocIconBox}>
              <Image
                source={require('../assets/Mahasiswa/document.png')}
                style={styles.cvDocAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.cvTitle}>
                Curriculum Vitae (CV){'\n'}Terpadu
              </Text>
              <Text style={styles.cvSubtitle}>
                Dokumen terlampir otomatis untuk rekruter
              </Text>
            </View>

            <View style={styles.pdfSizePill}>
              <Text style={styles.pdfSizeText}>PDF • 1.4{'\n'}MB</Text>
            </View>
          </View>

          <View style={styles.cvFileBox}>
            <View style={styles.pdfRedSquare}>
              <Image
                source={require('../assets/Mahasiswa/document.png')}
                style={styles.pdfRedAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.cvFileName} numberOfLines={1}>
                Rayhan_Pratama_CV_2025.pdf
              </Text>
              <Text style={styles.cvFileMeta}>
                Update: 2 hari lalu • Versi{'\n'}Siap Magang Industri
              </Text>
            </View>

            <TouchableOpacity
              style={styles.cvOpenBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Pratinjau CV',
                  'Membuka dokumen Rayhan_Pratama_CV_2025.pdf',
                )
              }>
              <Image
                source={require('../assets/Mahasiswa/eye-open.png')}
                style={styles.cvOpenAsset}
                resizeMode="contain"
              />
              <Text style={styles.cvOpenText}>Buka</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cvSyncBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Perbarui CV',
                  'CV Terpadu berhasil disinkronkan dengan data portofolio terbaru.',
                )
              }>
              <Image
                source={require('../assets/Mahasiswa/refresh.png')}
                style={styles.cvSyncAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Daftar Karya & Portofolio</Text>

        {PORTFOLIO_LIST.map(item => (
          <View key={item.id} style={styles.portfolioCard}>
            <View style={styles.coverWrapper}>
              <Image
                source={item.thumbnail}
                style={styles.coverImage}
                resizeMode="cover"
              />

              <View style={styles.coverTopOverlay}>
                <View style={styles.categoryChip}>
                  <Image
                    source={item.categoryIcon}
                    style={styles.categoryChipAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.categoryChipText}>
                    {item.categoryLabel}
                  </Text>
                </View>

                {item.partnerBadge && (
                  <View style={styles.partnerMintChip}>
                    <Image
                      source={require('../assets/Mahasiswa/checkbox.png')}
                      style={styles.partnerMintCheck}
                      resizeMode="contain"
                    />
                    <Text style={styles.partnerMintText}>
                      {item.partnerBadge}
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.mediaCountPill}>
                <Image
                  source={item.mediaIcon}
                  style={styles.mediaCountAsset}
                  resizeMode="contain"
                />
                <Text style={styles.mediaCountText}>{item.mediaBadge}</Text>
              </View>
            </View>

            <View style={styles.portfolioBody}>
              <View style={styles.portfolioTitleRow}>
                <Text style={styles.portfolioTitle}>{item.title}</Text>
                <TouchableOpacity
                  style={styles.moreMenuBtn}
                  activeOpacity={0.7}
                  onPress={() =>
                    Alert.alert('Opsi Karya', `Kelola portofolio "${item.title}"`)
                  }>
                  <Text style={styles.moreMenuDots}>⋮</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.portfolioDesc} numberOfLines={2}>
                {item.description}
              </Text>

              <View style={styles.tagsWrap}>
                {item.tags.map((tag, index) => (
                  <View key={index} style={styles.techTagPill}>
                    <Text style={styles.techTagText}>{tag}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.cardActionRow}>
                <TouchableOpacity
                  style={styles.editBtn}
                  activeOpacity={0.8}
                  onPress={() =>
                    navigation?.navigate('EditPortofolioMahasiswa', {
                      portfolioId: item.id,
                      title: item.title,
                    })
                  }>
                  <Image
                    source={require('../assets/Mahasiswa/edit-doc.png')}
                    style={styles.editBtnAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.editBtnText}>Edit Portofolio</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.detailBtn}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation?.navigate('DetailPortofolioMahasiswa', {
                      portfolioId: item.id,
                      title: item.title,
                    })
                  }>
                  <Image
                    source={require('../assets/Mahasiswa/external-link.png')}
                    style={styles.detailBtnAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.detailBtnText}>Lihat Detail</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  headerLogoSquare: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerLogoAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },

  profileCard: {
    backgroundColor: '#EEF5FC',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#DCE9F7',
    marginBottom: 14,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  avatarWrapper: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 27,
    backgroundColor: '#CBD5E1',
  },
  avatarVerifiedDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCheckAsset: {
    width: 9,
    height: 9,
    tintColor: '#FFFFFF',
  },
  profileMetaCol: {
    flex: 1,
  },
  profileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0A2942',
    marginBottom: 4,
  },
  verifiedGreenPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
    gap: 4,
    marginBottom: 5,
  },
  verifiedPillCheck: {
    width: 10,
    height: 10,
    tintColor: '#064E3B',
  },
  verifiedPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#064E3B',
  },
  majorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    marginBottom: 3,
  },
  campusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  campusAsset: {
    width: 12,
    height: 12,
    tintColor: '#286184',
  },
  campusText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#286184',
    flexShrink: 1,
  },
  shareCircleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E1EDF9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareAsset: {
    width: 15,
    height: 15,
    tintColor: '#0A2942',
  },

  syncBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 6,
    marginBottom: 12,
  },
  syncShieldAsset: {
    width: 13,
    height: 13,
    tintColor: '#286184',
  },
  syncText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#1E293B',
    flex: 1,
  },

  totalWorkBox: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
    alignItems: 'center',
    minWidth: 96,
  },
  totalWorkNumber: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#0A2942',
  },
  totalWorkLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 1,
  },

  addPortfolioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 13,
    paddingVertical: 13,
    gap: 8,
    marginBottom: 14,
  },
  addPortfolioAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  addPortfolioText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },

  filterTabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  filterTabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  filterTabPillActive: {
    backgroundColor: '#E8F1FA',
    borderColor: '#C5DCF2',
  },
  filterTabText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#475569',
  },
  filterTabTextActive: {
    color: '#0A2942',
  },
  filterCountBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 8,
  },
  filterCountBadgeActive: {
    backgroundColor: '#FFFFFF',
  },
  filterCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#64748B',
  },
  filterCountTextActive: {
    color: '#0A2942',
  },

  cvCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  cvTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12,
  },
  cvDocIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cvDocAsset: {
    width: 17,
    height: 17,
    tintColor: '#286184',
  },
  cvTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
    lineHeight: 18,
  },
  cvSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 15,
  },
  pdfSizePill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pdfSizeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    color: '#286184',
    textAlign: 'center',
    lineHeight: 12.5,
  },

  cvFileBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    gap: 8,
  },
  pdfRedSquare: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdfRedAsset: {
    width: 15,
    height: 15,
    tintColor: '#DC2626',
  },
  cvFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
  },
  cvFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 9.5,
    color: '#64748B',
    marginTop: 1,
    lineHeight: 13,
  },
  cvOpenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2EDF7',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  cvOpenAsset: {
    width: 12,
    height: 12,
    tintColor: '#0A2942',
  },
  cvOpenText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    color: '#0A2942',
  },
  cvSyncBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cvSyncAsset: {
    width: 13,
    height: 13,
    tintColor: '#475569',
  },

  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
    marginBottom: 14,
  },

  portfolioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 16,
  },
  coverWrapper: {
    width: '100%',
    height: 156,
    backgroundColor: '#E2E8F0',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverTopOverlay: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  },
  categoryChipAsset: {
    width: 12,
    height: 12,
    tintColor: '#0A2942',
  },
  categoryChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0F172A',
  },
  partnerMintChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  partnerMintCheck: {
    width: 10,
    height: 10,
    tintColor: '#064E3B',
  },
  partnerMintText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#064E3B',
  },
  mediaCountPill: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 5,
  },
  mediaCountAsset: {
    width: 11,
    height: 11,
    tintColor: '#FFFFFF',
  },
  mediaCountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#FFFFFF',
  },

  portfolioBody: {
    padding: 14,
  },
  portfolioTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 6,
  },
  portfolioTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
    lineHeight: 20.5,
    flex: 1,
  },
  moreMenuBtn: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  moreMenuDots: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#64748B',
  },
  portfolioDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 17,
    marginBottom: 10,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  techTagPill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 7,
  },
  techTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#1D4E6E',
  },

  cardActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  editBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    paddingVertical: 10,
    gap: 6,
  },
  editBtnAsset: {
    width: 13,
    height: 13,
    tintColor: '#0F172A',
  },
  editBtnText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F172A',
  },
  detailBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 11,
    paddingVertical: 10,
    gap: 6,
  },
  detailBtnAsset: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  detailBtnText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#FFFFFF',
  },
});