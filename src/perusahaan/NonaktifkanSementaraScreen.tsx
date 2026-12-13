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
  Switch,
  Alert,
} from 'react-native';
import { jobsApi } from '../services/jobs.api';
import { formatTimeWib, useLiveClock } from '../utils/time';

/* ============================================================
  ASSETS
============================================================ */

const iconClose = require('../assets/perusahaan/statusLowongan/iconClose.png');
const iconPause = require('../assets/perusahaan/statusLowongan/iconPause.png');
const iconEyeOff = require('../assets/perusahaan/statusLowongan/iconEyeOff.png');
const iconBell = require('../assets/perusahaan/statusLowongan/iconBell.png');

/* ============================================================
  SCREEN
============================================================ */

const NonaktifkanSementaraScreen = ({navigation, route}: any) => {
  const jobId = route?.params?.jobId;
  const [emailNotification, setEmailNotification] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const now = useLiveClock(1000);

  const jobTitle =
    route?.params?.jobTitle || 'Lowongan Kerja';

  const jobSubtitle =
    route?.params?.jobSubtitle ||
    jobTitle;

  const department =
    route?.params?.department ||
    'Mitra Industri POLAR';

  /* ============================================================
     HANDLERS
  ============================================================ */

  const handleClose = () => {
    navigation.goBack();
  };

  // Tombol Oke menuju halaman KelolaStatusLowonganScreen
  const handleOkay = async () => {
    if (isUpdating) return;
    if (jobId) {
      try {
        setIsUpdating(true);
        await jobsApi.updateStatus(jobId, 'closed');
      } catch (err: any) {
        Alert.alert('Gagal', err?.message || 'Tidak dapat menonaktifkan lowongan.');
        setIsUpdating(false);
        return;
      } finally {
        setIsUpdating(false);
      }
    }
    navigation.navigate('KelolaStatusLowongan', {
      jobId,
      jobTitle,
      jobSubtitle,
      department,
      emailNotification,
    });
  };

  const handleDashboard = () => {
    navigation.navigate('DashboardPerusahaan');
  };

  /* ============================================================
     RENDER
  ============================================================ */

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>

        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.closeButton}
            onPress={handleClose}>
            <Image
              source={iconClose}
              style={styles.closeIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Status Lowongan
          </Text>
        </View>

        {/* CONTENT */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* SUCCESS ICON */}

          <View style={styles.successIconOuter}>
            <View style={styles.successIconMiddle}>
              <View style={styles.successIconInner}>
                <Image
                  source={iconPause}
                  style={styles.pauseIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.eyeOffContainer}>
              <Image
                source={iconEyeOff}
                style={styles.eyeOffIcon}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* STATUS BADGE */}

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />

            <Text style={styles.statusText}>
              Status: Dinonaktifkan
            </Text>
          </View>

          {/* SUCCESS MESSAGE */}

          <Text style={styles.successTitle}>
            Lowongan Berhasil Dinonaktifkan!
          </Text>

          <Text style={styles.successDescription}>
            Posisi{' '}
            <Text style={styles.jobName}>
              {jobSubtitle}
            </Text>
            {'\n'}telah dinonaktifkan dan disembunyikan.
          </Text>

          {/* SUMMARY CARD */}

          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <Text style={styles.summaryLabel}>
                RINGKASAN LOWONGAN
              </Text>

              <View style={styles.timeBadge}>
                <Text style={styles.timeText}>
                  Hari ini, {formatTimeWib(now, true)}
                </Text>
              </View>
            </View>

            <Text style={styles.summaryJobTitle}>
              {jobTitle}
            </Text>

            <Text style={styles.summaryDepartment}>
              {department}
            </Text>
          </View>

          {/* EMAIL NOTIFICATION */}

          <View style={styles.notificationCard}>
            <Image
              source={iconBell}
              style={styles.bellIcon}
              resizeMode="contain"
            />

            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>
                Notifikasi Email Kandidat
              </Text>

              <Text style={styles.notificationDescription}>
                Kirim info otomatis ke pelamar
              </Text>
            </View>

            <Switch
              value={emailNotification}
              onValueChange={setEmailNotification}
              trackColor={{
                false: '#B8C4CD',
                true: '#173F5D',
              }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#B8C4CD"
            />
          </View>

        </ScrollView>

        {/* BOTTOM ACTION */}

        <View style={styles.bottomContainer}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.okayButton}
            onPress={handleOkay}>
            <Text style={styles.okayButtonText}>
              Oke
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.dashboardButton}
            onPress={handleDashboard}>
            <Text style={styles.dashboardArrow}>
              ←
            </Text>

            <Text style={styles.dashboardText}>
              Kembali ke Dashboard
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

