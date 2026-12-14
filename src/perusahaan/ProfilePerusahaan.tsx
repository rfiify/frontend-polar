import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useAuth } from '../auth/AuthContext';
import { profileApi } from '../services/profile.api';

import PerusahaanHeader from './PerusahaanHeader';
import PerusahaanNavbar from './PerusahaanNavbar';

// ============================================================
// ASSETS
// ============================================================

// PROFIL PERUSAHAAN
const iconProfilePerusahaan = require('../assets/perusahaan/iconProfilePerusahaan.png');
const iconVerified = require('../assets/perusahaan/iconVerified.png');
const iconEditProfile = require('../assets/perusahaan/iconEditProfile.png');

// LOGO INDUSTRI
const iconIndustry = require('../assets/perusahaan/iconIndustry.png');

// STATUS
const iconStatusKemitraan = require('../assets/perusahaan/iconStatusKemitraan.png');
const iconTerverifikasi = require('../assets/perusahaan/iconTerverifikasi.png');

// INFORMASI PERUSAHAAN
const iconDataPerusahaan = require('../assets/perusahaan/iconDataPerusahaan.png');
const iconProfilUsaha = require('../assets/perusahaan/iconProfilUsaha.png');
const iconLokasi = require('../assets/perusahaan/iconLokasi.png');
const iconGlobe = require('../assets/perusahaan/iconGlobe.png');

// KEAMANAN
const iconLock = require('../assets/perusahaan/iconLock.png');
const iconPassword = require('../assets/perusahaan/iconPassword.png');
const icon2FA = require('../assets/perusahaan/icon2FA.png');

// LOGOUT
const iconLogout = require('../assets/perusahaan/iconLogout.png');

