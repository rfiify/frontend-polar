import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import PerusahaanNavbar from './PerusahaanNavbar';

const logoPolar = require('../assets/logoPolar.png');

const iconBell = require('../assets/iconBell.png');
const iconProfile = require('../assets/iconProfile.png');

const iconCompany = require('../assets/perusahaan/iconCompany.png');
const iconVerified = require('../assets/perusahaan/iconVerified.png');

const iconBriefcase = require('../assets/perusahaan/iconBriefcase.png');
const iconUsers = require('../assets/perusahaan/iconUsers.png');
const iconVerification = require('../assets/perusahaan/iconVerification.png');

const iconList = require('../assets/perusahaan/iconList.png');
const iconApplicant = require('../assets/perusahaan/iconApplicant.png');
const iconClock = require('../assets/perusahaan/iconClock.png');
const iconCheck = require('../assets/perusahaan/iconCheck.png');

const DashboardPerusahaan = ({navigation}: any) => {
  // ============================================================
  // STATE
  // ============================================================

  const [companyName, setCompanyName] = useState(
    'PT Contoh Perusahaan',
  );

  // Statistik dari backend
  const [totalJobs, setTotalJobs] = useState(0);
  const [totalApplicants, setTotalApplicants] = useState(0);
  const [pendingVerification, setPendingVerification] = useState(0);

  // Notifikasi dari backend
  const [notifications, setNotifications] = useState<any[]>([]);

  // ============================================================
  // HELPER ICON NOTIFIKASI
  // ============================================================

  const getNotificationIcon = (type: string) => {
    const notificationType = String(type || '').toUpperCase();

    // Notifikasi pelamar
    if (
      notificationType.includes('APPLICATION') ||
      notificationType.includes('APPLICANT') ||
      notificationType.includes('PELAMAR')
    ) {
      return iconApplicant;
    }

    // Notifikasi verifikasi
    if (
      notificationType.includes('VERIFICATION') ||
      notificationType.includes('VERIFY') ||
      notificationType.includes('VERIFIKASI')
    ) {
      return iconVerification;
    }

    // Notifikasi berhasil / sukses
    if (
      notificationType.includes('SUCCESS') ||
      notificationType.includes('SUCCESSFUL') ||
      notificationType.includes('APPROVED') ||
      notificationType.includes('ACCEPTED') ||
      notificationType.includes('BERHASIL')
    ) {
      return iconCheck;
    }

    // Notifikasi lowongan
    if (
      notificationType.includes('JOB') ||
      notificationType.includes('LOWONGAN')
    ) {
      return iconBriefcase;
    }

    // Default
    return iconApplicant;
  };

  // ============================================================
  // HELPER WAKTU NOTIFIKASI
  // ============================================================

  const getTimeAgo = (dateString: string) => {
    if (!dateString) {
      return '';
    }

    const notificationDate = new Date(dateString);
    const now = new Date();

    const differenceInSeconds = Math.floor(
      (now.getTime() - notificationDate.getTime()) / 1000,
    );

    if (differenceInSeconds < 0) {
      return 'baru saja';
    }

    if (differenceInSeconds < 60) {
      return 'baru saja';
    }

    const minutes = Math.floor(
      differenceInSeconds / 60,
    );

    if (minutes < 60) {
      return `${minutes} menit lalu`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return `${hours} jam lalu`;
    }

    const days = Math.floor(hours / 24);

    if (days < 7) {
      return `${days} hari lalu`;
    }

    const weeks = Math.floor(days / 7);

    if (weeks < 4) {
      return `${weeks} minggu lalu`;
    }

    const months = Math.floor(days / 30);

    if (months < 12) {
      return `${months} bulan lalu`;
    }

    const years = Math.floor(days / 365);

    return `${years} tahun lalu`;
  };

  // ============================================================
  // AMBIL DATA PROFILE + STATISTIK + NOTIFIKASI
  // ============================================================

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const token = await AsyncStorage.getItem(
          'accessToken',
        );

        if (!token) {
          console.log(
            'ACCESS TOKEN TIDAK DITEMUKAN',
          );
          return;
        }

        // ========================================================
        // PROFILE PERUSAHAAN
        // ========================================================

        try {
          const profileResponse = await fetch(
            'http://10.0.2.2:5000/me/profile',
            {
              method: 'GET',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
            },
          );

          const profileResult =
            await profileResponse.json();

          console.log(
            'PROFILE DASHBOARD:',
            profileResult,
          );

          if (
            profileResponse.ok &&
            profileResult.success
          ) {
            if (profileResult.data?.company_name) {
              setCompanyName(
                profileResult.data.company_name,
              );
            }
          } else {
            console.log(
              'GAGAL MENGAMBIL PROFILE:',
              profileResult.message,
            );
          }
        } catch (error) {
          console.log(
            'PROFILE DASHBOARD ERROR:',
            error,
          );
        }

        // ========================================================
        // STATISTIK PERUSAHAAN
        // ========================================================

        try {
          const statsResponse = await fetch(
            'http://10.0.2.2:5000/jobs/company/stats',
            {
              method: 'GET',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
            },
          );

          const statsResult =
            await statsResponse.json();

          console.log(
            'JOB STATS DASHBOARD:',
            statsResult,
          );

          if (
            !statsResponse.ok ||
            !statsResult.success
          ) {
            console.log(
              'GAGAL MENGAMBIL STATISTIK:',
              statsResult.message,
            );
          } else {
            // Total lowongan
            setTotalJobs(
              statsResult.data?.totalJobs ?? 0,
            );

            // Total seluruh pelamar
            setTotalApplicants(
              statsResult.data?.totalApplicants ?? 0,
            );

            // Pelamar yang masih perlu diverifikasi
            setPendingVerification(
              statsResult.data
                ?.pendingVerification ?? 0,
            );
          }
        } catch (error) {
          console.log(
            'JOB STATS DASHBOARD ERROR:',
            error,
          );
        }

        // ========================================================
        // NOTIFIKASI TERBARU
        // ========================================================

        try {
          const notificationResponse =
            await fetch(
              'http://10.0.2.2:5000/me/notifications',
              {
                method: 'GET',
                headers: {
                  Authorization: `Bearer ${token}`,
                  'Content-Type': 'application/json',
                },
              },
            );

          const notificationResult =
            await notificationResponse.json();

          console.log(
            'NOTIFIKASI DASHBOARD:',
            notificationResult,
          );

          if (
            !notificationResponse.ok ||
            !notificationResult.success
          ) {
            console.log(
              'GAGAL MENGAMBIL NOTIFIKASI:',
              notificationResult.message,
            );

            setNotifications([]);
            return;
          }

          const notificationData =
            Array.isArray(
              notificationResult.data,
            )
              ? notificationResult.data
              : [];

          setNotifications(
            notificationData.slice(0, 3),
          );
        } catch (error) {
          console.log(
            'NOTIFIKASI DASHBOARD ERROR:',
            error,
          );

          setNotifications([]);
        }
      } catch (error) {
        console.log(
          'DASHBOARD DATA ERROR:',
          error,
        );
      }
    };

    loadDashboardData();
  }, []);

  // ============================================================
  // HITUNG APAKAH ADA NOTIFIKASI BELUM DIBACA
  // ============================================================

  const hasUnreadNotification =
    notifications.some(
      notification =>
        notification?.is_read === false ||
        notification?.is_read === 0,
    );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFD"
        translucent={false}
      />

      {/* =========================================================
          HEADER
      ========================================================= */}

      <View style={styles.header}>
        <View style={styles.headerLeft}>

          {/* LOGO POLAR */}
          <Image
            source={logoPolar}
            style={styles.logoPolar}
            resizeMode="contain"
          />

          <View style={styles.headerInfo}>
            <View style={styles.polarRow}>

              <Text style={styles.polarText}>
                POLAR
              </Text>

              <View style={styles.mitraBadge}>
                <Text style={styles.mitraText}>
                  Mitra
                </Text>
              </View>

            </View>

            <Text style={styles.berandaText}>
              Beranda
            </Text>
          </View>
        </View>

        {/* HEADER KANAN */}
        <View style={styles.headerRight}>

          {/* NOTIFIKASI */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.notificationButton}
            onPress={() =>
              navigation.navigate(
                'NotifikasiPerusahaan',
              )
            }>

            <Image
              source={iconBell}
              style={styles.bellImage}
              resizeMode="contain"
            />

            {/* TITIK NOTIFIKASI */}
            {hasUnreadNotification && (
              <View
                style={
                  styles.headerNotificationDot
                }
              />
            )}

          </TouchableOpacity>

          {/* PROFILE */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.profileButton}
            onPress={() =>
              navigation.navigate(
                'ProfilPerusahaan',
              )
            }>

            <Image
              source={iconProfile}
              style={styles.profileImage}
              resizeMode="contain"
            />

          </TouchableOpacity>
        </View>
      </View>

      {/* =========================================================
          CONTENT
      ========================================================= */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          styles.scrollContent
        }>

        {/* =========================================================
            WELCOME CARD
        ========================================================= */}

        <View style={styles.welcomeCard}>

          <View style={styles.companyIcon}>
            <Image
              source={iconCompany}
              style={styles.companyIconImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.welcomeContent}>

            <Text style={styles.welcomeText}>
              Selamat datang,
            </Text>

            <View style={styles.companyNameRow}>

              <Text
                numberOfLines={1}
                style={styles.companyName}>
                {companyName}
              </Text>

              <Image
                source={iconVerified}
                style={styles.verifiedImage}
                resizeMode="contain"
              />

            </View>

            <View
              style={styles.recruitmentBadge}>

              <Text
                style={styles.recruitmentText}>
                Mitra Rekrutmen Polinela
              </Text>

            </View>

          </View>

          <View style={styles.activeDot} />

        </View>

        {/* =========================================================
            RINGKASAN REKRUTMEN
        ========================================================= */}

        <View style={styles.sectionHeader}>

          <View style={styles.sectionHeaderLeft}>

            <Text style={styles.sectionTitle}>
              Ringkasan Rekrutmen
            </Text>

            <Text style={styles.sectionSubtitle}>
              Status rekrutmen aktif saat ini
            </Text>

          </View>

          <View style={styles.realtimeBadge}>

            <Text style={styles.realtimeText}>
              Realtime
            </Text>

          </View>

        </View>

        {/* =========================================================
            STATISTIK
        ========================================================= */}

        <View style={styles.statsRow}>

          {/* LOWONGAN */}
          <View style={styles.statCard}>

            <View style={styles.statTop}>

              <View style={styles.darkIcon}>

                <Image
                  source={iconBriefcase}
                  style={styles.statIconImage}
                  resizeMode="contain"
                />

              </View>

              <Text style={styles.statStatus}>
                Aktif
              </Text>

            </View>

            <Text style={styles.statNumber}>
              {totalJobs}
            </Text>

            <Text style={styles.statTitle}>
              Lowongan
              {'\n'}
              Terpasang
            </Text>

            <Text style={styles.statDescription}>
              Sedang tayang
            </Text>

          </View>

          {/* TOTAL PELAMAR */}
          <View style={styles.statCard}>

            <View style={styles.statTop}>

              <View style={styles.blueIcon}>

                <Image
                  source={iconUsers}
                  style={styles.statIconImage}
                  resizeMode="contain"
                />

              </View>

              <Text style={styles.statStatus}>
                +4 hr ini
              </Text>

            </View>

            <Text style={styles.statNumber}>
              {totalApplicants}
            </Text>

            <Text style={styles.statTitle}>
              Total Pelamar
            </Text>

            <Text style={styles.statDescription}>
              Semua lowongan
            </Text>

          </View>

        </View>

        {/* =========================================================
            PERLU DIVERIFIKASI
        ========================================================= */}

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.verificationCard}>

          <View style={styles.verificationIcon}>

            <Image
              source={iconVerification}
              style={styles.verificationImage}
              resizeMode="contain"
            />

          </View>

          <View style={styles.verificationContent}>

            <View style={styles.verificationTop}>

              <Text
                style={styles.verificationNumber}>
                {pendingVerification}
              </Text>

              <View style={styles.actionBadge}>

                <Text style={styles.actionText}>
                  Tindakan Diperlukan
                </Text>

              </View>

            </View>

            <Text style={styles.verificationTitle}>
              Perlu Diverifikasi
            </Text>

            <Text
              style={styles.verificationDescription}>
              Pelamar menunggu verifikasi & tinjauan
              {'\n'}
              dokumen
            </Text>

          </View>

          <View style={styles.verificationArrow}>

            <Text style={styles.arrowText}>
              →
            </Text>

          </View>

        </TouchableOpacity>

        {/* =========================================================
            MANAJEMEN LOWONGAN
        ========================================================= */}

        <View style={styles.managementHeader}>

          <Text style={styles.managementTitle}>
            Manajemen Lowongan
          </Text>

          <Text style={styles.quickAccess}>
            Akses Cepat
          </Text>

        </View>

        {/* TAMBAH LOWONGAN */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.addJobButton}
          onPress={() =>
            navigation.navigate(
              'TambahLowongan',
            )
          }>

          <View style={styles.addJobIcon}>
            <Text style={styles.addJobPlus}>+</Text>
          </View>

          <Text style={styles.addJobText}>
            Tambah Lowongan Baru
          </Text>

        </TouchableOpacity>

        {/* LIHAT SEMUA */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.allJobsCard}
          onPress={() =>
            navigation.navigate(
              'LowonganPerusahaan',
            )
          }>

          <View style={styles.allJobsIcon}>

            <Image
              source={iconList}
              style={styles.allJobsIconImage}
              resizeMode="contain"
            />

          </View>

          <View style={styles.allJobsContent}>

            <Text style={styles.allJobsTitle}>
              Lihat Semua Lowongan
            </Text>

            <Text
              style={styles.allJobsDescription}>
              Kelola dan pantau lowongan perusahaan
            </Text>

          </View>

          <Text style={styles.chevron}>
            ›
          </Text>

        </TouchableOpacity>

        {/* =========================================================
            NOTIFIKASI
        ========================================================= */}

        <View style={styles.notificationHeader}>

          <View style={styles.notificationTitleRow}>

            <Text style={styles.notificationTitle}>
              Notifikasi Terbaru
            </Text>

            {hasUnreadNotification && (
              <View style={styles.titleDot} />
            )}

          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate(
                'NotifikasiPerusahaan',
              )
            }>

            <Text style={styles.seeAll}>
              Lihat Semua
            </Text>

          </TouchableOpacity>

        </View>

        {/* =========================================================
            NOTIFIKASI DARI BACKEND
        ========================================================= */}

        {notifications.length > 0 ? (
          notifications.map(
            (notification, index) => {
              const notificationMessage =
                notification?.message ||
                notification?.title ||
                'Ada notifikasi baru.';

              const notificationTime =
                getTimeAgo(
                  notification?.created_at,
                );

              const notificationIcon =
                getNotificationIcon(
                  notification?.type,
                );

              const isUnread =
                notification?.is_read ===
                  false ||
                notification?.is_read === 0;

              return (
                <TouchableOpacity
                  key={
                    notification?.id ??
                    `notification-${index}`
                  }
                  activeOpacity={0.85}
                  style={
                    styles.notificationCard
                  }
                  onPress={() =>
                    navigation.navigate(
                      'NotifikasiPerusahaan',
                    )
                  }>

                  {/* ICON */}
                  <View
                    style={
                      styles.notificationIcon
                    }>

                    <Image
                      source={notificationIcon}
                      style={
                        styles.notificationImage
                      }
                      resizeMode="contain"
                    />

                  </View>

                  {/* CONTENT */}
                  <View
                    style={
                      styles.notificationContent
                    }>

                    <Text
                      style={
                        styles.notificationMessage
                      }
                      numberOfLines={2}>

                      {notificationMessage}

                    </Text>

                    <View
                      style={styles.timeRow}>

                      <Image
                        source={iconClock}
                        style={
                          styles.timeImage
                        }
                        resizeMode="contain"
                      />

                      <Text
                        style={styles.timeText}>

                        {notificationTime}

                      </Text>

                    </View>

                  </View>

                  {/* UNREAD DOT */}
                  {isUnread && (
                    <View
                      style={
                        styles.notificationDot
                      }
                    />
                  )}

                </TouchableOpacity>
              );
            },
          )
        ) : (
          <View
            style={styles.emptyNotificationCard}>

            <View
              style={
                styles.emptyNotificationIcon
              }>

              <Image
                source={iconBell}
                style={
                  styles.emptyNotificationImage
                }
                resizeMode="contain"
              />

            </View>

            <View
              style={
                styles.emptyNotificationContent
              }>

              <Text
                style={
                  styles.emptyNotificationTitle
                }>

                Belum ada notifikasi

              </Text>

              <Text
                style={
                  styles.emptyNotificationDescription
                }>

                Notifikasi terbaru akan muncul di sini.

              </Text>

            </View>

          </View>
        )}

        <View style={styles.bottomSpacer} />

      </ScrollView>

      {/* =========================================================
          BOTTOM NAVIGATION
      ========================================================= */}

      <PerusahaanNavbar
        navigation={navigation}
        activeScreen="DashboardPerusahaan"
      />

    </SafeAreaView>
  );
};

