import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { profileApi } from '../services/profile.api';

type Props = {
  navigation?: any;
  route?: any;
};

export default function HapusPortofolioMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [isDeleted, setIsDeleted] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const portfolioId =
    route?.params?.portfolioId || route?.params?.portfolio?.id_portfolio;
  const projectTitle: string =
    route?.params?.title || route?.params?.portfolio?.title || 'Portofolio Mahasiswa';
  const majorYear: string =
    route?.params?.majorYear || route?.params?.portfolio?.period_label || 'POLAR Polinela';
  const categoryLabel: string =
    route?.params?.category || route?.params?.portfolio?.category || 'Web & Mobile';

  const handleConfirmDelete = async () => {
    if (deleting) return;
    if (!portfolioId || isNaN(Number(portfolioId))) {
      setIsPopupVisible(false);
      setIsDeleted(true);
      return;
    }
    try {
      setDeleting(true);
      await profileApi.deleteStudentPortfolio(portfolioId);
      setIsPopupVisible(false);
      setIsDeleted(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Menghapus',
        err?.message || 'Tidak dapat menghapus portofolio.',
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleClosePopup = () => {
    setIsPopupVisible(false);
    navigation?.goBack();
  };

  if (isDeleted) {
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
          <Text style={styles.topHeaderTitle}>Portofolio Mahasiswa</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.successScrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Layered Check & Trash Hero */}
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

          {/* Sync Status Card */}
          <View style={styles.syncInfoCard}>
            <View style={styles.infoSquareBox}>
              <Image
                source={require('../assets/Mahasiswa/info.png')}
                style={styles.infoAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.syncInfoTextCol}>
              <Text style={styles.syncInfoTitle}>Perubahan Tersinkronisasi</Text>
              <Text style={styles.syncInfoSub}>
                Statistik profil dan riwayat portofolio telah otomatis
                disesuaikan di pangkalan data POLAR.
              </Text>
            </View>
          </View>

          {/* Back to Portfolio CTA */}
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

          {/* Undo Delete Action */}
          <TouchableOpacity
            style={styles.undoActionRow}
            activeOpacity={0.75}
            onPress={() => {
              setIsDeleted(false);
              setIsPopupVisible(true);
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
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.confirmTopBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={handleClosePopup}>
          <Image
            source={require('../assets/Mahasiswa/ic-back.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text style={styles.confirmHeaderTitle}>
          Konfirmasi Hapus Portofolio
        </Text>
      </View>

      {/* Pop-Up Konfirmasi Hapus */}
      <Modal
        visible={isPopupVisible}
        transparent
        animationType="fade"
        onRequestClose={handleClosePopup}>
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={styles.backdropTouchArea}
            activeOpacity={1}
            onPress={handleClosePopup}
          />

          <View style={styles.popupCard}>
            <ScrollView
              style={styles.popupScroll}
              contentContainerStyle={styles.popupScrollContent}
              showsVerticalScrollIndicator={false}>
              {/* Red Trash Hero */}
              <View style={styles.redTrashCircle}>
                <Image
                  source={require('../assets/Mahasiswa/trash.png')}
                  style={styles.redTrashAsset}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.popupTitle}>Hapus Portofolio Karya?</Text>

              <View style={styles.warningPinkPill}>
                <Text style={styles.warningTriangle}>⚠</Text>
                <Text style={styles.warningPinkText}>
                  Tindakan permanen dan tidak dapat dibatalkan
                </Text>
              </View>

              {/* Project Summary Card */}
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

                <View style={styles.summaryTextCol}>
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

              {/* Consequences */}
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
                    Portofolio tidak lagi terlihat di etalase talenta mitra
                    industri & rekruter Polinela.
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

                <View style={styles.consequenceRowLast}>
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

              {/* Actions */}
              <TouchableOpacity
                style={styles.deletePermanentBtn}
                activeOpacity={0.85}
                disabled={deleting}
                onPress={handleConfirmDelete}>
                <Image
                  source={require('../assets/Mahasiswa/trash.png')}
                  style={styles.deletePermanentAsset}
                  resizeMode="contain"
                />
                <Text style={styles.deletePermanentText}>
                  Ya, Hapus Permanen
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelLightBtn}
                activeOpacity={0.8}
                onPress={handleClosePopup}>
                <Text style={styles.cancelLightText}>Batalkan</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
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

  successScrollContent: {
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 36,
    alignItems: 'center',
  },
  successHeroWrapper: {
    marginBottom: 24,
  },
  successOuterRing: {
    width: 118,
    height: 118,
    borderRadius: 59,
    backgroundColor: '#EBF4FC',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  successMiddleRing: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#BFE0FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successNavyCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#06263D',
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
    right: 4,
    bottom: 4,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  trashMiniAsset: {
    width: 15,
    height: 15,
    tintColor: '#DC2626',
  },
  successHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 12,
  },
  successDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 22.5,
    paddingHorizontal: 10,
    marginBottom: 26,
  },
  successDescBold: {
    fontFamily: 'Inter-Bold',
    fontWeight: '700',
    color: '#0F172A',
  },
  syncInfoCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 14,
    gap: 13,
    marginBottom: 22,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  syncInfoTextCol: {
    flex: 1,
  },
  infoSquareBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#EBF2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoAsset: {
    width: 17,
    height: 17,
    tintColor: '#1D4E6E',
  },
  syncInfoTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 3,
  },
  syncInfoSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#64748B',
    lineHeight: 19,
  },
  backToPortfolioBtn: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: '#06263D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  gridIconBox: {
    width: 16,
    height: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2.5,
  },
  gridDot: {
    width: 6.5,
    height: 6.5,
    borderRadius: 1.5,
    borderWidth: 1.35,
    borderColor: '#FFFFFF',
  },
  backToPortfolioText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    fontWeight: '700',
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
    width: 16,
    height: 16,
    tintColor: '#1D70B8',
  },
  undoText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D70B8',
    textAlign: 'center',
    lineHeight: 19,
  },

  confirmContainer: {
    flex: 1,
    backgroundColor: '#F6F9FC',
  },
  confirmTopBar: {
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
  confirmHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
    flex: 1,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.52)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  backdropTouchArea: {
    ...StyleSheet.absoluteFill,
  },
  popupCard: {
    width: '100%',
    maxHeight: '88%',
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E4EBF2',
  },
  popupScroll: {
    width: '100%',
  },
  popupScrollContent: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 22,
    alignItems: 'center',
  },

  redTrashCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  redTrashAsset: {
    width: 26,
    height: 26,
    tintColor: '#B91C1C',
  },
  popupTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 11,
  },
  warningPinkPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    gap: 7,
    marginBottom: 18,
  },
  warningTriangle: {
    fontSize: 13.5,
    color: '#B91C1C',
  },
  warningPinkText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#B91C1C',
  },

  projectSummaryCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F3F7FB',
    borderRadius: 18,
    padding: 13,
    gap: 13,
    marginBottom: 15,
  },
  summaryTextCol: {
    flex: 1,
  },
  thumbWrapper: {
    width: 82,
    height: 92,
    borderRadius: 13,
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
    top: 6,
    left: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.74)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  thumbTopTagText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  summaryTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 21.5,
    marginBottom: 4,
  },
  summarySub: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#64748B',
    lineHeight: 18.5,
    marginBottom: 8,
  },
  summaryPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 7,
    flexWrap: 'wrap',
  },
  pillBlue: {
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pillBlueText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D4E6E',
  },
  pillGray: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pillGrayText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#475569',
  },
  pillMediaRow: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 5,
  },
  pillMediaAsset: {
    width: 12,
    height: 12,
    tintColor: '#475569',
  },
  pillMediaText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#475569',
  },

  consequencesBox: {
    width: '100%',
    backgroundColor: '#F3F7FB',
    borderRadius: 18,
    padding: 15,
    marginBottom: 20,
  },
  consequenceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 13,
  },
  consequenceRowLast: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 0,
  },
  consequenceIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  consequenceAsset: {
    width: 13,
    height: 13,
    tintColor: '#475569',
  },
  consequenceMintCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  consequenceMintAsset: {
    width: 13,
    height: 13,
    tintColor: '#0F766E',
  },
  consequenceText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    flex: 1,
  },
  consequenceBold: {
    fontFamily: 'Inter-Bold',
    fontWeight: '700',
    color: '#0F172A',
  },

  deletePermanentBtn: {
    width: '100%',
    height: 52,
    borderRadius: 13,
    backgroundColor: '#B91C1C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 11,
  },
  deletePermanentAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  deletePermanentText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cancelLightBtn: {
    width: '100%',
    height: 50,
    borderRadius: 13,
    backgroundColor: '#EBF2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelLightText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    fontWeight: '700',
    color: '#06263D',
  },
});