const ProfilePerusahaan = ({ navigation }: any) => {
  const { logout } = useAuth();
  const [companyProfile, setCompanyProfile] = useState<any>(null);
  const [accountEmail, setAccountEmail] = useState<string>('');

  useEffect(() => {
    let mounted = true;
    const load = () => {
      Promise.all([
        profileApi.getProfile().catch(() => null),
        profileApi.getAccount().catch(() => null),
      ]).then(([profRes, accRes]: any) => {
        if (!mounted) return;
        if (profRes?.data) setCompanyProfile(profRes.data);
        if (accRes?.data?.email) setAccountEmail(String(accRes.data.email));
      });
    };
    load();
    const unsub = navigation?.addListener?.('focus', load);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const companyName =
    companyProfile?.company_name || 'Perusahaan Mitra';
  const companyIndustry =
    companyProfile?.industry_sector || companyProfile?.industry || 'Mitra Industri POLAR';
  const companyIdValue = companyProfile?.id_company || companyProfile?.id;
  const companyIdLabel = companyIdValue
    ? `ID: POL-MITRA-${companyIdValue}`
    : 'ID: POL-MITRA';
  const verificationStatus = String(
    companyProfile?.verification_status ||
      companyProfile?.status_verification ||
      'PENDING',
  ).toUpperCase();

  const handleLogout = () => {
    Alert.alert(
      'Keluar dari Akun',
      'Apakah Anda yakin ingin keluar dari akun mitra?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              navigation.reset({
                index: 0,
                routes: [{ name: 'RoleSelection' }],
              });
            } catch (error) {
              Alert.alert(
                'Logout Gagal',
                error instanceof Error ? error.message : 'Sesi tidak dapat diakhiri.',
              );
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
      />

      <View style={styles.container}>

        {/* =====================================================
            HEADER
        ===================================================== */}

        <PerusahaanHeader
          navigation={navigation}
          title="Profile"
        />

        {/* =====================================================
            CONTENT
        ===================================================== */}

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* ===================================================
              PROFILE HERO
          =================================================== */}

          <View style={styles.profileHero}>

            {/* BACKGROUND CIRCLE */}
            <View style={styles.heroCircle} />

            {/* COMPANY LOGO */}
            <View style={styles.companyLogoWrapper}>

              <Image
                source={iconProfilePerusahaan}
                style={styles.companyLogo}
                resizeMode="cover"
              />

              <View style={styles.logoVerifiedBadge}>
                <Image
                  source={iconVerified}
                  style={styles.logoVerifiedIcon}
                  resizeMode="contain"
                />
              </View>

            </View>

            {/* EDIT PROFILE */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.editProfileButton}
              onPress={() => navigation.navigate('EditProfilePerusahaan')}
            >

              <Image
                source={iconEditProfile}
                style={styles.editIcon}
                resizeMode="contain"
              />

              <Text style={styles.editProfileText}>
                Edit Profil
              </Text>

            </TouchableOpacity>

            {/* COMPANY ID */}
            <View style={styles.companyIdBox}>
              <Text style={styles.companyId}>
                {companyIdLabel}
              </Text>
            </View>

            {/* COMPANY INFORMATION */}
            <View style={styles.companyInfo}>

              <View style={styles.officialBadge}>

                <Image
                  source={iconVerified}
                  style={styles.officialIcon}
                  resizeMode="contain"
                />

                <Text style={styles.officialText}>
                  Mitra Industri Resmi POLAR
                </Text>

              </View>

              <Text style={styles.companyName}>
                {companyName}
              </Text>

              <View style={styles.industryRow}>

                {/* LOGO INDUSTRI */}
                <Image
                  source={iconIndustry}
                  style={styles.industryIcon}
                  resizeMode="contain"
                />

                <Text style={styles.industryText}>
                  {companyIndustry}
                </Text>

              </View>

            </View>

            {/* STATUS */}
            <View style={styles.statusCard}>

              <View style={styles.statusLeft}>

                <Image
                  source={iconStatusKemitraan}
                  style={styles.statusIcon}
                  resizeMode="contain"
                />

                <View>
                  <Text style={styles.statusLabel}>
                    Status Kemitraan
                  </Text>

                  <Text style={styles.statusValue}>
                    {verificationStatus === 'VERIFIED' || verificationStatus === 'APPROVED'
                      ? 'Mitra Aktif'
                      : verificationStatus === 'REJECTED'
                        ? 'Perlu Perbaikan'
                        : 'Dalam Proses'}
                  </Text>
                </View>

              </View>

              <View style={styles.statusDivider} />

              <View style={styles.verifiedStatus}>

                <Image
                  source={iconTerverifikasi}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />

                <Text style={styles.verifiedText}>
                  {verificationStatus === 'VERIFIED' ||
                  verificationStatus === 'APPROVED'
                    ? 'Terverifikasi'
                    : verificationStatus === 'REJECTED'
                      ? 'Ditolak'
                      : 'Menunggu Verifikasi'}
                </Text>

              </View>

            </View>

          </View>

          {/* ===================================================
              INFORMASI PERUSAHAAN
          =================================================== */}

          <Text style={styles.sectionTitle}>
            INFORMASI PERUSAHAAN
          </Text>

          <View style={styles.informationCard}>

            {/* DATA PERUSAHAAN */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.dataCompanyRow}
              onPress={() => navigation.navigate('DataPerusahaan')}
            >

              <View style={styles.squareIcon}>

                <Image
                  source={iconDataPerusahaan}
                  style={styles.dataIcon}
                  resizeMode="contain"
                />

              </View>

              <View style={styles.dataTextContainer}>

                <Text style={styles.dataTitle}>
                  Data Perusahaan
                </Text>

                <Text style={styles.dataSubtitle}>
                  Identitas bisnis & operasional
                </Text>

              </View>

              <Text style={styles.arrow}>
                ›
              </Text>

            </TouchableOpacity>

            {/* PROFIL USAHA */}

            <View style={styles.infoBlueBox}>

              <Image
                source={iconProfilUsaha}
                style={styles.infoIcon}
                resizeMode="contain"
              />

              <View style={styles.infoTextContainer}>

                <Text style={styles.infoLabel}>
                  Profil Singkat & Usaha
                </Text>

                <Text style={styles.infoValue}>
                  {companyProfile?.company_name || 'Belum diisi'}
                </Text>

              </View>

            </View>

            {/* LOKASI */}

            <View style={styles.infoBlueBox}>

              <Image
                source={iconLokasi}
                style={styles.infoIcon}
                resizeMode="contain"
              />

              <View style={styles.infoTextContainer}>

                <Text style={styles.infoLabel}>
                  Lokasi & Alamat Kantor
                </Text>

                <Text style={styles.infoValue}>
                  {companyProfile?.address || 'Belum diisi'}
                </Text>

              </View>

            </View>

            {/* KONTAK */}

            <View style={styles.infoBlueBoxLarge}>

              <Image
                source={iconGlobe}
                style={styles.infoIcon}
                resizeMode="contain"
              />

              <View style={styles.infoTextContainer}>

                <Text style={styles.infoLabel}>
                  Kontak & Portal Resmi
                </Text>

                <Text style={styles.infoValue}>
                  {accountEmail || '-'} •
                </Text>

                <Text style={styles.infoValue}>
                  {companyProfile?.website || companyProfile?.phone || '-'}
                </Text>

              </View>

            </View>

          </View>

          {/* ===================================================
              KEAMANAN
          =================================================== */}

          <View style={styles.securityTitleRow}>

            <Text style={styles.securitySectionTitle}>
              KEAMANAN & AKSES KAMPUS
            </Text>

            <Image
              source={iconLock}
              style={styles.lockIcon}
              resizeMode="contain"
            />

          </View>

          <View style={styles.securityCard}>

            {/* UBAH PASSWORD */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.securityRow}
            >

              <View style={styles.securityIconBox}>

                <Image
                  source={iconPassword}
                  style={styles.securityIcon}
                  resizeMode="contain"
                />

              </View>

              <View style={styles.securityTextContainer}>

                <Text style={styles.securityTitle}>
                  Ubah Kata Sandi Perusahaan
                </Text>

                <Text style={styles.securitySubtitle}>
                  Diperbarui 45 hari yang lalu
                </Text>

              </View>

              <Text style={styles.securityArrow}>
                ›
              </Text>

            </TouchableOpacity>

            <View style={styles.horizontalDivider} />

            {/* 2FA */}

            <View style={styles.securityRow2}>

              <View style={styles.securityIconBoxShield}>

                <Image
                  source={icon2FA}
                  style={styles.securityIcon}
                  resizeMode="contain"
                />

              </View>

              <View style={styles.securityTextContainer}>

                <Text style={styles.securityTitle}>
                  Autentikasi Dua Langkah (2FA)
                </Text>

                <Text style={styles.securitySubtitle}>
                  Proteksi via SMS / WhatsApp PIC HRD
                </Text>

                <Text style={styles.phoneText}>
                  (+62 812-***)
                </Text>

              </View>

              <View style={styles.activeBadge}>

                <Text style={styles.activeCheck}>
                  ✓
                </Text>

                <Text style={styles.activeText}>
                  Aktif
                </Text>

              </View>

            </View>

            <View style={styles.horizontalDividerBottom} />

          </View>

          {/* ===================================================
              LOGOUT
          =================================================== */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.logoutCard}
            onPress={handleLogout}
          >

            <Image
              source={iconLogout}
              style={styles.logoutIcon}
              resizeMode="contain"
            />

            <Text style={styles.logoutText}>
              Keluar dari Akun Mitra
            </Text>

          </TouchableOpacity>

          {/* ===================================================
              FOOTER
          =================================================== */}

          <View style={styles.footerInfo}>

            <Text style={styles.footerPolar}>
              POLAR
            </Text>

            <Text style={styles.footerVersion}>
              POLAR Perusahaan v2.4.1 (Build 2024.11)
            </Text>

            <Text style={styles.footerDescription}>
              Pusat Karir & Kerjasama Industri
            </Text>

          </View>

        </ScrollView>

        {/* =====================================================
            NAVBAR
        ===================================================== */}

        <PerusahaanNavbar
          navigation={navigation}
          activeScreen="ProfilPerusahaan"
        />

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  // ==========================================================
  // BASIC
  // ==========================================================

  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  // ==========================================================
  // PROFILE HERO
  // ==========================================================

  profileHero: {
    minHeight: 302,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 29,
    paddingTop: 20,
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 17,
    borderBottomRightRadius: 17,
    elevation: 1,
  },

  heroCircle: {
    position: 'absolute',
    width: 205,
    height: 205,
    borderRadius: 103,
    backgroundColor: '#DCEFFF',
    right: -42,
    top: -37,
  },

  companyLogoWrapper: {
    width: 82,
    height: 82,
    position: 'relative',
  },

  companyLogo: {
    width: 78,
    height: 78,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#0A3853',
    backgroundColor: '#FFFFFF',
  },

  logoVerifiedBadge: {
    position: 'absolute',
    width: 27,
    height: 27,
    right: -5,
    bottom: -3,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoVerifiedIcon: {
    width: 25,
    height: 25,
  },

  editProfileButton: {
    position: 'absolute',
    top: 20,
    right: 28,
    height: 53,
    paddingHorizontal: 17,
    borderRadius: 11,
    backgroundColor: '#DDEFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },

  editIcon: {
    width: 20,
    height: 20,
    marginRight: 7,
  },

  editProfileText: {
    color: '#0E344D',
    fontSize: 17,
    fontWeight: '800',
  },

  companyIdBox: {
    position: 'absolute',
    top: 78,
    right: 29,
    backgroundColor: '#EDF7FF',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },

  companyId: {
    color: '#397394',
    fontSize: 13,
    fontWeight: '800',
  },

  companyInfo: {
    marginTop: 10,
  },

  officialBadge: {
    alignSelf: 'flex-start',
    height: 29,
    paddingHorizontal: 9,
    borderRadius: 15,
    backgroundColor: '#E3EAEA',
    flexDirection: 'row',
    alignItems: 'center',
  },

  officialIcon: {
    width: 17,
    height: 17,
    marginRight: 5,
  },

  officialText: {
    color: '#4DB7B6',
    fontSize: 12,
    fontWeight: '800',
  },

  companyName: {
    color: '#102D40',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 9,
  },

  industryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  industryIcon: {
    width: 17,
    height: 17,
    marginRight: 7,
  },

  industryText: {
    color: '#5A6167',
    fontSize: 16,
    fontWeight: '500',
    flexShrink: 1,
  },

  // ==========================================================
  // STATUS
  // ==========================================================

  statusCard: {
    height: 60,
    backgroundColor: '#E7F2FF',
    borderRadius: 11,
    marginTop: 17,
    marginBottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  statusLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusIcon: {
    width: 19,
    height: 19,
    marginRight: 8,
  },

  statusLabel: {
    color: '#5C6268',
    fontSize: 12,
    fontWeight: '700',
  },

  statusValue: {
    color: '#173248',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 1,
  },

  statusDivider: {
    width: 1,
    height: 35,
    backgroundColor: '#D1DFEC',
    marginHorizontal: 10,
  },

  verifiedStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 3,
  },

  verifiedIcon: {
    width: 18,
    height: 18,
    marginRight: 5,
  },

  verifiedText: {
    color: '#194A66',
    fontSize: 14,
    fontWeight: '800',
  },

  // ==========================================================
  // SECTION
  // ==========================================================

  sectionTitle: {
    color: '#356E8E',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.4,
    marginHorizontal: 28,
    marginTop: 21,
  },

  // ==========================================================
  // INFORMATION
  // ==========================================================

  informationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 8,
    marginTop: 10,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 19,
    elevation: 1,
  },

  dataCompanyRow: {
    minHeight: 67,
    flexDirection: 'row',
    alignItems: 'center',
  },

  squareIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#DCEEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dataIcon: {
    width: 25,
    height: 25,
  },

  dataTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  dataTitle: {
    color: '#132F43',
    fontSize: 17,
    fontWeight: '800',
  },

  dataSubtitle: {
    color: '#60676C',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 1,
  },

  arrow: {
    color: '#39708E',
    fontSize: 34,
    fontWeight: '300',
    marginLeft: 6,
  },

  infoBlueBox: {
    minHeight: 66,
    borderRadius: 11,
    backgroundColor: '#F0F7FF',
    marginTop: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoBlueBoxLarge: {
    minHeight: 88,
    borderRadius: 11,
    backgroundColor: '#F0F7FF',
    marginTop: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoIcon: {
    width: 23,
    height: 23,
    marginRight: 12,
  },

  infoTextContainer: {
    flex: 1,
  },

  infoLabel: {
    color: '#596168',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },

  infoValue: {
    color: '#173248',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  },

  // ==========================================================
  // SECURITY
  // ==========================================================

  securityTitleRow: {
    marginTop: 32,
    marginHorizontal: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  securitySectionTitle: {
    color: '#356E8E',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  lockIcon: {
    width: 18,
    height: 18,
  },

  securityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 8,
    marginTop: 10,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 2,
    elevation: 1,
  },

  securityRow: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
  },

  securityRow2: {
    minHeight: 78,
    flexDirection: 'row',
    alignItems: 'center',
  },

  securityIconBox: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#DCEEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  securityIconBoxShield: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#E4F1EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  securityIcon: {
    width: 24,
    height: 24,
  },

  securityTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  securityTitle: {
    color: '#132F43',
    fontSize: 15.5,
    fontWeight: '800',
    lineHeight: 20,
  },

  securitySubtitle: {
    color: '#62696E',
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    marginTop: 1,
  },

  phoneText: {
    color: '#62696E',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 0,
  },

  securityArrow: {
    color: '#4E5C64',
    fontSize: 31,
    fontWeight: '300',
    marginLeft: 6,
  },

  horizontalDivider: {
    height: 1,
    backgroundColor: '#DDE8F0',
    marginLeft: 56,
  },

  horizontalDividerBottom: {
    height: 1,
    backgroundColor: '#DDE8F0',
    marginLeft: 56,
    marginBottom: 1,
  },

  activeBadge: {
    height: 26,
    paddingHorizontal: 8,
    borderRadius: 14,
    backgroundColor: '#E3EFEF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },

  activeCheck: {
    color: '#51B8B7',
    fontSize: 14,
    fontWeight: '800',
    marginRight: 3,
  },

  activeText: {
    color: '#50B2B1',
    fontSize: 11,
    fontWeight: '800',
  },

  // ==========================================================
  // LOGOUT
  // ==========================================================

  logoutCard: {
    height: 66,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginHorizontal: 8,
    marginTop: 31,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    elevation: 1,
  },

  logoutIcon: {
    width: 21,
    height: 21,
    marginRight: 7,
  },

  logoutText: {
    color: '#C8232C',
    fontSize: 16,
    fontWeight: '800',
  },

  // ==========================================================
  // FOOTER
  // ==========================================================

  footerInfo: {
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 18,
  },

  footerPolar: {
    color: '#163B52',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 3,
  },

  footerVersion: {
    color: '#70767B',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 3,
  },

  footerDescription: {
    color: '#70767B',
    fontSize: 12,
    fontWeight: '600',
  },

});

export default ProfilePerusahaan;