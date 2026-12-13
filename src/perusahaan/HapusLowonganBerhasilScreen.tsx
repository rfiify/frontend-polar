import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
} from 'react-native';
import { formatTimeWib, useLiveClock } from '../utils/time';

/* ============================================================
  ASSETS
============================================================ */

// HEADER
const iconClose = require('../assets/perusahaan/statusLowongan/iconClose.png');

// ICON STATUS HAPUS
const iconDelete = require('../assets/perusahaan/iconDelete.png');

// ICON AUDIT
const iconAudit = require('../assets/perusahaan/statusLowongan/iconAudit.png');

// LOGO POLAR VERIFIED
const logoPolarVerified = require('../assets/perusahaan/statusLowongan/logoPolarVerified.png');

// ============================================================
// SCREEN
// ============================================================

const HapusLowonganBerhasilScreen = ({navigation, route}: any) => {
  const jobTitle = route?.params?.jobTitle || 'Lowongan Kerja';
  const now = useLiveClock(1000);
  const handleClose = () => {
    navigation.goBack();
  };

  const handleOkay = () => {
    navigation.navigate('DashboardPerusahaan');
  };

  const handleDashboard = () => {
    navigation.navigate('DashboardPerusahaan');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
        translucent={false}
      />

      <View style={styles.container}>

        {/* ======================================================
            HEADER
        ====================================================== */}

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

        {/* ======================================================
            CONTENT
        ====================================================== */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* ====================================================
              DELETE SUCCESS LOGO
          ==================================================== */}

          <View style={styles.deleteLogoWrapper}>

            <View style={styles.deleteLogoOuter}>
              <View style={styles.deleteLogoInner}>
                <Image
                  source={iconDelete}
                  style={styles.deleteIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.verifiedBadge}>
              {logoPolarVerified ? (
                <Image
                  source={logoPolarVerified}
                  style={styles.verifiedLogo}
                  resizeMode="contain"
                />
              ) : (
                <>
                  <Text style={styles.verifiedPolar}>
                    POLAR
                  </Text>
                  <Text style={styles.verifiedText}>
                    Verified
                  </Text>
                </>
              )}
            </View>
          </View>

          {/* ====================================================
              STATUS BADGE
          ==================================================== */}

          <View style={styles.statusBadge}>
            <Text style={styles.statusCircle}>
              ⊗
            </Text>

            <Text style={styles.statusText}>
              Status: Dihapus
            </Text>
          </View>

          {/* ====================================================
              TITLE
          ==================================================== */}

          <Text style={styles.successTitle}>
            Lowongan Berhasil Dihapus!
          </Text>

          <Text style={styles.successDescription}>
            Posisi{' '}
            <Text style={styles.jobName}>
              {jobTitle}
            </Text>{' '}
            telah resmi dihapus dari direktori
            {'\n'}publik POLAR.
          </Text>

          {/* ====================================================
              AUDIT CARD
          ==================================================== */}

          <View style={styles.auditCard}>

            <View style={styles.auditHeader}>
              <View style={styles.auditTitleRow}>

                <Image
                  source={iconAudit}
                  style={styles.auditIcon}
                  resizeMode="contain"
                />

                <Text style={styles.auditTitle}>
                  Ringkasan Audit Penghapusan
                </Text>

              </View>

              <View style={styles.auditIdBadge}>
                <Text style={styles.auditIdText}>
                  ID #POL-8921
                </Text>
              </View>
            </View>

            {/* POSISI */}

            <View style={styles.auditRow}>
              <Text style={styles.auditLabel}>
                Posisi Pekerjaan
              </Text>

              <Text style={styles.auditValue}>
                Frontend Web Dev
              </Text>
            </View>

            {/* WAKTU */}

            <View style={styles.auditRow}>
              <Text style={styles.auditLabel}>
                Waktu Eksekusi
              </Text>

              <Text style={styles.auditValueNormal}>
                Hari ini, {formatTimeWib(now, true)}
              </Text>
            </View>

            {/* VISIBILITAS */}

            <View style={styles.auditRow}>
              <Text style={styles.auditLabel}>
                Visibilitas Publik
              </Text>

              <View style={styles.visibilityValue}>
                <View style={styles.visibilityDot} />

                <Text style={styles.visibilityText}>
                  Nonaktif Total
                </Text>
              </View>
            </View>

          </View>

          {/* ====================================================
              BUTTON
          ==================================================== */}

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.okayButton}
            onPress={handleOkay}>
            <Text style={styles.okayButtonText}>
              Oke
            </Text>
          </TouchableOpacity>

          {/* ====================================================
              BACK DASHBOARD
          ==================================================== */}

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

  /* ==========================================================
     HEADER
  ========================================================== */

  header: {
    height: 98,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 30,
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
    marginTop: 14,
  },

  closeIcon: {
    width: 20,
    height: 20,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#10283A',
    marginTop: 14,
  },

  /* ==========================================================
     SCROLL
  ========================================================== */

  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    paddingHorizontal: 21,
    paddingTop: 15,
    paddingBottom: 25,
    alignItems: 'center',
  },

  /* ==========================================================
     DELETE LOGO
  ========================================================== */

  deleteLogoWrapper: {
    width: 115,
    height: 103,
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
    marginBottom: 7,
  },

  deleteLogoOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFE5E5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteLogoInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#D12222',
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteIcon: {
    width: 28,
    height: 28,
    tintColor: '#FFFFFF',
  },

  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    minWidth: 76,
    height: 38,
    paddingHorizontal: 9,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10283A',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.10,
    shadowRadius: 3,
    elevation: 2,
  },

  verifiedLogo: {
    width: 72,
    height: 37,
  },

  verifiedPolar: {
    fontSize: 11,
    lineHeight: 12,
    fontWeight: '800',
    color: '#10283A',
  },

  verifiedText: {
    fontSize: 10,
    lineHeight: 11,
    fontWeight: '500',
    color: '#10283A',
  },

  /* ==========================================================
     STATUS BADGE
  ========================================================== */

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD8D8',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 10,
  },

  statusCircle: {
    color: '#D12222',
    fontSize: 14,
    fontWeight: '800',
    marginRight: 5,
  },

  statusText: {
    color: '#C91F1F',
    fontSize: 13,
    fontWeight: '700',
  },

  /* ==========================================================
     TITLE
  ========================================================== */

  successTitle: {
    color: '#10283A',
    fontSize: 23,
    lineHeight: 29,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
  },

  successDescription: {
    color: '#535A60',
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    marginBottom: 26,
  },

  jobName: {
    color: '#37424A',
    fontWeight: '600',
  },

  /* ==========================================================
     AUDIT CARD
  ========================================================== */

  auditCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#EEF0F3',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
    marginBottom: 17,

    shadowColor: '#10283A',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.035,
    shadowRadius: 5,
    elevation: 1,
  },

  auditHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },

  auditTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  auditIcon: {
    width: 18,
    height: 18,
    marginRight: 7,
  },

  auditTitle: {
    color: '#172E3F',
    fontSize: 15,
    fontWeight: '800',
  },

  auditIdBadge: {
    backgroundColor: '#EAF4FF',
    borderRadius: 9,
    paddingHorizontal: 7,
    paddingVertical: 3,
    marginLeft: 5,
  },

  auditIdText: {
    color: '#50616D',
    fontSize: 10.5,
    fontWeight: '600',
  },

  /* ==========================================================
     AUDIT ROW
  ========================================================== */

  auditRow: {
    minHeight: 31,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  auditLabel: {
    color: '#596168',
    fontSize: 13,
    fontWeight: '400',
  },

  auditValue: {
    color: '#172E3F',
    fontSize: 14,
    fontWeight: '800',
  },

  auditValueNormal: {
    color: '#263D4E',
    fontSize: 13,
    fontWeight: '500',
  },

  visibilityValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  visibilityDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#D12222',
    marginRight: 5,
  },

  visibilityText: {
    color: '#D12222',
    fontSize: 13,
    fontWeight: '600',
  },

  /* ==========================================================
     BUTTON
  ========================================================== */

  okayButton: {
    width: '100%',
    height: 43,
    borderRadius: 11,
    backgroundColor: '#173F5D',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  okayButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  /* ==========================================================
     DASHBOARD
  ========================================================== */

  dashboardButton: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dashboardArrow: {
    color: '#48535B',
    fontSize: 22,
    marginRight: 6,
  },

  dashboardText: {
    color: '#48535B',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default HapusLowonganBerhasilScreen;