export default DashboardPerusahaan;

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // ============================================================
  // HEADER
  // ============================================================

  header: {
    height: 108,
    backgroundColor: '#F8FAFD',

    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',

    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 14,

    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoPolar: {
    width: 43,
    height: 43,
  },

  headerInfo: {
    marginLeft: 9,
  },

  polarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  polarText: {
    color: '#082F47',
    fontSize: 21,
    lineHeight: 23,
    fontWeight: '800',
  },

  mitraBadge: {
    marginLeft: 6,

    backgroundColor: '#C6E2F8',

    paddingHorizontal: 8,
    paddingVertical: 3,

    borderRadius: 9,
  },

  mitraText: {
    color: '#326B8A',
    fontSize: 11,
    fontWeight: '700',
  },

  berandaText: {
    color: '#555C61',
    fontSize: 12,
    marginTop: 2,
  },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  notificationButton: {
    width: 38,
    height: 40,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 7,
  },

  bellImage: {
    width: 25,
    height: 25,
  },

  headerNotificationDot: {
    position: 'absolute',

    width: 6,
    height: 6,

    borderRadius: 3,

    backgroundColor: '#326B8A',

    top: 4,
    right: 2,
  },

  profileButton: {
    width: 40,
    height: 40,

    borderRadius: 20,

    backgroundColor: '#002D46',

    alignItems: 'center',
    justifyContent: 'center',
  },

  profileImage: {
    width: 24,
    height: 24,
  },

  // ============================================================
  // CONTENT
  // ============================================================

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 19,
    paddingBottom: 18,
  },

  // ============================================================
  // WELCOME CARD
  // ============================================================

  welcomeCard: {
    minHeight: 112,

    borderRadius: 15,

    borderWidth: 1,
    borderColor: '#F0F1F2',

    backgroundColor: '#FFFFFF',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 14,
    paddingVertical: 14,
  },

  companyIcon: {
    width: 53,
    height: 53,

    borderRadius: 12,

    backgroundColor: '#173F5B',

    alignItems: 'center',
    justifyContent: 'center',
  },

  companyIconImage: {
    width: 31,
    height: 31,
  },

  welcomeContent: {
    flex: 1,
    marginLeft: 11,
  },

  welcomeText: {
    color: '#4E555A',
    fontSize: 13,
    lineHeight: 16,
  },

  companyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  companyName: {
    color: '#082F47',
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '800',
    flexShrink: 1,
  },

  verifiedImage: {
    width: 20,
    height: 20,
    marginLeft: 4,
  },

  recruitmentBadge: {
    alignSelf: 'flex-start',

    marginTop: 5,

    backgroundColor: '#B9DFF8',

    paddingHorizontal: 9,
    paddingVertical: 4,

    borderRadius: 9,
  },

  recruitmentText: {
    color: '#326B8A',
    fontSize: 10,
    fontWeight: '700',
  },

  activeDot: {
    width: 10,
    height: 10,

    borderRadius: 5,

    backgroundColor: '#00585A',

    marginLeft: 5,
  },

  // ============================================================
  // RINGKASAN REKRUTMEN
  // ============================================================

  sectionHeader: {
    marginTop: 27,
    marginBottom: 12,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  sectionHeaderLeft: {
    flex: 1,
  },

  sectionTitle: {
    color: '#082F47',

    fontSize: 20,
    lineHeight: 24,

    fontWeight: '800',
  },

  sectionSubtitle: {
    color: '#555C61',

    fontSize: 12,
    lineHeight: 15,

    marginTop: 3,
  },

  realtimeBadge: {
    backgroundColor: '#D6EAFB',

    paddingHorizontal: 10,
    paddingVertical: 6,

    borderRadius: 11,

    marginLeft: 5,
  },

  realtimeText: {
    color: '#4D555A',

    fontSize: 10,
    fontWeight: '600',
  },

  // ============================================================
  // STATISTIK
  // ============================================================

  statsRow: {
    flexDirection: 'row',
    gap: 9,
  },

  statCard: {
    flex: 1,

    height: 151,

    borderRadius: 14,

    borderWidth: 1,
    borderColor: '#F0F1F2',

    backgroundColor: '#FFFFFF',

    padding: 13,
  },

  statTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  darkIcon: {
    width: 41,
    height: 41,

    borderRadius: 10,

    backgroundColor: '#173F5B',

    alignItems: 'center',
    justifyContent: 'center',
  },

  blueIcon: {
    width: 41,
    height: 41,

    borderRadius: 10,

    backgroundColor: '#A9D9FA',

    alignItems: 'center',
    justifyContent: 'center',
  },

  statIconImage: {
    width: 25,
    height: 25,
  },

  statStatus: {
    color: '#326B8A',

    fontSize: 10,
    fontWeight: '700',
  },

  statNumber: {
    color: '#062D47',

    fontSize: 30,
    lineHeight: 33,

    fontWeight: '900',

    marginTop: 10,
  },

  statTitle: {
    color: '#173F5B',

    fontSize: 14,
    lineHeight: 18,

    fontWeight: '800',

    marginTop: 2,
  },

  statDescription: {
    color: '#737A7F',

    fontSize: 10,

    marginTop: 4,
  },

  // ============================================================
  // VERIFIKASI
  // ============================================================

  verificationCard: {
    minHeight: 123,

    marginTop: 14,

    borderRadius: 15,

    backgroundColor: '#EAF4FF',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 13,
    paddingVertical: 13,
  },

  verificationIcon: {
    width: 45,
    height: 45,

    borderRadius: 12,

    backgroundColor: '#C5E4FA',

    alignItems: 'center',
    justifyContent: 'center',
  },

  verificationImage: {
    width: 27,
    height: 27,
  },

  verificationContent: {
    flex: 1,
    marginLeft: 11,
  },

  verificationTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  verificationNumber: {
    color: '#173F5B',

    fontSize: 25,
    fontWeight: '900',
  },

  actionBadge: {
    marginLeft: 8,

    backgroundColor: '#C6E2F8',

    paddingHorizontal: 8,
    paddingVertical: 4,

    borderRadius: 10,
  },

  actionText: {
    color: '#326B8A',

    fontSize: 9,
    fontWeight: '700',
  },

  verificationTitle: {
    color: '#173F5B',

    fontSize: 16,
    fontWeight: '800',

    marginTop: 2,
  },

  verificationDescription: {
    color: '#65717A',

    fontSize: 10,
    lineHeight: 15,

    marginTop: 3,
  },

  verificationArrow: {
    width: 45,
    height: 45,

    borderRadius: 23,

    backgroundColor: '#DCEEFF',

    alignItems: 'center',
    justifyContent: 'center',
  },

  arrowText: {
    color: '#173F5B',

    fontSize: 27,
    fontWeight: '300',
  },

  // ============================================================
  // MANAJEMEN LOWONGAN
  // ============================================================

  managementHeader: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: 27,
    marginBottom: 11,
  },

  managementTitle: {
    color: '#082F47',

    fontSize: 19,
    fontWeight: '800',
  },

  quickAccess: {
    color: '#777E83',

    fontSize: 11,
    fontWeight: '500',
  },

  addJobButton: {
    height: 58,

    borderRadius: 11,

    backgroundColor: '#103F5D',

    flexDirection: 'row',
    alignItems: 'center',

    justifyContent: 'center',

    paddingHorizontal: 15,
  },

  addJobIcon: {
    width: 20,
    height: 20,
    borderRadius: 9,
    borderWidth: 1.8,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  addJobPlus: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 14,
  },

  addJobText: {
    color: '#FFFFFF',

    fontSize: 15,
    fontWeight: '700',
  },

  allJobsCard: {
    minHeight: 73,

    marginTop: 10,

    borderRadius: 13,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: '#EEF1F4',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 12,
  },

  allJobsIcon: {
    width: 42,
    height: 42,

    borderRadius: 11,

    backgroundColor: '#E5F2FC',

    alignItems: 'center',
    justifyContent: 'center',
  },

  allJobsIconImage: {
    width: 24,
    height: 24,
  },

  allJobsContent: {
    flex: 1,
    marginLeft: 10,
  },

  allJobsTitle: {
    color: '#173F5B',

    fontSize: 14,
    fontWeight: '800',
  },

  allJobsDescription: {
    color: '#777E83',

    fontSize: 10,

    marginTop: 4,
  },

  chevron: {
    color: '#777E83',

    fontSize: 29,
    fontWeight: '300',

    marginLeft: 7,
  },

  // ============================================================
  // NOTIFIKASI
  // ============================================================

  notificationHeader: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: 27,
    marginBottom: 10,
  },

  notificationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  notificationTitle: {
    color: '#082F47',

    fontSize: 19,
    fontWeight: '800',
  },

  titleDot: {
    width: 7,
    height: 7,

    borderRadius: 4,

    backgroundColor: '#326B8A',

    marginLeft: 7,
  },

  seeAll: {
    color: '#326B8A',

    fontSize: 11,
    fontWeight: '600',
  },

  notificationCard: {
    minHeight: 78,

    borderRadius: 13,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: '#EEF1F4',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 12,

    marginBottom: 8,
  },

  notificationIcon: {
    width: 42,
    height: 42,

    borderRadius: 11,

    backgroundColor: '#E5F2FC',

    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationImage: {
    width: 24,
    height: 24,
  },

  notificationContent: {
    flex: 1,
    marginLeft: 10,
  },

  notificationMessage: {
    color: '#173F5B',

    fontSize: 12,
    lineHeight: 17,

    fontWeight: '600',
  },

  timeRow: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 5,
  },

  timeImage: {
    width: 13,
    height: 13,

    marginRight: 4,
  },

  timeText: {
    color: '#777E83',

    fontSize: 9,
  },

  notificationDot: {
    width: 7,
    height: 7,

    borderRadius: 4,

    backgroundColor: '#326B8A',

    marginLeft: 6,
  },

  // ============================================================
  // EMPTY NOTIFICATION
  // ============================================================

  emptyNotificationCard: {
    minHeight: 78,

    borderRadius: 13,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: '#EEF1F4',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 12,
  },

  emptyNotificationIcon: {
    width: 42,
    height: 42,

    borderRadius: 11,

    backgroundColor: '#E5F2FC',

    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyNotificationImage: {
    width: 22,
    height: 22,
  },

  emptyNotificationContent: {
    flex: 1,
    marginLeft: 10,
  },

  emptyNotificationTitle: {
    color: '#173F5B',

    fontSize: 12,
    fontWeight: '700',
  },

  emptyNotificationDescription: {
    color: '#777E83',

    fontSize: 10,

    marginTop: 4,
  },

  // ============================================================
  // BOTTOM
  // ============================================================

  bottomSpacer: {
    height: 20,
  },

});