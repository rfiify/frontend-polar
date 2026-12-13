import React, { useEffect, useState } from 'react';
import { gigsApi } from '../services/gigs.api';
import {
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  navigation?: any;
  route?: any;
};

export default function StatusPengajuanPortofolioMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const gigId = route?.params?.gigId;
  const [gigDetail, setGigDetail] = useState<any>(null);

  useEffect(() => {
    if (!gigId) return;
    let mounted = true;
    gigsApi
      .detail(gigId)
      .then(res => {
        if (mounted && res?.data) setGigDetail(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [gigId]);

  const mode = route?.params?.mode || 'edit';
  const projectTitle =
    gigDetail?.title || route?.params?.title || 'Tidak ada judul karya';
  const roleTitle =
    route?.params?.role || 'Tidak ada peran karya';
  const categoryBadge =
    route?.params?.category || 'PORTOFOLIO';
  const charCount = Number(route?.params?.charCount || 0);

  const headingTitle =
    mode === 'add'
      ? 'Portofolio Berhasil\nDitambahkan!'
      : 'Portofolio Berhasil\nDiperbarui!';

  const headingSubtitle =
    mode === 'add'
      ? 'Data karya baru dan berkas pendukung Anda telah berhasil disimpan dan disinkronkan ke profil resmi POLAR Politeknik Negeri Lampung.'
      : 'Perubahan data karya dan berkas pendukung Anda telah berhasil disimpan dan disinkronkan ke profil resmi POLAR Politeknik Negeri Lampung.';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Status Pengajuan</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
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

        <View style={styles.summaryCard}>
          <View style={styles.summaryTopRow}>
            <Text style={styles.summaryTopLabel}>DATA TERBARU TERSIMPAN</Text>

            <View style={styles.activePublicPill}>
              <View style={styles.activePublicDot} />
              <Text style={styles.activePublicText}>Aktif & Publik</Text>
            </View>
          </View>

          <View style={styles.projectPreviewBox}>
            <Image
              source={
                route?.params?.thumbnailUri
                  ? { uri: String(route.params.thumbnailUri) }
                  : require('../assets/Mahasiswa/image-gallery.png')
              }
              style={styles.projectThumb}
              resizeMode="cover"
            />

            <View style={{ flex: 1 }}>
              <View style={styles.categoryTagPill}>
                <Text style={styles.categoryTagText}>{categoryBadge}</Text>
              </View>

              <Text style={styles.projectTitleText}>{projectTitle}</Text>
              <Text style={styles.projectRoleText} numberOfLines={1}>
                {roleTitle}
              </Text>
            </View>
          </View>

          <View style={styles.checklistGroup}>
            <View style={styles.checkRow}>
              <View style={styles.checkCircleLight}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.checkCircleAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.checkLabelText} numberOfLines={1}>
                {route?.params?.fileName ? '1 Berkas Portofolio Terlampir' : 'Berkas Portofolio Tersimpan'}
              </Text>
              <Text style={styles.checkRightMeta}>JPG/MP4</Text>
            </View>

            <View style={styles.checkRow}>
              <View style={styles.checkCircleLight}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.checkCircleAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.checkLabelText} numberOfLines={1}>
                {route?.params?.cvName || 'Tidak ada CV terlampir'}
              </Text>
              <Text style={styles.checkRightMeta}>{route?.params?.cvSize || 'Tidak tersedia'}</Text>
            </View>

            <View style={styles.checkRow}>
              <View style={styles.checkCircleLight}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.checkCircleAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.checkLabelText} numberOfLines={1}>
                GitHub Repo, Live Demo Web, & Arsip ZIP
              </Text>
              <Text style={styles.checkRightMeta}>3 Tautan</Text>
            </View>

            <View style={[styles.checkRow, { marginBottom: 0 }]}>
              <View style={styles.checkCircleLight}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.checkCircleAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.checkLabelText} numberOfLines={1}>
                Rincian & Metrik Peran Lengkap
              </Text>
              <Text style={styles.checkRightMeta}>{charCount} Karakter</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
          <Text style={styles.primaryButtonText}>
            Lihat di Portofolio Saya →
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeLinkButton}
          activeOpacity={0.75}
          onPress={() => navigation?.popToTop()}>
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
    gap: 14,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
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

  heroBanner: {
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 20,
    paddingHorizontal: 8,
  },
  haloOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#E6F7EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  haloInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#057A4B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCheckAsset: {
    width: 24,
    height: 24,
    tintColor: '#FFFFFF',
  },
  indicatorPill: {
    backgroundColor: '#E6F7EF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 14,
  },
  indicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#057A4B',
  },
  heroTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 21,
    color: '#0A2942',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 8,
  },
  heroDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 10,
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  summaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  summaryTopLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#64748B',
    letterSpacing: 0.4,
  },
  activePublicPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F7EF',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 12,
    gap: 5,
  },
  activePublicDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#057A4B',
  },
  activePublicText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#057A4B',
  },

  projectPreviewBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 11,
    gap: 11,
    marginBottom: 16,
  },
  projectThumb: {
    width: 58,
    height: 58,
    borderRadius: 11,
    backgroundColor: '#CBD5E1',
  },
  categoryTagPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 6,
    marginBottom: 4,
  },
  categoryTagText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9,
    color: '#1D4E6E',
    letterSpacing: 0.3,
  },
  projectTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
    lineHeight: 17.5,
    marginBottom: 2,
  },
  projectRoleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },

  checklistGroup: {
    paddingTop: 2,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 12,
  },
  checkCircleLight: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleAsset: {
    width: 10,
    height: 10,
    tintColor: '#286184',
  },
  checkLabelText: {
    fontFamily: 'Inter-Medium',
    fontSize: 11.5,
    color: '#1E293B',
    flex: 1,
  },
  checkRightMeta: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },

  primaryButton: {
    backgroundColor: '#0A2942',
    borderRadius: 13,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  primaryButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },

  homeLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 6,
  },
  homeLinkAsset: {
    width: 15,
    height: 15,
    tintColor: '#0A2942',
  },
  homeLinkText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0A2942',
  },
});