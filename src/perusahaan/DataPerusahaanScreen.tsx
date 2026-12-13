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

// ============================================================
// ASSETS
// ============================================================

const logoNusantaraDigitalRaya = require('../assets/perusahaan/dataPerusahaan/logoNusantaraDigitalRaya.png');

const iconBack = require('../assets/perusahaan/dataPerusahaan/iconBack.png');
const iconVerified = require('../assets/perusahaan/dataPerusahaan/iconVerified.png');
const iconMitra = require('../assets/perusahaan/dataPerusahaan/iconMitra.png');
const iconMou = require('../assets/perusahaan/dataPerusahaan/iconMou.png');
const iconNIB = require('../assets/perusahaan/dataPerusahaan/iconNIB.png');
const iconCopy = require('../assets/perusahaan/dataPerusahaan/iconCopy.png');
const iconNPWP = require('../assets/perusahaan/dataPerusahaan/iconNPWP.png');
const iconCheck = require('../assets/perusahaan/dataPerusahaan/iconCheck.png');
const iconLocation = require('../assets/perusahaan/dataPerusahaan/iconLocation.png');
const mapKantorUtama = require('../assets/perusahaan/dataPerusahaan/mapKantorUtama.png');

// ============================================================
// SCREEN
// ============================================================

const DataPerusahaanScreen = ({navigation}: any) => {
  const [company, setCompany] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then(res => {
        if (mounted) setCompany(res?.data || null);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFD"
      />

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
            Data Perusahaan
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
              COMPANY HEADER
              ================================================== */}

          <View style={styles.companyHeader}>

            <Image
              source={logoNusantaraDigitalRaya}
              style={styles.companyLogo}
              resizeMode="contain"
            />

            <View style={styles.companyMainInfo}>

              <View style={styles.companyNameRow}>

                <Text
                  style={styles.companyName}
                  numberOfLines={1}>
                  {company?.company_name || 'Perusahaan Mitra'}
                </Text>

                <Image
                  source={iconVerified}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />

              </View>

              <Text style={styles.companyType}>
                Perseroan Terbatas (PT) • Skala Menengah
              </Text>

              <Text style={styles.employeeText}>
                (50 - 100 Karyawan)
              </Text>

            </View>

          </View>


          {/* ==================================================
              MITRA INDUSTRI CARD
              ================================================== */}

          <View style={styles.partnerCard}>

            <View style={styles.partnerTopRow}>

              {/* LEFT */}
              <View style={styles.partnerLeft}>

                <View style={styles.partnerIconBox}>
                  <Image
                    source={iconMitra}
                    style={styles.partnerIcon}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.partnerTextContainer}>

                  <Text style={styles.partnerTitle}>
                    Mitra Industri Polinela
                  </Text>

                  <Text style={styles.partnerSubtitle}>
                    Terakreditasi A
                  </Text>

                </View>

              </View>


              {/* ID */}
              <View style={styles.partnerIdBox}>
                <Text style={styles.partnerId}>
                  POL-MITRA-
                </Text>
                <Text style={styles.partnerId}>
                  092
                </Text>
              </View>

            </View>


            <View style={styles.partnerBottomRow}>

              {/* MOU */}
              <View style={styles.mouContainer}>

                <Image
                  source={iconMou}
                  style={styles.mouIcon}
                  resizeMode="contain"
                />

                <Text style={styles.mouText}>
                  MOU Aktif s/d 31 Des 2025
                </Text>

              </View>


              {/* JURUSAN */}
              <Text style={styles.departmentText}>
                Terkoneksi Jurusan TI
              </Text>

            </View>

          </View>


          {/* ==================================================
              LEGAL INFORMATION
              ================================================== */}

          <View style={styles.legalCard}>

            {/* NAMA RESMI */}

            <View style={styles.legalRow}>

              <View style={styles.legalTextContainer}>

                <Text style={styles.legalLabel}>
                  Nama Resmi di Kemenkumham RI
                </Text>

                <Text style={styles.legalValue}>
                  {company?.company_name || 'Perusahaan Mitra'}
                </Text>

              </View>

              <Image
                source={iconCheck}
                style={styles.legalCheckIcon}
                resizeMode="contain"
              />

            </View>


            <View style={styles.divider} />


            {/* NIB */}

            <View style={styles.legalRowNIB}>

              <View style={styles.legalTextContainer}>

                <Text style={styles.legalLabel}>
                  Nomor Induk Berusaha (NIB)
                </Text>

                <Text style={styles.nibValue}>
                  {company?.nib || 'Sesuai dokumen NIB terunggah'}
                </Text>

              </View>

              <View style={styles.nibRight}>

                <View style={styles.ossBadge}>
                  <Text style={styles.ossText}>
                    OSS RBA Aktif
                  </Text>
                </View>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.copyButton}>

                  <Image
                    source={iconCopy}
                    style={styles.copyIcon}
                    resizeMode="contain"
                  />

                </TouchableOpacity>

              </View>

            </View>


            <View style={styles.divider} />


            {/* NPWP */}

            <View style={styles.legalRowNPWP}>

              <View style={styles.legalTextContainer}>

                <Text style={styles.legalLabel}>
                  NPWP Badan Usaha
                </Text>

                <Text style={styles.npwpValue}>
                  {company?.npwp || 'Sesuai berkas legalitas'}
                </Text>

                <Text style={styles.kppText}>
                  {company?.phone ? `Telp: ${company.phone}` : 'Terdaftar di POLAR'}
                </Text>

              </View>

              <Image
                source={iconNPWP}
                style={styles.npwpIcon}
                resizeMode="contain"
              />

            </View>

          </View>


          {/* ==================================================
              LOCATION HEADER
              ================================================== */}

          <View style={styles.locationHeader}>

            <View style={styles.locationTitleLeft}>

              <View style={styles.locationIconBox}>

                <Image
                  source={iconLocation}
                  style={styles.locationIcon}
                  resizeMode="contain"
                />

              </View>

              <Text style={styles.locationTitle}>
                Lokasi Kantor & Operasional
              </Text>

            </View>

            <View style={styles.locationCountBadge}>
              <Text style={styles.locationCountText}>
                2 Lokasi
              </Text>
            </View>

          </View>


          {/* ==================================================
              MAIN OFFICE
              ================================================== */}

          <View style={styles.officeSection}>

            <View style={styles.officeTitleRow}>

              <View style={styles.officeNameRow}>

                <View style={styles.blueDot} />

                <Text style={styles.officeTitle}>
                  Kantor Operasional Utama (HQ)
                </Text>

              </View>

              <Text style={styles.distanceText}>
                10 Mnt ke Polinela
              </Text>

            </View>


            <Text style={styles.addressText}>
              {company?.address || 'Alamat perusahaan belum diisi'}
            </Text>


            {/* MAP */}

            <View style={styles.mapWrapper}>

              <Image
                source={mapKantorUtama}
                style={styles.mapImage}
                resizeMode="cover"
              />

              <View style={styles.mapDistanceBadge}>

                <Text style={styles.mapPin}>
                  ●
                </Text>

                <Text style={styles.mapDistanceText}>
                  3.8 km dari Gerbang Utama Polinela
                </Text>

              </View>

            </View>

          </View>


          {/* ==================================================
              SECOND LOCATION
              ================================================== */}

          <View style={styles.secondLocation}>

            <View style={styles.secondLocationTitleRow}>

              <View style={styles.grayDot} />

              <Text style={styles.secondLocationTitle}>
                Cabang Hub Kolaborasi
              </Text>

            </View>

            <Text style={styles.secondLocationAddress}>
              Co-working Tech Hub Lt. 4, Kuningan Barat,
              {'\n'}
              Jakarta Selatan
            </Text>

          </View>


          {/* BOTTOM SPACE */}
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
    paddingBottom: 20,
  },


  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    height: 88,
    backgroundColor: '#F8FAFD',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 25,
    paddingTop: 14,

    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F5',
  },

  backButton: {
    width: 31,
    height: 31,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 7,
  },

  backIcon: {
    width: 21,
    height: 21,
  },

  headerTitle: {
    color: '#142D3D',

    fontSize: 19,
    fontWeight: '800',

    marginTop: 3,
  },


  // ==========================================================
  // COMPANY HEADER
  // ==========================================================

  companyHeader: {
    backgroundColor: '#FFFFFF',

    minHeight: 98,

    paddingHorizontal: 27,
    paddingVertical: 16,

    flexDirection: 'row',
    alignItems: 'center',
  },

  companyLogo: {
    width: 65,
    height: 65,

    marginRight: 13,
  },

  companyMainInfo: {
    flex: 1,
  },

  companyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 2,
  },

  companyName: {
    color: '#132D3D',

    fontSize: 20,
    fontWeight: '800',

    flexShrink: 1,
  },

  verifiedIcon: {
    width: 20,
    height: 20,

    marginLeft: 5,
  },

  companyType: {
    color: '#333D43',

    fontSize: 14,

    fontWeight: '500',

    lineHeight: 18,
  },

  employeeText: {
    color: '#333D43',

    fontSize: 14,

    fontWeight: '500',

    lineHeight: 18,
  },


  // ==========================================================
  // PARTNER CARD
  // ==========================================================

  partnerCard: {
    backgroundColor: '#E9F5FF',

    marginHorizontal: 27,
    marginTop: 5,

    borderRadius: 15,

    paddingHorizontal: 14,
    paddingVertical: 12,

    minHeight: 96,
  },

  partnerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',

    justifyContent: 'space-between',
  },

  partnerLeft: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },

  partnerIconBox: {
    width: 29,
    height: 29,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 6,
  },

  partnerIcon: {
    width: 27,
    height: 27,
  },

  partnerTextContainer: {
    flex: 1,
  },

  partnerTitle: {
    color: '#263B49',

    fontSize: 13.5,
    fontWeight: '800',

    lineHeight: 16,
  },

  partnerSubtitle: {
    color: '#263B49',

    fontSize: 13,

    fontWeight: '600',

    lineHeight: 16,
  },

  partnerIdBox: {
    backgroundColor: '#D8EDFC',

    borderRadius: 17,

    paddingHorizontal: 11,
    paddingVertical: 6,

    minWidth: 95,

    alignItems: 'center',
    justifyContent: 'center',
  },

  partnerId: {
    color: '#315F78',

    fontSize: 12,

    fontWeight: '800',

    lineHeight: 14,
  },

  partnerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',

    justifyContent: 'space-between',

    marginTop: 9,
  },

  mouContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },

  mouIcon: {
    width: 17,
    height: 17,

    marginRight: 5,
  },

  mouText: {
    color: '#315163',

    fontSize: 12,

    fontWeight: '600',
  },

  departmentText: {
    color: '#315F78',

    fontSize: 12,

    fontWeight: '800',

    marginLeft: 5,
  },


  // ==========================================================
  // LEGAL CARD
  // ==========================================================

  legalCard: {
    backgroundColor: '#FFFFFF',

    marginHorizontal: 8,
    marginTop: 27,

    borderRadius: 15,

    paddingHorizontal: 19,

    elevation: 1,
  },

  legalRow: {
    minHeight: 76,

    flexDirection: 'row',
    alignItems: 'center',
  },

  legalRowNIB: {
    minHeight: 88,

    flexDirection: 'row',
    alignItems: 'center',
  },

  legalRowNPWP: {
    minHeight: 92,

    flexDirection: 'row',
    alignItems: 'center',
  },

  legalTextContainer: {
    flex: 1,
  },

  legalLabel: {
    color: '#596269',

    fontSize: 13,

    fontWeight: '500',

    marginBottom: 4,
  },

  legalValue: {
    color: '#172F3E',

    fontSize: 16,

    fontWeight: '800',
  },

  legalCheckIcon: {
    width: 20,
    height: 20,

    marginLeft: 8,
  },

  divider: {
    height: 1,

    backgroundColor: '#DCE8EF',
  },

  nibValue: {
    color: '#173248',

    fontSize: 16,

    fontWeight: '800',

    letterSpacing: 1.1,
  },

  nibRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',

    marginLeft: 10,
  },

  ossBadge: {
    backgroundColor: '#E4F4FF',

    borderRadius: 14,

    paddingHorizontal: 9,
    paddingVertical: 5,

    marginBottom: 8,
  },

  ossText: {
    color: '#4580A0',

    fontSize: 11.5,

    fontWeight: '800',
  },

  copyButton: {
    width: 25,
    height: 25,

    alignItems: 'center',
    justifyContent: 'center',
  },

  copyIcon: {
    width: 21,
    height: 21,
  },

  npwpValue: {
    color: '#173248',

    fontSize: 16,

    fontWeight: '800',

    letterSpacing: 0.7,
  },

  kppText: {
    color: '#61686D',

    fontSize: 13,

    fontWeight: '500',

    marginTop: 2,
  },

  npwpIcon: {
    width: 22,
    height: 22,

    marginLeft: 10,
  },


  // ==========================================================
  // LOCATION HEADER
  // ==========================================================

  locationHeader: {
    minHeight: 58,

    backgroundColor: '#FFFFFF',

    marginTop: 15,

    paddingHorizontal: 27,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  locationTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },

  locationIconBox: {
    width: 36,
    height: 36,

    borderRadius: 9,

    backgroundColor: '#E1F0FC',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 8,
  },

  locationIcon: {
    width: 22,
    height: 22,
  },

  locationTitle: {
    color: '#173248',

    fontSize: 18,

    fontWeight: '800',

    flexShrink: 1,
  },

  locationCountBadge: {
    backgroundColor: '#E3F2FC',

    borderRadius: 13,

    paddingHorizontal: 9,
    paddingVertical: 5,

    marginLeft: 8,
  },

  locationCountText: {
    color: '#5182A0',

    fontSize: 11.5,

    fontWeight: '800',
  },


  // ==========================================================
  // MAIN OFFICE
  // ==========================================================

  officeSection: {
    backgroundColor: '#FFFFFF',

    paddingHorizontal: 27,

    paddingTop: 8,
  },

  officeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  officeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,
  },

  blueDot: {
    width: 9,
    height: 9,

    borderRadius: 5,

    backgroundColor: '#3D748F',

    marginRight: 7,
  },

  officeTitle: {
    color: '#34454E',

    fontSize: 13.5,

    fontWeight: '800',

    flexShrink: 1,
  },

  distanceText: {
    color: '#4D809C',

    fontSize: 12,

    fontWeight: '800',

    marginLeft: 7,
  },

  addressText: {
    color: '#626A6F',

    fontSize: 16,

    fontWeight: '500',

    lineHeight: 23,

    marginTop: 8,
  },


  // ==========================================================
  // MAP
  // ==========================================================

  mapWrapper: {
    width: '100%',

    height: 146,

    borderRadius: 13,

    overflow: 'hidden',

    marginTop: 11,

    position: 'relative',
  },

  mapImage: {
    width: '100%',
    height: '100%',
  },

  mapDistanceBadge: {
    position: 'absolute',

    left: 9,
    bottom: 10,

    backgroundColor: 'rgba(255,255,255,0.96)',

    borderRadius: 15,

    paddingHorizontal: 9,
    paddingVertical: 6,

    flexDirection: 'row',
    alignItems: 'center',

    elevation: 2,
  },

  mapPin: {
    color: '#315F78',

    fontSize: 13,

    marginRight: 4,
  },

  mapDistanceText: {
    color: '#263D4B',

    fontSize: 11.5,

    fontWeight: '800',
  },


  // ==========================================================
  // SECOND LOCATION
  // ==========================================================

  secondLocation: {
    backgroundColor: '#FFFFFF',

    marginHorizontal: 27,

    paddingTop: 12,
    paddingBottom: 16,

    borderTopWidth: 1,
    borderTopColor: '#DCE8EF',

    marginTop: 12,
  },

  secondLocationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  grayDot: {
    width: 9,
    height: 9,

    borderRadius: 5,

    backgroundColor: '#747B7F',

    marginRight: 7,
  },

  secondLocationTitle: {
    color: '#34454E',

    fontSize: 13.5,

    fontWeight: '800',
  },

  secondLocationAddress: {
    color: '#626A6F',

    fontSize: 16,

    fontWeight: '500',

    lineHeight: 23,

    marginTop: 7,
  },


  // ==========================================================
  // BOTTOM
  // ==========================================================

  bottomSpace: {
    height: 150,
  },

});

export default DataPerusahaanScreen;