/* ============================================================
  STYLES
============================================================ */

const styles = StyleSheet.create({

  /* BASE */

  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  /* HEADER */

  header: {
    height: 94,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 26,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },

  closeButton: {
    width: 35,
    height: 38,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginRight: 9,
    marginTop: 12,
  },

  closeIcon: {
    width: 20,
    height: 20,
  },

  headerTitle: {
    color: '#10283A',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
  },

  /* SCROLL */

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 20,
    alignItems: 'center',
  },

  /* SUCCESS ICON */

  successIconOuter: {
    width: 94,
    height: 94,
    borderRadius: 47,
    backgroundColor: '#EAF5FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    position: 'relative',
  },

  successIconMiddle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#D9EDFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  successIconInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#173F5D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pauseIcon: {
    width: 31,
    height: 31,
    tintColor: '#83F0EE',
  },

  eyeOffContainer: {
    position: 'absolute',
    right: -3,
    bottom: -3,
    width: 31,
    height: 31,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.12,
    shadowRadius: 3,
  },

  eyeOffIcon: {
    width: 19,
    height: 19,
  },

  /* STATUS BADGE */

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D7ECFF',
    borderRadius: 15,
    paddingHorizontal: 13,
    paddingVertical: 5,
    marginBottom: 11,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#326B8D',
    marginRight: 7,
  },

  statusText: {
    color: '#285C7D',
    fontSize: 12,
    fontWeight: '700',
  },

  /* SUCCESS TEXT */

  successTitle: {
    color: '#10283A',
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 5,
  },

  successDescription: {
    color: '#535A60',
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 25,
  },

  jobName: {
    color: '#10283A',
    fontWeight: '700',
  },

  /* SUMMARY CARD */

  summaryCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 16,
    paddingVertical: 15,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#EDF0F2',
    shadowColor: '#10283A',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 1,
  },

  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  summaryLabel: {
    color: '#34749A',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  timeBadge: {
    backgroundColor: '#E2F0FF',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  timeText: {
    color: '#4C5963',
    fontSize: 11,
    fontWeight: '600',
  },

  summaryJobTitle: {
    color: '#10283A',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 3,
  },

  summaryDepartment: {
    color: '#596168',
    fontSize: 13,
    lineHeight: 19,
  },

  /* NOTIFICATION CARD */

  notificationCard: {
    width: '100%',
    minHeight: 69,
    backgroundColor: '#D8EBFF',
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
  },

  bellIcon: {
    width: 22,
    height: 22,
    marginRight: 9,
  },

  notificationContent: {
    flex: 1,
  },

  notificationTitle: {
    color: '#10283A',
    fontSize: 14,
    fontWeight: '800',
  },

  notificationDescription: {
    color: '#53616B',
    fontSize: 12,
    marginTop: 3,
  },

  /* BOTTOM ACTION */

  bottomContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 13,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEF2F6',
  },

  okayButton: {
    width: '100%',
    height: 55,
    borderRadius: 13,
    backgroundColor: '#173F5D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  okayButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  dashboardButton: {
    height: 53,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 7,
  },

  dashboardArrow: {
    color: '#48535B',
    fontSize: 22,
    marginRight: 7,
  },

  dashboardText: {
    color: '#48535B',
    fontSize: 14,
    fontWeight: '500',
  },

});

export default NonaktifkanSementaraScreen;