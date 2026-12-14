import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import { jobsApi } from '../services/jobs.api';

/* ============================================================
  ASSETS
============================================================ */

// HEADER
const iconBack = require('../assets/perusahaan/kelolaLowongan/iconBack.png');

// NONAKTIFKAN
const iconPause = require('../assets/perusahaan/iconPause.png');

// HAPUS
const iconDelete = require('../assets/perusahaan/iconDelete.png');
const iconWarning = require('../assets/perusahaan/kelolaLowongan/iconWarning.png');
const iconWarningCircle = require('../assets/perusahaan/kelolaLowongan/iconWarningCircle.png');
const iconLock = require('../assets/perusahaan/kelolaLowongan/iconLock.png');

// ============================================================
// SCREEN
// ============================================================

const KelolaStatusLowonganScreen = ({navigation, route}: any) => {
  const jobId = route?.params?.jobId;
  const job = route?.params?.job;
  const [selectedReason, setSelectedReason] = useState('internal');
  const [deleteText, setDeleteText] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const isDeleteReady = deleteText === 'HAPUS LOWONGAN';

  const handleDeactivate = () => {
    navigation.navigate('NonaktifkanSementara', {
      jobId,
      jobTitle: job?.title,
      jobSubtitle: job?.title,
    });
  };

  const handleDelete = async () => {
    if (!isDeleteReady || isUpdating) {
      return;
    }

    if (jobId) {
      try {
        setIsUpdating(true);
        try {
          await jobsApi.remove(jobId);
        } catch (delErr: any) {
          if (delErr?.status === 404 || delErr?.status === 405) {
            await jobsApi.updateStatus(jobId, 'CLOSED');
          } else {
            throw delErr;
          }
        }
      } catch (err: any) {
        Alert.alert('Gagal', err?.message || 'Tidak dapat menghapus lowongan.');
        setIsUpdating(false);
        return;
      } finally {
        setIsUpdating(false);
      }
    }

    navigation.navigate('HapusLowonganBerhasil', {
      jobTitle: job?.title || route?.params?.jobTitle,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7F9FC"
        translucent={false}
      />

      <View style={styles.container}>

        {/* ======================================================
            HEADER
        ====================================================== */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}>
            <Image
              source={iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Kelola Lowongan
          </Text>
        </View>

        {/* ======================================================
            CONTENT
        ====================================================== */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* ====================================================
              LOWONGAN INFO
          ==================================================== */}

          <View style={styles.jobCard}>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />

              <Text style={styles.statusText}>
                Aktif Tayang
              </Text>
            </View>

            <Text style={styles.jobTitle}>
              {job?.title || route?.params?.jobTitle || 'Lowongan Kerja'}
            </Text>

            <Text style={styles.companyName}>
              Departemen POLAR
            </Text>
          </View>

          {/* ====================================================
              NONAKTIFKAN LOWONGAN
          ==================================================== */}

          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>
              <View style={styles.pauseIconBox}>
                <Image
                  source={iconPause}
                  style={styles.pauseIcon}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.sectionHeaderText}>
                <Text style={styles.sectionTitle}>
                  Konfirmasi Penonaktifan
                  {'\n'}Lowongan
                </Text>

                <Text style={styles.sectionDescription}>
                  Sembunyikan posisi dari feed.
                </Text>
              </View>
            </View>

            <Text style={styles.reasonLabel}>
              Pilih Alasan Penonaktifan
            </Text>

            {/* RADIO 1 */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                styles.reasonOption,
                selectedReason === 'internal' &&
                  styles.reasonOptionSelected,
              ]}
              onPress={() => setSelectedReason('internal')}>

              <View
                style={[
                  styles.radioOuter,
                  selectedReason === 'internal' &&
                    styles.radioOuterSelected,
                ]}>
                {selectedReason === 'internal' && (
                  <View style={styles.radioInner} />
                )}
              </View>

              <Text style={styles.reasonText}>
                Proses seleksi internal sedang berjalan
              </Text>
            </TouchableOpacity>

            {/* RADIO 2 */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                styles.reasonOption,
                selectedReason === 'postponed' &&
                  styles.reasonOptionSelected,
              ]}
              onPress={() => setSelectedReason('postponed')}>

              <View
                style={[
                  styles.radioOuter,
                  selectedReason === 'postponed' &&
                    styles.radioOuterSelected,
                ]}>
                {selectedReason === 'postponed' && (
                  <View style={styles.radioInner} />
                )}
              </View>

              <Text style={styles.reasonText}>
                Kebutuhan posisi ditunda sementara
              </Text>
            </TouchableOpacity>

            {/* NONAKTIFKAN */}

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.deactivateButton}
              onPress={handleDeactivate}>

              <View style={styles.deactivateIconCircle}>
                <Image
                  source={iconPause}
                  style={styles.deactivateIcon}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.deactivateButtonText}>
                Ya, Nonaktifkan Lowongan
              </Text>
            </TouchableOpacity>

            {/* BATALKAN */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.cancelButton}
              onPress={() => navigation.goBack()}>

              <Text style={styles.cancelButtonText}>
                Batalkan
              </Text>
            </TouchableOpacity>
          </View>

          {/* ====================================================
              HAPUS LOWONGAN
          ==================================================== */}

          <View style={styles.sectionCard}>

            <View style={styles.deleteHeader}>
              <View style={styles.deleteIconBox}>
                <Image
                  source={iconDelete}
                  style={styles.deleteHeaderIcon}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.deleteHeaderText}>
                <Text style={styles.deleteTitle}>
                  Hapus Lowongan
                </Text>

                <Text style={styles.deleteDescription}>
                  Tindakan ini tidak dapat dibatalkan setelah
                  {'\n'}eksekusi dilakukan.
                </Text>
              </View>
            </View>

            {/* CONSEQUENCE BOX */}

            <View style={styles.warningBox}>

              <View style={styles.warningTitleRow}>
                <Image
                  source={iconWarning}
                  style={styles.warningIcon}
                  resizeMode="contain"
                />

                <Text style={styles.warningTitle}>
                  Konsekuensi Penghapusan Permanen
                </Text>
              </View>

              <View style={styles.warningDescriptionRow}>
                <Image
                  source={iconWarningCircle}
                  style={styles.warningCircleIcon}
                  resizeMode="contain"
                />

                <Text style={styles.warningDescription}>
                  Tindakan ini akan menghapus formulir
                  {'\n'}lowongan dan arsip kualifikasi secara
                  {'\n'}menyeluruh.
                </Text>
              </View>

            </View>

            {/* CONFIRMATION LABEL */}

            <Text style={styles.confirmLabel}>
              Ketik{' '}
              <Text style={styles.confirmRed}>
                HAPUS LOWONGAN
              </Text>{' '}
              untuk konfirmasi:
            </Text>

            {/* INPUT */}

            <TextInput
              value={deleteText}
              onChangeText={setDeleteText}
              placeholder="Ketik persis: HAPUS LOWONGAN"
              placeholderTextColor="#7D858D"
              autoCapitalize="characters"
              style={styles.deleteInput}
            />

            {/* LOCK DESCRIPTION */}

            <View style={styles.lockRow}>
              <Image
                source={iconLock}
                style={styles.lockIcon}
                resizeMode="contain"
              />

              <Text style={styles.lockText}>
                Tombol hapus akan aktif secara otomatis setelah teks
                {'\n'}cocok.
              </Text>
            </View>

            {/* DELETE BUTTON */}

            <TouchableOpacity
              activeOpacity={isDeleteReady ? 0.85 : 1}
              disabled={!isDeleteReady}
              style={[
                styles.permanentDeleteButton,
                !isDeleteReady &&
                  styles.permanentDeleteButtonDisabled,
              ]}
              onPress={handleDelete}>

              <Image
                source={iconDelete}
                style={styles.permanentDeleteIcon}
                resizeMode="contain"
              />

              <Text style={styles.permanentDeleteText}>
                Hapus Lowongan Ini Selamanya
              </Text>
            </TouchableOpacity>

          </View>

          <View style={styles.bottomSpace} />

        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  /* ==========================================================
     HEADER
  ========================================================== */

  header: {
    height: 78,
    backgroundColor: '#F7F9FC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },

  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
    marginTop: 8,
  },

  backIcon: {
    width: 24,
    height: 24,
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#10283A',
    marginTop: 8,
  },

  /* ==========================================================
     SCROLL
  ========================================================== */

  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 25,
  },

  /* ==========================================================
     JOB CARD
  ========================================================== */

  jobCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingTop: 17,
    paddingBottom: 18,
    marginBottom: 16,

    shadowColor: '#10283A',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,

    borderWidth: 1,
    borderColor: '#F0F2F4',
  },

  statusBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D9EEFC',
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 6,
    marginBottom: 10,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2E6B8D',
    marginRight: 6,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#316786',
  },

  jobTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '800',
    color: '#10283A',
    marginBottom: 3,
  },

  companyName: {
    fontSize: 14,
    color: '#5D656C',
    fontWeight: '400',
  },

  /* ==========================================================
     SECTION CARD
  ========================================================== */

  sectionCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEF0F2',
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 18,
    marginBottom: 16,

    shadowColor: '#10283A',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },

  /* ==========================================================
     NONAKTIFKAN HEADER
  ========================================================== */

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },

  pauseIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#FFF3C9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  pauseIcon: {
    width: 25,
    height: 25,
    tintColor: '#A55B16',
  },

  sectionHeaderText: {
    flex: 1,
    paddingTop: 1,
  },

  sectionTitle: {
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '800',
    color: '#10283A',
    marginBottom: 2,
  },

  sectionDescription: {
    fontSize: 14,
    color: '#646C73',
    lineHeight: 20,
  },

  reasonLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#10283A',
    marginBottom: 10,
  },

  /* ==========================================================
     RADIO
  ========================================================== */

  reasonOption: {
    width: '100%',
    minHeight: 51,
    borderRadius: 9,
    backgroundColor: '#EDF5FD',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    marginBottom: 9,
  },

  reasonOptionSelected: {
    backgroundColor: '#E8F3FE',
  },

  radioOuter: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#8D969D',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  radioOuterSelected: {
    borderColor: '#164E6B',
  },

  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#164E6B',
  },

  reasonText: {
    flex: 1,
    fontSize: 15.5,
    color: '#243D50',
    fontWeight: '400',
  },

  /* ==========================================================
     BUTTON NONAKTIFKAN
  ========================================================== */

  deactivateButton: {
    width: '100%',
    height: 51,
    borderRadius: 12,
    backgroundColor: '#E98500',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 9,
    marginBottom: 10,

    shadowColor: '#B96800',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },

  deactivateIconCircle: {
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  deactivateIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },

  deactivateButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  /* ==========================================================
     CANCEL
  ========================================================== */

  cancelButton: {
    width: '100%',
    height: 50,
    borderRadius: 9,
    backgroundColor: '#DCECFB',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelButtonText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#10283A',
  },

  /* ==========================================================
     DELETE HEADER
  ========================================================== */

  deleteHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },

  deleteIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#FFE7E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  deleteHeaderIcon: {
    width: 25,
    height: 25,
    tintColor: '#D12222',
  },

  deleteHeaderText: {
    flex: 1,
    paddingTop: 1,
  },

  deleteTitle: {
    fontSize: 20,
    lineHeight: 25,
    fontWeight: '800',
    color: '#C92121',
    marginBottom: 2,
  },

  deleteDescription: {
    fontSize: 14,
    lineHeight: 19,
    color: '#646C73',
  },

  /* ==========================================================
     WARNING BOX
  ========================================================== */

  warningBox: {
    width: '100%',
    backgroundColor: '#FFF2F2',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 12,
    marginBottom: 15,
  },

  warningTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
  },

  warningIcon: {
    width: 19,
    height: 19,
    marginRight: 8,
    tintColor: '#D12222',
  },

  warningTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#D12222',
  },

  warningDescriptionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  warningCircleIcon: {
    width: 18,
    height: 18,
    marginRight: 8,
    marginTop: 1,
    tintColor: '#D12222',
  },

  warningDescription: {
    flex: 1,
    fontSize: 14,
    lineHeight: 19,
    color: '#263D4E',
  },

  /* ==========================================================
     DELETE CONFIRMATION
  ========================================================== */

  confirmLabel: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#193448',
    marginBottom: 9,
  },

  confirmRed: {
    color: '#D12222',
    fontWeight: '800',
  },

  deleteInput: {
    width: '100%',
    height: 54,
    backgroundColor: '#EDF5FD',
    borderRadius: 9,
    paddingHorizontal: 14,
    fontSize: 15.5,
    color: '#263D4E',
    marginBottom: 9,
  },

  /* ==========================================================
     LOCK INFO
  ========================================================== */

  lockRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 13,
  },

  lockIcon: {
    width: 17,
    height: 17,
    marginRight: 7,
    marginTop: 1,
    tintColor: '#5D656C',
  },

  lockText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 18,
    color: '#646C73',
  },

  /* ==========================================================
     PERMANENT DELETE
  ========================================================== */

  permanentDeleteButton: {
    width: '100%',
    height: 51,
    borderRadius: 9,
    backgroundColor: '#D12222',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  permanentDeleteButtonDisabled: {
    backgroundColor: '#DFA0A0',
  },

  permanentDeleteIcon: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
    marginRight: 8,
  },

  permanentDeleteText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  bottomSpace: {
    height: 20,
  },
});

export default KelolaStatusLowonganScreen;