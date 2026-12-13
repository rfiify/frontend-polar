import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { profileApi } from '../services/profile.api';
import { formatTimeWib, useLiveClock } from '../utils/time';

// ============================================================
// ASSETS
// ============================================================

// HEADER
const iconBack = require('../assets/perusahaan/statusPengajuanData/iconBack.png');

// SUCCESS HEADER
const iconHourglass = require('../assets/perusahaan/statusPengajuanData/iconHourglass.png');
const iconVerified = require('../assets/perusahaan/statusPengajuanData/iconVerified.png');
const iconWaiting = require('../assets/perusahaan/statusPengajuanData/iconWaiting.png');

// TIMELINE
const iconChecklist = require('../assets/perusahaan/statusPengajuanData/iconChecklist.png');
const iconCheckCircle = require('../assets/perusahaan/statusPengajuanData/iconCheckCircle.png');
const iconProgress = require('../assets/perusahaan/statusPengajuanData/iconProgress.png');

// DETAIL DATA
const iconNIB = require('../assets/perusahaan/statusPengajuanData/iconNIB.png');

// NOTIFICATION
const iconShield = require('../assets/perusahaan/statusPengajuanData/iconShield.png');

// HELP
const iconHelp = require('../assets/perusahaan/statusPengajuanData/iconHelp.png');


// ============================================================
// SCREEN
// ============================================================

