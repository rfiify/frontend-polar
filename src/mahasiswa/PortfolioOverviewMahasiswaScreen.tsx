import React, { useEffect, useState } from 'react';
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
import { profileApi } from '../services/profile.api';

export const PORTFOLIO_OVERVIEW_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  profileAvatar: require('../assets/kandidat/profile-rayhan.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  office: require('../assets/Mahasiswa/office.png'),
  share: require('../assets/Mahasiswa/share.png'),
  tamengCeklis: require('../assets/Mahasiswa/tamengceklis.png'),
  plusCircle: require('../assets/Mahasiswa/plus-circle.png'),
  document: require('../assets/Mahasiswa/document.png'),
  eyeOpen: require('../assets/Mahasiswa/eye-open.png'),
  refresh: require('../assets/Mahasiswa/refresh.png'),
  leaf: require('../assets/Mahasiswa/leaf.png'),
  imageGallery: require('../assets/Mahasiswa/image-gallery.png'),
  desain: require('../assets/Mahasiswa/desain.png'),
  vidio: require('../assets/Mahasiswa/vidio.png'),
  phone: require('../assets/Mahasiswa/phone.png'),
  editDoc: require('../assets/Mahasiswa/edit-doc.png'),
  externalLink: require('../assets/Mahasiswa/external-link.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

type PortfolioItem = {
  id: string;
  raw?: any;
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

const THUMB_POOL = [
  require('../assets/Mahasiswa/portfolio-smart-farming.png'),
  require('../assets/Mahasiswa/portfolio-uiux-tani.png'),
  require('../assets/Mahasiswa/portfolio-rekam-medis.png'),
];

export default function PortfolioOverviewMahasiswaScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'all' | 'docs'>('all');
  const [student, setStudent] = useState<any>(null);
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadAll = () => {
      profileApi
        .getStudentProfile()
        .then((res: any) => {
          if (mounted && res?.data) setStudent(res.data);
        })
        .catch(() => {});
      profileApi
        .getStudentPortfolios()
        .then((res: any) => {
          if (!mounted) return;
          const rows = Array.isArray(res?.data) ? res.data : [];
          setPortfolios(
            rows.map((p: any, idx: number): PortfolioItem => ({
              id: String(p.id_portfolio || p.id || idx),
              raw: p,
              thumbnail: THUMB_POOL[idx % THUMB_POOL.length],
              categoryLabel: String(p.category || 'Web & Mobile'),
              categoryIcon: PORTFOLIO_OVERVIEW_ASSETS.leaf,
              partnerBadge: p.client_name ? String(p.client_name) : undefined,
              mediaBadge: String(p.publication_status || 'PUBLISHED'),
              mediaIcon: PORTFOLIO_OVERVIEW_ASSETS.imageGallery,
              title: String(p.title || 'Karya Portofolio'),
              description: String(p.summary || 'Tidak ada ringkasan proyek.'),
              tags: p.tech_stack
                ? String(p.tech_stack)
                    .split(',')
                    .map((t: string) => t.trim())
                    .filter(Boolean)
                : ['POLAR'],
            })),
          );
        })
        .catch(() => {});
      profileApi
        .getStudentDocuments()
        .then((res: any) => {
          if (mounted && Array.isArray(res?.data)) setDocuments(res.data);
        })
        .catch(() => {});
    };
    loadAll();
    const unsub = navigation?.addListener?.('focus', loadAll);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const studentName = student?.name || 'Mahasiswa POLAR';
  const studentMajor = student?.study_program || student?.major || 'Polinela';
  const studentNpm = student?.npm || '-';
  const cvFilename = student?.cv_url
    ? String(student.cv_url).split('/').pop()
    : 'Belum ada CV terunggah';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F9FC" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={PORTFOLIO_OVERVIEW_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text style={styles.topHeaderTitle}>Portofolio dan Karya Saya</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTopRow}>
            <View style={styles.avatarWrapper}>
              <Image
                source={PORTFOLIO_OVERVIEW_ASSETS.profileAvatar}
                style={styles.avatarImage}
                resizeMode="cover"
              />
              <View style={styles.avatarVerifiedDot}>
                <Image
                  source={PORTFOLIO_OVERVIEW_ASSETS.checkbox}
                  style={styles.avatarCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.profileMetaCol}>
              <Text style={styles.profileName}>{studentName}</Text>

              <View style={styles.verifiedGreenPill}>
                <Image
                  source={PORTFOLIO_OVERVIEW_ASSETS.checkbox}
                  style={styles.verifiedPillCheck}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedPillText}>Terverifikasi</Text>
              </View>

              <Text style={styles.majorText} numberOfLines={1}>
                {studentMajor} • NPM {studentNpm}
              </Text>

              <View style={styles.campusRow}>
                <Image
                  source={PORTFOLIO_OVERVIEW_ASSETS.office}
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
              onPress={() => navigation?.navigate('BagikanPortofolioMahasiswa')}>
              <Image
                source={PORTFOLIO_OVERVIEW_ASSETS.share}
                style={styles.shareAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.syncBar}>
            <Image
              source={PORTFOLIO_OVERVIEW_ASSETS.tamengCeklis}
              style={styles.syncShieldAsset}
              resizeMode="contain"
            />
            <Text style={styles.syncText} numberOfLines={1}>
              Portofolio Resmi POLAR • Sinkronisasi SIAKAD-MBKM
            </Text>
          </View>

          <View style={styles.totalWorkBox}>
            <Text style={styles.totalWorkNumber}>{portfolios.length}</Text>
            <Text style={styles.totalWorkLabel}>Total Karya</Text>
          </View>
        </View>

        {/* Add Portfolio Button */}
        <TouchableOpacity
          style={styles.addPortfolioButton}
          activeOpacity={0.85}
          onPress={() => navigation?.navigate('TambahPortofolioMahasiswa')}>
          <Image
            source={PORTFOLIO_OVERVIEW_ASSETS.plusCircle}
            style={styles.addPortfolioAsset}
            resizeMode="contain"
          />
          <Text style={styles.addPortfolioText}>+ Tambah Portofolio</Text>
        </TouchableOpacity>

        {/* Filter Tabs */}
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
                {portfolios.length}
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

        {/* Integrated CV Card */}
        <View style={styles.cvCard}>
          <View style={styles.cvTopRow}>
            <View style={styles.cvDocIconBox}>
              <Image
                source={PORTFOLIO_OVERVIEW_ASSETS.document}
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
                source={PORTFOLIO_OVERVIEW_ASSETS.document}
                style={styles.pdfRedAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.cvFileName} numberOfLines={1}>
                {cvFilename}
              </Text>
              <Text style={styles.cvFileMeta}>
                Dokumen CV Mahasiswa • POLAR
              </Text>
            </View>

            <TouchableOpacity
              style={styles.cvOpenBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Pratinjau CV',
                  student?.cv_url
                    ? `Berkas CV tersimpan: ${cvFilename}`
                    : 'Belum ada CV terunggah. Unggah CV melalui menu Informasi Pribadi & Akademik.',
                )
              }>
              <Image
                source={PORTFOLIO_OVERVIEW_ASSETS.eyeOpen}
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
                source={PORTFOLIO_OVERVIEW_ASSETS.refresh}
                style={styles.cvSyncAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Portfolio List Section */}
        <Text style={styles.sectionHeading}>
          {activeTab === 'docs'
            ? 'Dokumen & Sertifikat'
            : 'Daftar Karya & Portofolio'}
        </Text>

        {activeTab === 'docs' ? (
          documents.length === 0 ? (
            <View style={styles.portfolioCard}>
              <View style={{ padding: 20 }}>
                <Text style={styles.portfolioDesc}>
                  Belum ada dokumen atau sertifikat tambahan di database.
                </Text>
              </View>
            </View>
          ) : (
            documents.map((doc: any, idx: number) => (
              <View
                key={String(doc.id_student_document || idx)}
                style={styles.portfolioCard}>
                <View style={{ padding: 16 }}>
                  <Text style={styles.portfolioDesc}>
                    {doc.document_type || 'DOKUMEN'} • {doc.file_name}
                  </Text>
                  <Text style={styles.cvFileMeta}>
                    Status: {doc.verification_status || 'VERIFIED'}
                  </Text>
                </View>
              </View>
            ))
          )
        ) : portfolios.length === 0 ? (
          <View style={styles.portfolioCard}>
            <View style={{ padding: 20 }}>
              <Text style={styles.portfolioDesc}>
                Belum ada portofolio. Ketuk "+ Tambah Portofolio" untuk menambahkan karya pertamamu.
              </Text>
            </View>
          </View>
        ) : (
          portfolios.map(item => (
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
                      source={PORTFOLIO_OVERVIEW_ASSETS.checkbox}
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
                      portfolio: item.raw,
                      title: item.title,
                    })
                  }>
                  <Image
                    source={PORTFOLIO_OVERVIEW_ASSETS.editDoc}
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
                      portfolio: item.raw,
                      title: item.title,
                    })
                  }>
                  <Image
                    source={PORTFOLIO_OVERVIEW_ASSETS.externalLink}
                    style={styles.detailBtnAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.detailBtnText}>Lihat Detail</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9FC',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 13,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 12,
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
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },

  profileCard: {
    backgroundColor: '#EAF2FC',
    borderRadius: 22,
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
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
    backgroundColor: '#CBD5E1',
  },
  avatarVerifiedDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCheckAsset: {
    width: 11,
    height: 11,
    tintColor: '#FFFFFF',
  },
  profileMetaCol: {
    flex: 1,
  },
  profileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    fontWeight: '800',
    color: '#06263D',
    marginBottom: 5,
  },
  verifiedGreenPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 10,
    paddingVertical: 3.5,
    borderRadius: 12,
    gap: 5,
    marginBottom: 6,
  },
  verifiedPillCheck: {
    width: 11,
    height: 11,
    tintColor: '#064E3B',
  },
  verifiedPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#064E3B',
  },
  majorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    marginBottom: 4,
  },
  campusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  campusAsset: {
    width: 14,
    height: 14,
    tintColor: '#1D70B8',
  },
  campusText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1D70B8',
    flexShrink: 1,
  },
  shareCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareAsset: {
    width: 17,
    height: 17,
    tintColor: '#06263D',
  },

  syncBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 7,
    marginBottom: 14,
  },
  syncShieldAsset: {
    width: 15,
    height: 15,
    tintColor: '#1D70B8',
  },
  syncText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },

  totalWorkBox: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 22,
    paddingVertical: 12,
    alignItems: 'center',
    minWidth: 112,
  },
  totalWorkNumber: {
    fontFamily: 'Inter-Bold',
    fontSize: 21,
    fontWeight: '800',
    color: '#06263D',
  },
  totalWorkLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },

  addPortfolioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 15,
    height: 52,
    gap: 9,
    marginBottom: 14,
  },
  addPortfolioAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  addPortfolioText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  filterTabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  filterTabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF1F7',
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 8,
  },
  filterTabPillActive: {
    backgroundColor: '#E4EDF6',
  },
  filterTabText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  filterTabTextActive: {
    color: '#06263D',
  },
  filterCountBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 9,
  },
  filterCountBadgeActive: {
    backgroundColor: '#FFFFFF',
  },
  filterCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#06263D',
  },
  filterCountTextActive: {
    color: '#06263D',
  },

  cvCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginBottom: 20,
  },
  cvTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 13,
  },
  cvDocIconBox: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cvDocAsset: {
    width: 18,
    height: 18,
    tintColor: '#1D70B8',
  },
  cvTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 20,
  },
  cvSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 16.5,
  },
  pdfSizePill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
  },
  pdfSizeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#1D70B8',
    textAlign: 'center',
    lineHeight: 14,
  },

  cvFileBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    padding: 11,
    gap: 9,
  },
  pdfRedSquare: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdfRedAsset: {
    width: 16,
    height: 16,
    tintColor: '#DC2626',
  },
  cvFileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  cvFileMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 15,
  },
  cvOpenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 5,
  },
  cvOpenAsset: {
    width: 13,
    height: 13,
    tintColor: '#06263D',
  },
  cvOpenText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#06263D',
  },
  cvSyncBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cvSyncAsset: {
    width: 14,
    height: 14,
    tintColor: '#475569',
  },

  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 14,
  },

  portfolioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    overflow: 'hidden',
    marginBottom: 16,
  },
  coverWrapper: {
    width: '100%',
    height: 175,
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
    gap: 7,
    flexWrap: 'wrap',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
  },
  categoryChipAsset: {
    width: 13,
    height: 13,
    tintColor: '#1D70B8',
  },
  categoryChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0F172A',
  },
  partnerMintChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 4,
  },
  partnerMintCheck: {
    width: 11,
    height: 11,
    tintColor: '#064E3B',
  },
  partnerMintText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: '#064E3B',
  },
  mediaCountPill: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.76)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9,
    gap: 5,
  },
  mediaCountAsset: {
    width: 12,
    height: 12,
    tintColor: '#FFFFFF',
  },
  mediaCountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  portfolioBody: {
    padding: 15,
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
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 22.5,
    flex: 1,
  },
  moreMenuBtn: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  moreMenuDots: {
    fontFamily: 'Inter-Bold',
    fontSize: 17,
    color: '#475569',
  },
  portfolioDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
    lineHeight: 18.5,
    marginBottom: 12,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 14,
  },
  techTagPill: {
    backgroundColor: '#EBF3FA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  techTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '600',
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
    backgroundColor: '#EBF2FA',
    borderRadius: 12,
    height: 44,
    gap: 6,
  },
  editBtnAsset: {
    width: 14,
    height: 14,
    tintColor: '#06263D',
  },
  editBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#06263D',
  },
  detailBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 12,
    height: 44,
    gap: 6,
  },
  detailBtnAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  detailBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});