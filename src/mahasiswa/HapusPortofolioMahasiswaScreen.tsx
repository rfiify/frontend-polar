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
} from 'react-native';
import { gigsApi } from '../services/gigs.api';

type Props = {
  navigation?: any;
  route?: any;
};

export default function HapusPortofolioMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const gigId = route?.params?.gigId || route?.params?.id;
  const [isDeleted, setIsDeleted] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (isDeleting) return;
    if (gigId) {
      try {
        setIsDeleting(true);
        await gigsApi.remove(gigId);
      } catch (err: any) {
        Alert.alert('Gagal Menghapus', err?.message || 'Tidak dapat menghapus portofolio.');
        setIsDeleting(false);
        return;
      } finally {
        setIsDeleting(false);
      }
    }
    setIsDeleted(true);
  };

  const projectTitle =
    route?.params?.title || 'Sistem Monitoring Smart Farming Polinela';
  const majorYear =
    route?.params?.majorYear || 'Teknologi Rekayasa Komputer • 2024';
  const categoryLabel = route?.params?.category || 'IoT & Web';

  if (isDeleted) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

        <View style={styles.topHeader}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.75}
            onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.topHeaderTitle}>Portofolio Mahasiswa</Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.successScrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.successHeroWrapper}>
            <View style={styles.successOuterRing}>
              <View style={styles.successMiddleRing}>
                <View style={styles.successNavyCircle}>
                  <Image
                    source={require('../assets/Mahasiswa/shield-check.png')}
                    style={styles.successCheckAsset}
                    resizeMode="contain"
                  />
                </View>
              </View>

              <View style={styles.trashMiniBadge}>
                <Image
                  source={require('../assets/Mahasiswa/trash.png')}
                  style={styles.trashMiniAsset}
                  resizeMode="contain"
                />
              </View>
            </View>
          </View>

          <Text style={styles.successHeading}>Portofolio Berhasil Dihapus</Text>

          <Text style={styles.successDesc}>
            Karya{' '}
            <Text style={styles.successDescBold}>“{projectTitle}”</Text>{' '}
            telah berhasil dihapus dari profil dan portofolio Anda.
          </Text>

          <View style={styles.syncInfoCard}>
            <View style={styles.infoSquareBox}>
              <Image
                               source={require('../assets/Mahasiswa/info.png')}
                               style={styles.trashMiniAsset}
                               resizeMode="contain"
                             />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.syncInfoTitle}>Perubahan Tersinkronisasi</Text>
              <Text style={styles.syncInfoSub}>
                Statistik profil dan riwayat portofolio telah otomatis
                disesuaikan di pangkalan data POLAR.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.backToPortfolioBtn}
            activeOpacity={0.85}
            onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
            <View style={styles.gridIconBox}>
              <View style={styles.gridDot} />
              <View style={styles.gridDot} />
              <View style={styles.gridDot} />
              <View style={styles.gridDot} />
            </View>
            <Text style={styles.backToPortfolioText}>
              Kembali ke Portofolio
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.undoActionRow}
            activeOpacity={0.75}
            onPress={() => {
              setIsDeleted(false);
              Alert.alert(
                'Penghapusan Dibatalkan',
                `Karya "${projectTitle}" telah dipulihkan kembali ke portofolio Anda.`,
              );
            }}>
            <Image
              source={require('../assets/Mahasiswa/refresh.png')}
              style={styles.undoAsset}
              resizeMode="contain"
            />
            <Text style={styles.undoText}>
              Urungkan Penghapusan (Dapat dipulihkan dalam 24{'\n'}jam)
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.confirmContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.confirmTopBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.confirmHeaderTitle} numberOfLines={1}>
          Konfirmasi Hapus Portofolio
        </Text>

        <View style={styles.headerRightIcons}>
          <TouchableOpacity
            style={styles.helpCircleBtn}
            activeOpacity={0.75}
            onPress={() =>
              Alert.alert(
                'Bantuan Penghapusan',
                'Portofolio yang dihapus masih dapat dipulihkan dalam waktu 24 jam.',
              )
            }>
            <Text style={styles.helpQuestionText}>?</Text>
          </TouchableOpacity>

          <View style={styles.profileNavyCircle}>
            <Image
              source={require('../assets/Mahasiswa/user-badge.png')}
              style={styles.profileNavyAsset}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.confirmScrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.sheetCard}>
          <View style={styles.sheetHandle} />

          <View style={styles.redTrashCircle}>
            <Image
              source={require('../assets/Mahasiswa/trash.png')}
              style={styles.redTrashAsset}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.sheetTitle}>Hapus Portofolio Karya?</Text>

          <View style={styles.warningPinkPill}>
            <Text style={styles.warningTriangle}>⚠</Text>
            <Text style={styles.warningPinkText}>
              Tindakan permanen dan tidak dapat dibatalkan
            </Text>
          </View>

          <View style={styles.projectSummaryCard}>
            <View style={styles.thumbWrapper}>
              <Image
                source={require('../assets/Mahasiswa/portfolio-smart-farming.png')}
                style={styles.thumbImage}
                resizeMode="cover"
              />
              <View style={styles.thumbTopTag}>
                <Text style={styles.thumbTopTagText}>POLINELA</Text>
              </View>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.summaryTitle}>{projectTitle}</Text>
              <Text style={styles.summarySub}>{majorYear}</Text>

              <View style={styles.summaryPillsRow}>
                <View style={styles.pillBlue}>
                  <Text style={styles.pillBlueText}>{categoryLabel}</Text>
                </View>
                <View style={styles.pillGray}>
                  <Text style={styles.pillGrayText}>SIAKAD</Text>
                </View>
              </View>

              <View style={styles.pillMediaRow}>
                <Image
                  source={require('../assets/Mahasiswa/image-gallery.png')}
                  style={styles.pillMediaAsset}
                  resizeMode="contain"
                />
                <Text style={styles.pillMediaText}>2 Media</Text>
              </View>
            </View>
          </View>

          <View style={styles.consequencesBox}>
            <View style={styles.consequenceRow}>
              <View style={styles.consequenceIconCircle}>
                <Image
                  source={require('../assets/Mahasiswa/eye-open.png')}
                  style={styles.consequenceAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.consequenceText}>
                Portofolio tidak lagi terlihat di etalase talenta mitra industri
                & rekruter Polinela.
              </Text>
            </View>

            <View style={styles.consequenceRow}>
              <View style={styles.consequenceIconCircle}>
                <Image
                  source={require('../assets/Mahasiswa/link.png')}
                  style={styles.consequenceAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.consequenceText}>
                Tautan repositori GitHub, metrik publik, dan berkas arsip
                pendukung akan dilepas.
              </Text>
            </View>

            <View style={[styles.consequenceRow, { marginBottom: 0 }]}>
              <View style={styles.consequenceMintCircle}>
                <Image
                  source={require('../assets/Mahasiswa/tamengceklis.png')}
                  style={styles.consequenceMintAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.consequenceText}>
                <Text style={styles.consequenceBold}>
                  Nilai Tugas Akhir di portal SIAKAD
                </Text>{' '}
                tetap aman dan tidak terpengaruh oleh aksi ini.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.deletePermanentBtn}
            activeOpacity={0.85}
            disabled={isDeleting}
            onPress={handleConfirmDelete}>
            <Image
              source={require('../assets/Mahasiswa/trash.png')}
              style={styles.deletePermanentAsset}
              resizeMode="contain"
            />
            <Text style={styles.deletePermanentText}>Ya, Hapus Permanen</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelLightBtn}
            activeOpacity={0.8}
            onPress={() => navigation?.goBack()}>
            <Text style={styles.cancelLightText}>Batalkan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 14,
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

  successScrollContent: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 36,
    alignItems: 'center',
  },
  successHeroWrapper: {
    marginBottom: 22,
  },
  successOuterRing: {
    width: 108,
    height: 108,
    borderRadius: 54,
    backgroundColor: '#E8F2FC',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  successMiddleRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#B9DCFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successNavyCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCheckAsset: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  trashMiniBadge: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  trashMiniAsset: {
    width: 14,
    height: 14,
    tintColor: '#B91C1C',
  },
  successHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 19.5,
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 10,
  },
  successDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 8,
    marginBottom: 22,
  },
  successDescBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },
  syncInfoCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    gap: 12,
    marginBottom: 20,
  },
  infoSquareBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIconText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#286184',
  },
  syncInfoTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    marginBottom: 3,
  },
  syncInfoSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16.5,
  },
  backToPortfolioBtn: {
    width: '100%',
    height: 50,
    borderRadius: 14,
    backgroundColor: '#0A2942',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 18,
  },
  gridIconBox: {
    width: 15,
    height: 15,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  gridDot: {
    width: 6,
    height: 6,
    borderRadius: 1.5,
    borderWidth: 1.3,
    borderColor: '#FFFFFF',
  },
  backToPortfolioText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  undoActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 6,
  },
  undoAsset: {
    width: 15,
    height: 15,
    tintColor: '#286184',
  },
  undoText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#286184',
    textAlign: 'center',
    lineHeight: 17,
  },

  confirmContainer: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  confirmTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    gap: 10,
  },
  confirmHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
    flex: 1,
  },
  headerRightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  helpCircleBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#475569',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpQuestionText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#334155',
  },
  profileNavyCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileNavyAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },

  confirmScrollContent: {
    padding: 14,
    paddingBottom: 32,
  },
  sheetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    marginBottom: 18,
  },
  redTrashCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  redTrashAsset: {
    width: 24,
    height: 24,
    tintColor: '#B91C1C',
  },
  sheetTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 10,
  },
  warningPinkPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
    marginBottom: 16,
  },
  warningTriangle: {
    fontSize: 11.5,
    color: '#B91C1C',
  },
  warningPinkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#B91C1C',
  },

  projectSummaryCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F4F8FC',
    borderRadius: 16,
    padding: 12,
    gap: 12,
    marginBottom: 14,
  },
  thumbWrapper: {
    width: 74,
    height: 82,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#CBD5E1',
    position: 'relative',
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  thumbTopTag: {
    position: 'absolute',
    top: 5,
    left: 5,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  thumbTopTagText: {
    fontFamily: 'Inter-Bold',
    fontSize: 7.5,
    color: '#FFFFFF',
  },
  summaryTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
    lineHeight: 18.5,
    marginBottom: 3,
  },
  summarySub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    lineHeight: 15,
    marginBottom: 7,
  },
  summaryPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  pillBlue: {
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 7,
  },
  pillBlueText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#1D4E6E',
  },
  pillGray: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 7,
  },
  pillGrayText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#475569',
  },
  pillMediaRow: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 7,
    gap: 4,
  },
  pillMediaAsset: {
    width: 10,
    height: 10,
    tintColor: '#475569',
  },
  pillMediaText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#475569',
  },

  consequencesBox: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 18,
  },
  consequenceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12,
  },
  consequenceIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  consequenceAsset: {
    width: 12,
    height: 12,
    tintColor: '#475569',
  },
  consequenceMintCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  consequenceMintAsset: {
    width: 12,
    height: 12,
    tintColor: '#0F766E',
  },
  consequenceText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16.5,
    flex: 1,
  },
  consequenceBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },

  deletePermanentBtn: {
    width: '100%',
    height: 48,
    borderRadius: 13,
    backgroundColor: '#B91C1C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  deletePermanentAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  deletePermanentText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },
  cancelLightBtn: {
    width: '100%',
    height: 46,
    borderRadius: 13,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelLightText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0A2942',
  },
});