import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
} from 'react-native';

type Props = {
  navigation?: any;
  route?: any;
};

type SummaryChecklistItem = {
  id: string;
  label: string;
  meta: string;
};

export default function StatusPengajuanPortofolioMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const params = route?.params || {};
  const mode: 'add' | 'edit' = params.mode === 'add' ? 'add' : 'edit';
  const projectTitle: string =
    params.title || 'Sistem Monitoring IoT Smart Greenhouse Polinela';
  const roleTitle: string =
    params.role || 'Lead Frontend Developer & IoT Integrator';
  const categoryBadge: string = (
    params.category || 'IOT & WEB APPLICATION'
  ).toUpperCase();
  const charCount: number =
    typeof params.charCount === 'number' ? params.charCount : 238;

  const isAddMode = mode === 'add';

  const headingTitle = isAddMode
    ? 'Portofolio Berhasil\nDitambahkan!'
    : 'Portofolio Berhasil\nDiperbarui!';

  const headingSubtitle = isAddMode
    ? 'Data karya baru dan berkas pendukung Anda telah berhasil disimpan dan disinkronkan ke profil resmi POLAR Politeknik Negeri Lampung.'
    : 'Perubahan data karya dan berkas pendukung Anda telah berhasil disimpan dan disinkronkan ke profil resmi POLAR Politeknik Negeri Lampung.';

  const checklistItems: SummaryChecklistItem[] = [
    {
      id: 'media',
      label: '3 Media Visual Terlampir (Foto & Video)',
      meta: 'JPG/MP4',
    },
    {
      id: 'cv',
      label: 'CV_Rayhan_Pratama_Fullstack_2025.pdf',
      meta: '1.4 MB',
    },
    {
      id: 'links',
      label: 'GitHub Repo, Live Demo Web, & Arsip ZIP',
      meta: '3 Tautan',
    },
    {
      id: 'detail',
      label: 'Rincian & Metrik Peran Lengkap',
      meta: `${charCount} Karakter`,
    },
  ];

  const handleBackToBeranda = () => {
    navigation?.reset({
      index: 0,
      routes: [{ name: 'BerandaMahasiswa' }],
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
          <Image
            source={require('../assets/Mahasiswa/ic-back.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Status Pengajuan</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Hero Status */}
        <View style={styles.heroBanner}>
          <View style={styles.haloOuter}>
            <View style={styles.haloInner}>
              <Image
                source={require('../assets/Mahasiswa/shield-check.png')}
                style={styles.heroCheckAsset}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.indicatorPill}>
            <View style={styles.indicatorDot} />
          </View>

          <Text style={styles.heroTitle}>{headingTitle}</Text>
          <Text style={styles.heroDesc}>{headingSubtitle}</Text>
        </View>

        {/* Saved Data Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTopRow}>
            <Text style={styles.summaryTopLabel}>DATA TERBARU TERSIMPAN</Text>

            <View style={styles.activePublicPill}>
              <View style={styles.activePublicDot} />
              <Text style={styles.activePublicText}>Aktif & Publik</Text>
            </View>
          </View>

          {/* Project Preview */}
          <View style={styles.projectPreviewBox}>
            <Image
              source={require('../assets/Mahasiswa/portfolio-smart-farming.png')}
              style={styles.projectThumb}
              resizeMode="cover"
            />

            <View style={styles.projectInfoCol}>
              <View style={styles.categoryTagPill}>
                <Text style={styles.categoryTagText} numberOfLines={1}>
                  {categoryBadge}
                </Text>
              </View>

              <Text style={styles.projectTitleText}>{projectTitle}</Text>
              <Text style={styles.projectRoleText} numberOfLines={2}>
                {roleTitle}
              </Text>
            </View>
          </View>

          {/* Checklist Summary */}
          <View style={styles.checklistGroup}>
            {checklistItems.map((item, idx) => {
              const isLast = idx === checklistItems.length - 1;
              return (
                <View
                  key={item.id}
                  style={[styles.checkRow, isLast && styles.checkRowLast]}>
                  <View style={styles.checkCircleLight}>
                    <Image
                      source={require('../assets/Mahasiswa/checkb.png')}
                      style={styles.checkCircleAsset}
                      resizeMode="contain"
                    />
                  </View>

                  <Text style={styles.checkLabelText} numberOfLines={1}>
                    {item.label}
                  </Text>

                  <Text style={styles.checkRightMeta}>{item.meta}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Primary CTA */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
          <Text style={styles.primaryButtonText}>Lihat di Portofolio Saya</Text>
          <Image
            source={require('../assets/Mahasiswa/ic-back.png')}
            style={styles.forwardArrowAsset}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Secondary Home Link */}
        <TouchableOpacity
          style={styles.homeLinkButton}
          activeOpacity={0.75}
          onPress={handleBackToBeranda}>
          <Image
            source={require('../assets/Mahasiswa/ic-beranda.png')}
            style={styles.homeLinkAsset}
            resizeMode="contain"
          />
          <Text style={styles.homeLinkText}>Kembali ke Beranda POLAR</Text>
        </TouchableOpacity>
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
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 13,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 21,
    height: 21,
    tintColor: '#0F172A',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 36,
  },

  heroBanner: {
    alignItems: 'center',
    paddingTop: 6,
    paddingBottom: 22,
    paddingHorizontal: 6,
  },
  haloOuter: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(167, 243, 208, 0.34)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  haloInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#065F46',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#065F46',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  heroCheckAsset: {
    width: 30,
    height: 30,
    tintColor: '#FFFFFF',
  },
  indicatorPill: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#D1FAE5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: -6,
    marginBottom: 14,
  },
  indicatorDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#10B981',
  },
  heroTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    fontWeight: '800',
    color: '#0A2942',
    textAlign: 'center',
    lineHeight: 31,
    letterSpacing: -0.25,
    marginBottom: 10,
  },
  heroDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 8,
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    marginBottom: 20,
  },
  summaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 8,
  },
  summaryTopLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '800',
    color: '#475569',
    letterSpacing: 0.45,
    flex: 1,
  },
  activePublicPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 5,
  },
  activePublicDot: {
    width: 6.5,
    height: 6.5,
    borderRadius: 3.25,
    backgroundColor: '#10B981',
  },
  activePublicText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#059669',
  },

  projectPreviewBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 15,
    padding: 12,
    gap: 12,
    marginBottom: 16,
  },
  projectThumb: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#CBD5E1',
  },
  projectInfoCol: {
    flex: 1,
  },
  categoryTagPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
    marginBottom: 5,
  },
  categoryTagText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    fontWeight: '800',
    color: '#0369A1',
    letterSpacing: 0.3,
  },
  projectTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 19.5,
    marginBottom: 2,
  },
  projectRoleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16.5,
  },

  checklistGroup: {
    paddingTop: 2,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 13,
  },
  checkRowLast: {
    marginBottom: 0,
  },
  checkCircleLight: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EBF3FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleAsset: {
    width: 11,
    height: 11,
    tintColor: '#059669',
  },
  checkLabelText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    flex: 1,
  },
  checkRightMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },

  primaryButton: {
    backgroundColor: '#06263D',
    borderRadius: 14,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 14,
  },
  primaryButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  forwardArrowAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
    transform: [{ rotate: '180deg' }],
  },

  homeLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 6,
  },
  homeLinkAsset: {
    width: 16,
    height: 16,
    tintColor: '#0A2942',
  },
  homeLinkText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: '#0A2942',
  },
});