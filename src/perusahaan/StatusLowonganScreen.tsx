import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
} from 'react-native';
import { formatTimeWib, useLiveClock } from '../utils/time';
import { jobsApi } from '../services/jobs.api';

// ============================================================
// ASSETS
// ============================================================

const iconClose = require('../assets/perusahaan/statusLowongan/iconClose.png');
const iconSuccess = require('../assets/perusahaan/statusLowongan/iconSuccess.png');
const iconSummary = require('../assets/perusahaan/statusLowongan/iconSummary.png');
const iconCalendar = require('../assets/perusahaan/statusLowongan/iconCalendar.png');
const iconArrowRight = require('../assets/perusahaan/statusLowongan/iconArrowRight.png');

// ============================================================
// SCREEN
// ============================================================

const StatusLowonganScreen = ({navigation, route}: any) => {
  const jobId = route?.params?.jobId;
  const now = useLiveClock(1000);
  const [jobTitle, setJobTitle] = useState(
    route?.params?.jobTitle || 'Lowongan Kerja',
  );
  const [jobStatus, setJobStatus] = useState('Aktif Tayang');

  useEffect(() => {
    if (!jobId) {
      return;
    }
    let mounted = true;
    jobsApi
      .detail(jobId)
      .then(res => {
        if (!mounted || !res?.data) {
          return;
        }
        if (res.data.title) {
          setJobTitle(String(res.data.title));
        }
        if (res.data.status) {
          setJobStatus(
            String(res.data.status).toLowerCase() === 'closed'
              ? 'Ditutup / Nonaktif'
              : 'Aktif Tayang',
          );
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [jobId]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleDetail = () => {
    navigation.navigate('DetailLowongan', { jobId });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>

        {/* ========================================================
            HEADER
        ======================================================== */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={handleBack}
            activeOpacity={0.7}>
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

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* ======================================================
              SUCCESS ICON
          ====================================================== */}

          <View style={styles.successIconOuter}>
            <View style={styles.successIconMiddle}>
              <View style={styles.successIconInner}>
                <Image
                  source={iconSuccess}
                  style={styles.successIcon}
                  resizeMode="contain"
                />
              </View>
            </View>
          </View>

          {/* ======================================================
              SUCCESS MESSAGE
          ====================================================== */}

          <Text style={styles.successTitle}>
            Perubahan Berhasil Disimpan!
          </Text>

          <Text style={styles.successDescription}>
            Informasi dan kualifikasi lowongan {jobTitle} telah diperbarui di
            sistem POLAR dan portal mahasiswa.
          </Text>

          {/* ======================================================
              STATUS BADGE
          ====================================================== */}

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />

            <Text style={styles.statusText}>
              Status: {jobStatus} • Terverifikasi Kampus
            </Text>
          </View>

          {/* ======================================================
              SUMMARY CARD
          ====================================================== */}

          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View style={styles.summaryTitleRow}>
                <Image
                  source={iconSummary}
                  style={styles.summaryIcon}
                  resizeMode="contain"
                />

                <Text style={styles.summaryTitle}>
                  Ringkasan Pembaruan
                </Text>
              </View>

              <View style={styles.timeBadge}>
                <Text style={styles.timeText}>
                  Hari ini, {formatTimeWib(now, true)}
                </Text>
              </View>
            </View>

            {/* TENGGAT */}

            <View style={styles.deadlineRow}>
              <View style={styles.deadlineLeft}>
                <Image
                  source={iconCalendar}
                  style={styles.calendarIcon}
                  resizeMode="contain"
                />

                <Text style={styles.deadlineLabel}>
                  Tenggat Lamaran
                </Text>
              </View>

              <Text style={styles.deadlineValue}>
                30 November 2024
              </Text>
            </View>
          </View>

          {/* ======================================================
              DETAIL BUTTON
          ====================================================== */}

          <TouchableOpacity
            style={styles.detailButton}
            onPress={handleDetail}
            activeOpacity={0.85}>
            <Text style={styles.detailButtonText}>
              Lihat Detail Lowongan
            </Text>

            <Image
              source={iconArrowRight}
              style={styles.arrowIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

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
    backgroundColor: '#FFFFFF',
  },

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // ============================================================
  // HEADER
  // ============================================================

  header: {
    height: 88,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 25,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',
  },

  closeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
    marginTop: 10,
  },

  closeIcon: {
    width: 20,
    height: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10283A',
    marginTop: 10,
  },

  // ============================================================
  // SCROLL
  // ============================================================

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 10,
    paddingBottom: 20,
    alignItems: 'center',
  },

  // ============================================================
  // SUCCESS ICON
  // ============================================================

  successIconOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F0F9FF',
    borderWidth: 8,
    borderColor: '#E4F2FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 0,
    marginBottom: 8,
  },

  successIconMiddle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#D8F4F1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  successIconInner: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#063F48',
    alignItems: 'center',
    justifyContent: 'center',
  },

  successIcon: {
    width: 23,
    height: 23,
  },

  // ============================================================
  // SUCCESS TEXT
  // ============================================================

  successTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#10283A',
    textAlign: 'center',
    marginTop: 0,
    marginBottom: 5,
  },

  successDescription: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '400',
    color: '#535A60',
    textAlign: 'center',
    marginBottom: 11,
  },

  // ============================================================
  // STATUS BADGE
  // ============================================================

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DDEEFF',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 24,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#2E6B8D',
    marginRight: 6,
  },

  statusText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#315B76',
  },

  // ============================================================
  // SUMMARY CARD
  // ============================================================

  summaryCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#EDF0F2',
    paddingHorizontal: 15,
    paddingTop: 13,
    paddingBottom: 14,
    marginBottom: 15,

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
    marginBottom: 13,
  },

  summaryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  summaryIcon: {
    width: 19,
    height: 19,
    marginRight: 5,
  },

  summaryTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#10283A',
  },

  timeBadge: {
    backgroundColor: '#F1F3F5',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 5,
  },

  timeText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#56616A',
  },

  // ============================================================
  // DEADLINE
  // ============================================================

  deadlineRow: {
    minHeight: 41,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F5F9FC',
    borderRadius: 8,
    paddingHorizontal: 10,
  },

  deadlineLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  calendarIcon: {
    width: 19,
    height: 19,
    marginRight: 8,
  },

  deadlineLabel: {
    fontSize: 13,
    color: '#59636B',
  },

  deadlineValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10283A',
  },

  // ============================================================
  // DETAIL BUTTON
  // ============================================================

  detailButton: {
    width: '100%',
    height: 45,
    borderRadius: 11,
    backgroundColor: '#173F5D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  arrowIcon: {
    width: 19,
    height: 19,
    marginLeft: 7,
    tintColor: '#FFFFFF',
  },

  bottomSpace: {
    height: 30,
  },
});

export default StatusLowonganScreen;