const StatusPengajuanDataScreen = ({navigation}: any) => {
  const [companyName, setCompanyName] = useState('Perusahaan Mitra');
  const [companyAddress, setCompanyAddress] = useState('Belum diisi');
  const [verificationStatus, setVerificationStatus] = useState('PENDING');
  const now = useLiveClock(1000);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (!mounted || !res?.data) {
          return;
        }
        if (res.data.company_name) {
          setCompanyName(String(res.data.company_name));
        }
        if (res.data.address) {
          setCompanyAddress(String(res.data.address));
        }
        const status =
          res.data.verification_status || res.data.status_verification;
        if (status) {
          setVerificationStatus(String(status).toUpperCase());
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const statusLabel =
    verificationStatus === 'VERIFIED' || verificationStatus === 'APPROVED'
      ? 'Terverifikasi Admin Kampus'
      : verificationStatus === 'REJECTED'
        ? 'Perlu Perbaikan Berkas'
        : 'Menunggu Verifikasi Admin Kampus';

  return (
    <SafeAreaView style={styles.safeArea}>

      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>

        {/* ==================================================
            HEADER
            ================================================== */}

        <View style={styles.header}>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => navigation.goBack()}>

            <Image
              source={iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />

          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Status Pengajuan Data
          </Text>

        </View>


        {/* ==================================================
            CONTENT
            ================================================== */}

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>

          {/* ==================================================
              SUCCESS CARD
              ================================================== */}

          <View style={styles.successCard}>

            <View style={styles.successIconWrapper}>

              <View style={styles.hourglassCircle}>

                <Image
                  source={iconHourglass}
                  style={styles.hourglassIcon}
                  resizeMode="contain"
                />

              </View>

              <View style={styles.verifiedBadge}>

                <Image
                  source={iconVerified}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />

              </View>

            </View>


            {/* STATUS BADGE */}

            <View style={styles.waitingBadge}>

              <Image
                source={iconWaiting}
                style={styles.waitingIcon}
                resizeMode="contain"
              />

              <Text style={styles.waitingText}>
                {statusLabel}
              </Text>

            </View>


            {/* TITLE */}

            <Text style={styles.successTitle}>
              Pengajuan Berhasil{'\n'}
              Dikirim!
            </Text>


            {/* DESCRIPTION */}

            <Text style={styles.successDescription}>
              Pembaruan data profil & legalitas{' '}
              <Text style={styles.boldText}>
                {companyName}
              </Text>{' '}
              telah tercatat. Berkas saat ini dalam{'\n'}
              antrean validasi oleh Pusat Karier & Kemitraan{'\n'}
              Polinela.
            </Text>

          </View>


          {/* ==================================================
              TAHAPAN & ESTIMASI
              ================================================== */}

          <View style={styles.sectionHeader}>

            <View style={styles.sectionTitleWrapper}>

              <Image
                source={iconChecklist}
                style={styles.sectionIcon}
                resizeMode="contain"
              />

              <Text style={styles.sectionTitle}>
                TAHAPAN & ESTIMASI{'\n'}
                VALIDASI
              </Text>

            </View>

            <View style={styles.estimateBadge}>

              <Text style={styles.estimateText}>
                1–2 Hari{'\n'}
                Kerja
              </Text>

            </View>

          </View>


          {/* ==================================================
              TIMELINE CARD
              ================================================== */}

          <View style={styles.timelineCard}>

            {/* TIMELINE 1 */}

            <View style={styles.timelineItem}>

              <View style={styles.timelineLeft}>

                <View style={styles.timelineDoneCircle}>

                  <Image
                    source={iconCheckCircle}
                    style={styles.timelineDoneIcon}
                    resizeMode="contain"
                  />

                </View>

                <View style={styles.timelineLine} />

              </View>


              <View style={styles.timelineContent}>

                <View style={styles.timelineTitleRow}>

                  <Text style={styles.timelineTitle}>
                    Pengajuan Diterima Sistem
                  </Text>

                  <Text style={styles.timelineTime}>
                    {formatTimeWib(now, true)}
                  </Text>

                </View>

                <Text style={styles.timelineDescription}>
                  Dokumen formulir terenkripsi & tersimpan aman{'\n'}
                  pada log audit kemitraan Polinela.
                </Text>

              </View>

            </View>


            {/* TIMELINE 2 */}

            <View style={styles.timelineItem}>

              <View style={styles.timelineLeft}>

                <View style={styles.timelineProgressCircle}>

                  <Image
                    source={iconProgress}
                    style={styles.timelineProgressIcon}
                    resizeMode="contain"
                  />

                </View>

              </View>


              <View style={styles.timelineContent}>

                <View style={styles.timelineTitleRow}>

                  <Text style={styles.timelineTitle}>
                    Validasi Legalitas oleh Admin
                  </Text>

                  <View style={styles.processBadge}>

                    <Text style={styles.processText}>
                      Diproses
                    </Text>

                  </View>

                </View>

                <Text style={styles.timelineDescription}>
                  Pemeriksaan kesesuaian NIB, NPWP, dan SK{'\n'}
                  Kemenkumham oleh tim Career Center Polinela.
                </Text>

              </View>

            </View>

          </View>


          {/* ==================================================
              RINCIAN PERUBAHAN DATA
              ================================================== */}

          <View style={styles.detailHeader}>

            <View style={styles.detailTitleWrapper}>

              <Image
                source={iconChecklist}
                style={styles.detailIcon}
                resizeMode="contain"
              />

              <Text style={styles.detailTitle}>
                RINCIAN PERUBAHAN DATA
              </Text>

            </View>

            <View style={styles.attributeBadge}>

              <Text style={styles.attributeText}>
                4 Atribut
              </Text>

            </View>

          </View>


          {/* DATA 1 */}

          <View style={styles.dataCard}>

            <Text style={styles.dataLabel}>
              Nama Badan Usaha
            </Text>

            <Text style={styles.dataValue}>
              {companyName}
            </Text>

          </View>


          {/* DATA 2 */}

          <View style={styles.dataCard}>

            <Text style={styles.dataLabel}>
              NIB (OSS RBA)
            </Text>

            <View style={styles.dataValueRow}>

              <Text style={styles.dataValue}>
                {verificationStatus === 'APPROVED' ? 'Terverifikasi' : 'Sesuai dokumen NIB'}
              </Text>

              <Image
                source={iconNIB}
                style={styles.nibIcon}
                resizeMode="contain"
              />

            </View>

          </View>


          {/* DATA 3 */}

          <View style={styles.dataCard}>

            <Text style={styles.dataLabel}>
              NPWP Perusahaan
            </Text>

            <Text style={styles.dataValue}>
              {verificationStatus === 'APPROVED' ? 'Legalitas Tervalidasi' : 'Menunggu Validasi Berkas'}
            </Text>

          </View>


          {/* DATA 4 */}

          <View style={styles.addressCard}>

            <Text style={styles.dataLabel}>
              Alamat Baru
            </Text>

            <Text style={styles.addressValue}>
              {companyAddress}
            </Text>

          </View>


          {/* ==================================================
              NOTIFICATION CARD
              ================================================== */}

          <View style={styles.notificationCard}>

            <View style={styles.notificationIconBox}>

              <Image
                source={iconShield}
                style={styles.notificationIcon}
                resizeMode="contain"
              />

            </View>

            <View style={styles.notificationContent}>

              <Text style={styles.notificationTitle}>
                Keberlanjutan Akses & Notifikasi
              </Text>

              <Text style={styles.notificationDescription}>
                Selama masa evaluasi, data legalitas lama Anda{'\n'}
                tetap aktif di portal mahasiswa. Notifikasi{'\n'}
                persetujuan admin akan diteruskan otomatis via{'\n'}
                Push App, Email PIC, dan WhatsApp.
              </Text>

            </View>

          </View>


          {/* ==================================================
              OKE BUTTON
              ================================================== */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.okButton}
            onPress={() => navigation.navigate('ProfilPerusahaan')}>

            <Text style={styles.okButtonText}>
              Oke
            </Text>

          </TouchableOpacity>


          {/* ==================================================
              HELP
              ================================================== */}

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.helpButton}>

            <Image
              source={iconHelp}
              style={styles.helpIcon}
              resizeMode="contain"
            />

            <Text style={styles.helpText}>
              Butuh verifikasi darurat? Hubungi Admin Kampus
            </Text>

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

  // ==========================================================
  // BASIC
  // ==========================================================

  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFD',
  },

  container: {
    flex: 1,
    backgroundColor: '#F8FAFD',
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 17,
    paddingTop: 12,
    paddingBottom: 30,
  },


  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    height: 88,

    paddingTop: 18,
    paddingHorizontal: 25,

    backgroundColor: '#F8FAFD',

    flexDirection: 'row',
    alignItems: 'center',

    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F5',
  },

  backButton: {
    width: 31,
    height: 31,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 8,
  },

  backIcon: {
    width: 20,
    height: 20,
  },

  headerTitle: {
    color: '#142D3D',

    fontSize: 18,
    fontWeight: '800',

    marginTop: 2,
  },


  // ==========================================================
  // SUCCESS CARD
  // ==========================================================

  successCard: {
    width: '100%',

    minHeight: 327,

    backgroundColor: '#EAF6FF',

    borderRadius: 15,

    paddingHorizontal: 17,
    paddingTop: 20,
    paddingBottom: 18,

    alignItems: 'center',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 4,

    elevation: 1,
  },

  successIconWrapper: {
    width: 74,
    height: 75,

    alignItems: 'center',
    justifyContent: 'center',

    position: 'relative',
  },

  hourglassCircle: {
    width: 70,
    height: 70,

    borderRadius: 35,

    backgroundColor: '#D7ECFC',

    alignItems: 'center',
    justifyContent: 'center',
  },

  hourglassIcon: {
    width: 34,
    height: 34,
  },

  verifiedBadge: {
    position: 'absolute',

    right: -1,
    bottom: -1,

    width: 27,
    height: 27,

    borderRadius: 14,

    backgroundColor: '#173F5B',

    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 2,
    borderColor: '#EAF6FF',
  },

  verifiedIcon: {
    width: 15,
    height: 15,
  },


  // ==========================================================
  // WAITING BADGE
  // ==========================================================

  waitingBadge: {
    height: 28,

    borderRadius: 14,

    backgroundColor: '#BFE5FA',

    paddingHorizontal: 10,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 7,
  },

  waitingIcon: {
    width: 9,
    height: 9,

    marginRight: 6,
  },

  waitingText: {
    color: '#35647A',

    fontSize: 12,

    fontWeight: '700',
  },


  // ==========================================================
  // SUCCESS TEXT
  // ==========================================================

  successTitle: {
    color: '#102C3C',

    fontSize: 27,

    lineHeight: 31,

    fontWeight: '800',

    textAlign: 'center',

    marginTop: 9,
  },

  successDescription: {
    color: '#535D63',

    fontSize: 15,

    lineHeight: 21,

    fontWeight: '400',

    textAlign: 'center',

    marginTop: 7,
  },

  boldText: {
    color: '#273A46',

    fontWeight: '800',
  },


  // ==========================================================
  // SECTION HEADER
  // ==========================================================

  sectionHeader: {
    marginTop: 28,

    paddingHorizontal: 9,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },

  sectionIcon: {
    width: 21,
    height: 21,

    marginRight: 8,
  },

  sectionTitle: {
    color: '#1C3442',

    fontSize: 16,

    lineHeight: 20,

    fontWeight: '800',

    letterSpacing: 0.3,
  },

  estimateBadge: {
    width: 80,
    height: 38,

    borderRadius: 19,

    backgroundColor: '#A9DDF8',

    alignItems: 'center',
    justifyContent: 'center',

    marginLeft: 8,
  },

  estimateText: {
    color: '#315A70',

    fontSize: 12,

    lineHeight: 14,

    fontWeight: '700',

    textAlign: 'center',
  },


  // ==========================================================
  // TIMELINE
  // ==========================================================

  timelineCard: {
    backgroundColor: '#FFFFFF',

    borderRadius: 14,

    marginTop: 10,

    paddingHorizontal: 10,
    paddingTop: 13,
    paddingBottom: 8,

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 4,

    elevation: 1,
  },

  timelineItem: {
    flexDirection: 'row',

    minHeight: 78,
  },

  timelineLeft: {
    width: 39,

    alignItems: 'center',
  },

  timelineDoneCircle: {
    width: 34,
    height: 34,

    borderRadius: 17,

    backgroundColor: '#B8E3FA',

    alignItems: 'center',
    justifyContent: 'center',
  },

  timelineDoneIcon: {
    width: 18,
    height: 18,
  },

  timelineProgressCircle: {
    width: 34,
    height: 34,

    borderRadius: 17,

    backgroundColor: '#173F5B',

    alignItems: 'center',
    justifyContent: 'center',
  },

  timelineProgressIcon: {
    width: 19,
    height: 19,
  },

  timelineLine: {
    width: 2,

    flex: 1,

    backgroundColor: '#C5E8F9',

    marginTop: 2,
  },

  timelineContent: {
    flex: 1,

    paddingLeft: 9,

    paddingBottom: 8,
  },

  timelineTitleRow: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    minHeight: 34,
  },

  timelineTitle: {
    color: '#193342',

    fontSize: 15,

    fontWeight: '800',

    flex: 1,

    paddingRight: 5,
  },

  timelineTime: {
    color: '#555F65',

    fontSize: 11,

    fontWeight: '500',
  },

  timelineDescription: {
    color: '#626D73',

    fontSize: 13,

    lineHeight: 18,

    marginTop: 1,
  },

  processBadge: {
    backgroundColor: '#C4E9FA',

    borderRadius: 12,

    paddingHorizontal: 9,
    paddingVertical: 5,

    marginLeft: 5,
  },

  processText: {
    color: '#32647B',

    fontSize: 11,

    fontWeight: '700',
  },


  // ==========================================================
  // DETAIL HEADER
  // ==========================================================

  detailHeader: {
    marginTop: 24,

    paddingHorizontal: 8,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  detailTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },

  detailIcon: {
    width: 21,
    height: 21,

    marginRight: 8,
  },

  detailTitle: {
    color: '#1C3442',

    fontSize: 15,

    fontWeight: '800',

    letterSpacing: 0.3,
  },

  attributeBadge: {
    backgroundColor: '#E1EFF9',

    borderRadius: 13,

    paddingHorizontal: 10,
    paddingVertical: 5,

    marginLeft: 8,
  },

  attributeText: {
    color: '#506573',

    fontSize: 11,

    fontWeight: '700',
  },


  // ==========================================================
  // DATA CARD
  // ==========================================================

  dataCard: {
    backgroundColor: '#E8F4FD',

    borderRadius: 10,

    minHeight: 57,

    paddingHorizontal: 12,
    paddingVertical: 8,

    marginTop: 5,
  },

  addressCard: {
    backgroundColor: '#E8F4FD',

    borderRadius: 10,

    minHeight: 79,

    paddingHorizontal: 12,
    paddingVertical: 8,

    marginTop: 5,
  },

  dataLabel: {
    color: '#596A74',

    fontSize: 11,

    fontWeight: '600',

    marginBottom: 3,
  },

  dataValueRow: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',
  },

  dataValue: {
    color: '#142F3F',

    fontSize: 15,

    fontWeight: '800',
  },

  nibIcon: {
    width: 19,
    height: 19,

    marginRight: 1,
  },

  addressValue: {
    color: '#233D4C',

    fontSize: 15,

    lineHeight: 21,

    fontWeight: '500',
  },


  // ==========================================================
  // NOTIFICATION
  // ==========================================================

  notificationCard: {
    backgroundColor: '#DFF1FD',

    borderRadius: 14,

    marginTop: 13,

    padding: 14,

    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  notificationIconBox: {
    width: 48,
    height: 48,

    borderRadius: 12,

    backgroundColor: '#FFFFFF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 12,
  },

  notificationIcon: {
    width: 24,
    height: 24,
  },

  notificationContent: {
    flex: 1,
  },

  notificationTitle: {
    color: '#173244',

    fontSize: 15,

    fontWeight: '800',

    marginBottom: 5,
  },

  notificationDescription: {
    color: '#566873',

    fontSize: 13,

    lineHeight: 18,

    fontWeight: '500',
  },


  // ==========================================================
  // OKE BUTTON
  // ==========================================================

  okButton: {
    height: 51,

    borderRadius: 12,

    backgroundColor: '#173F5B',

    marginTop: 17,

    alignItems: 'center',
    justifyContent: 'center',

    elevation: 2,
  },

  okButtonText: {
    color: '#FFFFFF',

    fontSize: 15,

    fontWeight: '800',
  },


  // ==========================================================
  // HELP
  // ==========================================================

  helpButton: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 16,

    paddingHorizontal: 5,
  },

  helpIcon: {
    width: 18,
    height: 18,

    marginRight: 5,
  },

  helpText: {
    color: '#477287',

    fontSize: 12,

    fontWeight: '600',

    textDecorationLine: 'underline',
  },


  // ==========================================================
  // BOTTOM
  // ==========================================================

  bottomSpace: {
    height: 70,
  },

});

export default StatusPengajuanDataScreen;