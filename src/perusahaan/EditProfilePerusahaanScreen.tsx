import React, { useEffect, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StatusBar,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { profileApi } from '../services/profile.api';

// ============================================================
// ASSETS
// ============================================================

const iconBack = require('../assets/perusahaan/editProfilMitra/iconBack.png');
const iconMitraAktif = require('../assets/perusahaan/editProfilMitra/iconMitraAktif.png');

const iconKetentuan = require('../assets/perusahaan/editProfilMitra/iconKetentuan.png');

const bannerProfil = require('../assets/perusahaan/editProfilMitra/bannerProfil.png');
const iconGantiGambar = require('../assets/perusahaan/editProfilMitra/iconGantiGambar.png');

const logoNusantaraDigitalRaya = require('../assets/perusahaan/editProfilMitra/logoNusantaraDigitalRaya.png');
const iconUpload = require('../assets/perusahaan/editProfilMitra/iconUpload.png');
const iconDelete = require('../assets/perusahaan/editProfilMitra/iconDelete.png');

const iconQuote = require('../assets/perusahaan/editProfilMitra/iconQuote.png');

const iconLock = require('../assets/perusahaan/editProfilMitra/iconLock.png');
const iconInfo = require('../assets/perusahaan/editProfilMitra/iconInfo.png');
const iconDropdown = require('../assets/perusahaan/editProfilMitra/iconDropdown.png');

const iconEmail = require('../assets/perusahaan/editProfilMitra/iconEmail.png');
const iconGlobe = require('../assets/perusahaan/editProfilMitra/iconGlobe.png');
const iconPhone = require('../assets/perusahaan/editProfilMitra/iconPhone.png');
const iconLink = require('../assets/perusahaan/editProfilMitra/iconLink.png');

const iconLocation = require('../assets/perusahaan/editProfilMitra/iconLocation.png');
const iconBuilding = require('../assets/perusahaan/editProfilMitra/iconBuilding.png');
const mapKantorUtama = require('../assets/perusahaan/editProfilMitra/mapKantorUtama.png');

const iconPIC = require('../assets/perusahaan/editProfilMitra/iconPIC.png');
const iconBriefcase = require('../assets/perusahaan/editProfilMitra/iconBriefcase.png');
const iconAt = require('../assets/perusahaan/editProfilMitra/iconAt.png');
const iconWhatsApp = require('../assets/perusahaan/editProfilMitra/iconWhatsApp.png');

const iconSave = require('../assets/perusahaan/editProfilMitra/iconSave.png');
const iconCheck = require('../assets/perusahaan/editProfilMitra/iconCheck.png');

// ============================================================
// SCREEN
// ============================================================

const EditProfilePerusahaanScreen = ({navigation}: any) => {
  const [companyName, setCompanyName] = useState('');
  const [website, setWebsite] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [picName, setPicName] = useState('');
  const [picPhone, setPicPhone] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then(res => {
        if (!mounted) return;
        const data: any = res?.data || {};
        setCompanyName(data.company_name || '');
        setWebsite(data.website || '');
        setPhone(data.phone || '');
        setAddress(data.address || '');
        setPicName(data.pic_name || '');
        setPicPhone(data.pic_phone || '');
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, []);

  const handleSaveProfile = async () => {
    if (isSaving) return;
    if (!companyName.trim()) {
      Alert.alert('Data Belum Lengkap', 'Nama perusahaan wajib diisi.');
      return;
    }
    try {
      setIsSaving(true);
      await profileApi.updateProfile({
        company_name: companyName.trim(),
        website: website.trim() || undefined,
        phone: phone.trim() || undefined,
        address: address.trim() || undefined,
        pic_name: picName.trim() || undefined,
        pic_phone: picPhone.trim() || undefined,
      });
      navigation.navigate('StatusPengajuanData');
    } catch (err: any) {
      Alert.alert('Gagal Menyimpan', err?.message || 'Tidak dapat memperbarui profil perusahaan.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFD"
        translucent={false}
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
            Edit Profil Mitra
          </Text>

          <View style={styles.activeBadge}>

            <Image
              source={iconMitraAktif}
              style={styles.activeBadgeIcon}
              resizeMode="contain"
            />

            <Text style={styles.activeBadgeText}>
              Mitra
            </Text>

            <Text style={styles.activeBadgeText}>
              Aktif
            </Text>

          </View>

        </View>

        {/* ==================================================
            CONTENT
            ================================================== */}

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}>

          {/* ==================================================
              KETENTUAN SINKRONISASI
              ================================================== */}

          <View style={styles.syncCard}>

            <View style={styles.syncIconBox}>

              <Image
                source={iconKetentuan}
                style={styles.syncIcon}
                resizeMode="contain"
              />

            </View>

            <View style={styles.syncTextContainer}>

              <Text style={styles.syncTitle}>
                Ketentuan Sinkronisasi
              </Text>

              <Text style={styles.syncDescription}>
                Perubahan data legalitas/entitas resmi ditinjau
                Admin (1-2 hari kerja).
              </Text>

            </View>

          </View>

          {/* ==================================================
              SECTION 1
              ================================================== */}

          <View style={styles.sectionContainer}>

            <View style={styles.sectionTitleRow}>

              <View style={styles.sectionNumberBar} />

              <Text style={styles.sectionTitle}>
                1. Identitas Visual & Banner
              </Text>

            </View>

            {/* BANNER */}

            <Text style={styles.fieldLabel}>
              Banner Sampul Profil (Opsional)
            </Text>

            <View style={styles.bannerWrapper}>

              <Image
                source={bannerProfil}
                style={styles.bannerImage}
                resizeMode="cover"
              />

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.changeImageButton}>

                <Image
                  source={iconGantiGambar}
                  style={styles.changeImageIcon}
                  resizeMode="contain"
                />

                <Text style={styles.changeImageText}>
                  Ganti Gambar
                </Text>

              </TouchableOpacity>

            </View>

            <Text style={styles.helperText}>
              Rekomendasi rasio 16:9 atau 1200×400 px, maks 2MB.
            </Text>

            {/* LOGO */}

            <Text style={[styles.fieldLabel, styles.logoLabel]}>
              Logo Perusahaan
            </Text>

            <View style={styles.logoUploadBox}>

              <View style={styles.logoPreviewBox}>

                <Image
                  source={logoNusantaraDigitalRaya}
                  style={styles.logoPreview}
                  resizeMode="contain"
                />

              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.uploadButton}>

                <Image
                  source={iconUpload}
                  style={styles.uploadIcon}
                  resizeMode="contain"
                />

                <Text style={styles.uploadText}>
                  Unggah Logo
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.deleteButton}>

                <Image
                  source={iconDelete}
                  style={styles.deleteIcon}
                  resizeMode="contain"
                />

              </TouchableOpacity>

              <Text style={styles.logoHelperText}>
                PNG, JPG, atau SVG (maks. 2MB).
              </Text>

            </View>

            {/* TAGLINE */}

            <Text style={styles.fieldLabel}>
              Tagline / Slogan Perusahaan
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconQuote}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                defaultValue="Solusi IT & Software House Nusantara"
                placeholderTextColor="#69767E"
              />

            </View>

          </View>

          {/* ==================================================
              SECTION 2
              ================================================== */}

          <View style={styles.sectionContainer}>

            <View style={styles.sectionTitleRow}>

              <View style={styles.sectionNumberBar} />

              <Text style={styles.sectionTitle}>
                2. Informasi Umum & Skala Bisnis
              </Text>

            </View>

            {/* NAMA RESMI */}

            <View style={styles.labelWithBadgeRow}>

              <Text style={styles.fieldLabel}>
                Nama Resmi Perusahaan (AHU
                {'\n'}
                Kemenkumham)
              </Text>

              <View style={styles.lockedBadge}>

                <Image
                  source={iconLock}
                  style={styles.lockIcon}
                  resizeMode="contain"
                />

                <Text style={styles.lockedText}>
                  Terkunci
                </Text>

              </View>

            </View>

            <View style={styles.inputBox}>

              <TextInput
                style={styles.inputTextNoIcon}
                value={companyName}
                onChangeText={setCompanyName}
                placeholder="Nama resmi perusahaan"
                placeholderTextColor="#69767E"
              />

            </View>

            <View style={styles.infoNote}>

              <Image
                source={iconInfo}
                style={styles.infoNoteIcon}
                resizeMode="contain"
              />

              <Text style={styles.infoNoteText}>
                Untuk koreksi nama entitas, ajukan melalui
                permohonan legal Polinela.
              </Text>

            </View>

            {/* BIDANG INDUSTRI */}

            <Text style={styles.fieldLabel}>
              Bidang Industri & Sektor
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.selectBox}>

              <Text style={styles.selectText}>
                Teknologi & Rekayasa Perangkat Lunak
              </Text>

              <Image
                source={iconDropdown}
                style={styles.dropdownIcon}
                resizeMode="contain"
              />

            </TouchableOpacity>

            {/* SKALA */}

            <Text style={styles.fieldLabel}>
              Skala & Ukuran Perusahaan
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.selectBox}>

              <Text style={styles.selectText}>
                50 - 100 Karyawan (Skala Menengah)
              </Text>

              <Image
                source={iconDropdown}
                style={styles.dropdownIcon}
                resizeMode="contain"
              />

            </TouchableOpacity>

            {/* DESKRIPSI */}

            <View style={styles.descriptionLabelRow}>

              <Text style={styles.fieldLabel}>
                Deskripsi Profil & Kemitraan Kampus
              </Text>

              <Text style={styles.characterCount}>
                342/1000
              </Text>

            </View>

            <View style={styles.descriptionBox}>

              <TextInput
                style={styles.descriptionInput}
                multiline
                textAlignVertical="top"
                defaultValue={
                  'PT Nusantara Digital Raya adalah software development company berbasis di Bandar Lampung & Jakarta. Kami berfokus pada pembangunan solusi cloud enterprise, IoT pertanian, dan aplikasi mobile. Berkolaborasi secara aktif bersama Politeknik Negeri Lampung.'
                }
                placeholderTextColor="#69767E"
              />

            </View>

            <Text style={styles.descriptionHelper}>
              Deskripsi ini langsung terlihat oleh mahasiswa saat
              menjelajahi lowongan mitra.
            </Text>

          </View>

          {/* ==================================================
              SECTION 3
              ================================================== */}

          <View style={styles.sectionContainer}>

            <View style={styles.sectionTitleRow}>

              <View style={styles.sectionNumberBar} />

              <Text style={styles.sectionTitle}>
                3. Kontak Resmi & Media
              </Text>

            </View>

            {/* EMAIL */}

            <Text style={styles.fieldLabel}>
              Email Resmi Kantor
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconEmail}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                defaultValue="contact@nusantaradigital.id"
                keyboardType="email-address"
                autoCapitalize="none"
              />

            </View>

            {/* WEBSITE */}

            <Text style={styles.fieldLabel}>
              Situs Web Resmi
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconGlobe}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                value={website}
                onChangeText={setWebsite}
                placeholder="https://perusahaan.id"
                autoCapitalize="none"
              />

            </View>

            {/* TELEPON */}

            <Text style={styles.fieldLabel}>
              Nomor Telepon Kantor (Fixed Line)
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconPhone}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                value={phone}
                onChangeText={setPhone}
                placeholder="+62 ..."
                keyboardType="phone-pad"
              />

            </View>

            {/* LINKEDIN */}

            <Text style={styles.fieldLabel}>
              LinkedIn Profil Perusahaan
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconLink}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                defaultValue="https://linkedin.com/company/nusantaradigi"
                autoCapitalize="none"
              />

            </View>

          </View>

          {/* ==================================================
              SECTION 4
              ================================================== */}

          <View style={styles.sectionContainer}>

            <View style={styles.sectionTitleRow}>

              <View style={styles.sectionNumberBar} />

              <Text style={styles.sectionTitle}>
                4. Lokasi & Hub Operasional
              </Text>

            </View>

            {/* ALAMAT */}

            <Text style={styles.fieldLabel}>
              Alamat Kantor Utama (Headquarters)
            </Text>

            <View style={styles.addressBox}>

              <Image
                source={iconLocation}
                style={styles.addressIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.addressInput}
                multiline
                value={address}
                onChangeText={setAddress}
                placeholder="Alamat lengkap kantor"
              />

            </View>

            {/* KOTA + PROVINSI */}

            <View style={styles.twoColumnRow}>

              <View style={styles.columnItem}>

                <Text style={styles.fieldLabel}>
                  Kota
                </Text>

                <View style={styles.smallInputBox}>

                  <TextInput
                    style={styles.smallInputText}
                    defaultValue="Bandar Lampung"
                  />

                </View>

              </View>

              <View style={styles.columnItem}>

                <Text style={styles.fieldLabel}>
                  Provinsi
                </Text>

                <View style={styles.smallInputBox}>

                  <TextInput
                    style={styles.smallInputText}
                    defaultValue="Lampung"
                  />

                </View>

              </View>

            </View>

            {/* HUB */}

            <Text style={styles.fieldLabel}>
              Hub Operasional / Cabang (Opsional)
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconBuilding}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                defaultValue="Co-working Tech Hub Lt. 4, Kuningan Barat,"
              />

            </View>

            {/* MAP */}

            <Text style={styles.mapLabel}>
              Pratinjau Koordinat Kantor
            </Text>

            <View style={styles.mapWrapper}>

              <Image
                source={mapKantorUtama}
                style={styles.mapImage}
                resizeMode="cover"
              />

              <View style={styles.mapLocationBadge}>

                <Image
                  source={iconLocation}
                  style={styles.mapLocationIcon}
                  resizeMode="contain"
                />

                <Text style={styles.mapLocationText}>
                  Rajabasa, Dekat Kampus Polinela
                </Text>

              </View>

            </View>

          </View>

          {/* ==================================================
              SECTION 5
              ================================================== */}

          <View style={styles.sectionContainer}>

            <View style={styles.sectionTitleRow}>

              <View style={styles.sectionNumberBar} />

              <Text style={styles.sectionTitle}>
                5. PIC Narahubung Polinela
              </Text>

              <View style={styles.campusAccessBadge}>

                <Text style={styles.campusAccessText}>
                  Akses Kampus
                </Text>

              </View>

            </View>

            <Text style={styles.picDescription}>
              Informasi person-in-charge untuk koordinasi kurikulum,
              penandatanganan MoU, dan monitoring magang
              mahasiswa Politeknik Negeri Lampung.
            </Text>

            {/* NAMA PIC */}

            <Text style={styles.fieldLabel}>
              Nama Lengkap PIC
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconPIC}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                value={picName}
                onChangeText={setPicName}
                placeholder="Nama lengkap PIC"
              />

            </View>

            {/* JABATAN */}

            <Text style={styles.fieldLabel}>
              Jabatan / Departemen
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconBriefcase}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                defaultValue="Lead Talent Acquisition & Hubungan Industri"
              />

            </View>

            {/* EMAIL PIC */}

            <Text style={styles.fieldLabel}>
              Email PIC (Domain Perusahaan)
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconAt}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                defaultValue="amanda.p@nusantaradigital.id"
                keyboardType="email-address"
                autoCapitalize="none"
              />

            </View>

            {/* WHATSAPP */}

            <Text style={styles.fieldLabel}>
              Nomor WhatsApp Aktif Narahubung
            </Text>

            <View style={styles.inputBox}>

              <Image
                source={iconWhatsApp}
                style={styles.inputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.inputText}
                value={picPhone}
                onChangeText={setPicPhone}
                placeholder="+62 ..."
                keyboardType="phone-pad"
              />

            </View>

            <Text style={styles.picHelper}>
              Digunakan oleh Tim Kerja Sama Polinela untuk notifikasi
              darurat & pembaruan MoU.
            </Text>

            {/* ==================================================
                ACTION BUTTON
                ================================================== */}

            <View style={styles.actionRow}>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.cancelButton}
                onPress={() => navigation.goBack()}>

                <Text style={styles.cancelText}>
                  Batal
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.saveButton}
                disabled={isSaving}
                onPress={handleSaveProfile}>

                <Image
                  source={iconSave}
                  style={styles.saveIcon}
                  resizeMode="contain"
                />

                <Text style={styles.saveText}>
                  {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </Text>

              </TouchableOpacity>

            </View>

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
    paddingBottom: 30,
  },

  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    height: 88,

    paddingTop: 18,
    paddingHorizontal: 27,

    backgroundColor: '#F8FAFD',

    flexDirection: 'row',
    alignItems: 'center',

    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F5',
  },

  backButton: {
    width: 44,
    height: 44,

    borderRadius: 22,

    backgroundColor: '#E4F2FF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 9,
  },

  backIcon: {
    width: 24,
    height: 24,
  },

  headerTitle: {
    color: '#103249',

    fontSize: 20,
    fontWeight: '800',

    flex: 1,
  },

  activeBadge: {
    minWidth: 84,
    height: 40,

    borderRadius: 22,

    backgroundColor: '#E5F2EF',

    paddingHorizontal: 10,

    alignItems: 'center',
    justifyContent: 'center',

    flexDirection: 'row',
    flexWrap: 'wrap',

    marginLeft: 7,
  },

  activeBadgeIcon: {
    width: 16,
    height: 16,

    marginRight: 4,
  },

  activeBadgeText: {
    color: '#4DA7A5',

    fontSize: 11.5,
    fontWeight: '800',

    lineHeight: 14,
  },

  // ==========================================================
  // SYNC CARD
  // ==========================================================

  syncCard: {
    marginHorizontal: 27,
    marginTop: 16,

    minHeight: 99,

    borderRadius: 16,

    backgroundColor: '#DCEEFF',

    paddingHorizontal: 13,
    paddingVertical: 13,

    flexDirection: 'row',
  },

  syncIconBox: {
    width: 43,
    height: 43,

    borderRadius: 12,

    backgroundColor: '#0D4262',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 10,
  },

  syncIcon: {
    width: 25,
    height: 25,
  },

  syncTextContainer: {
    flex: 1,
    paddingTop: 1,
  },

  syncTitle: {
    color: '#173B52',

    fontSize: 16,

    fontWeight: '800',

    marginBottom: 4,
  },

  syncDescription: {
    color: '#53636C',

    fontSize: 13.5,

    fontWeight: '500',

    lineHeight: 21,
  },

  // ==========================================================
  // SECTION
  // ==========================================================

  sectionContainer: {
    backgroundColor: '#FFFFFF',

    marginTop: 16,

    paddingHorizontal: 27,
    paddingTop: 7,
    paddingBottom: 19,
  },

  sectionTitleRow: {
    minHeight: 31,

    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 13,
  },

  sectionNumberBar: {
    width: 6,
    height: 20,

    borderRadius: 4,

    backgroundColor: '#2D6B88',

    marginRight: 5,
  },

  sectionTitle: {
    color: '#153A50',

    fontSize: 18,

    fontWeight: '800',

    flexShrink: 1,
  },

  // ==========================================================
  // FIELD
  // ==========================================================

  fieldLabel: {
    color: '#172F3E',

    fontSize: 14,

    fontWeight: '600',

    marginTop: 12,
    marginBottom: 7,
  },

  helperText: {
    color: '#72787D',

    fontSize: 13,

    fontWeight: '500',

    lineHeight: 19,

    marginTop: 5,
  },

  // ==========================================================
  // BANNER
  // ==========================================================

  bannerWrapper: {
    width: '100%',
    height: 128,

    borderRadius: 13,

    overflow: 'hidden',

    position: 'relative',

    backgroundColor: '#EAF3FA',
  },

  bannerImage: {
    width: '100%',
    height: '100%',
  },

  changeImageButton: {
    position: 'absolute',

    right: 8,
    bottom: 8,

    height: 34,

    paddingHorizontal: 10,

    borderRadius: 10,

    backgroundColor: '#F4F9FC',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    elevation: 2,
  },

  changeImageIcon: {
    width: 17,
    height: 17,

    marginRight: 5,
  },

  changeImageText: {
    color: '#173C52',

    fontSize: 12,

    fontWeight: '800',
  },

  // ==========================================================
  // LOGO UPLOAD
  // ==========================================================

  logoLabel: {
    marginTop: 22,
  },

  logoUploadBox: {
    minHeight: 82,

    borderRadius: 14,

    backgroundColor: '#E7F3FF',

    paddingHorizontal: 10,
    paddingVertical: 9,

    flexDirection: 'row',
    alignItems: 'center',
  },

  logoPreviewBox: {
    width: 75,
    height: 62,

    borderRadius: 8,

    backgroundColor: '#FFFFFF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 8,
  },

  logoPreview: {
    width: 62,
    height: 54,
  },

  uploadButton: {
    height: 43,

    borderRadius: 11,

    backgroundColor: '#D3EAFB',

    paddingHorizontal: 13,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  uploadIcon: {
    width: 18,
    height: 18,

    marginRight: 6,
  },

  uploadText: {
    color: '#17415A',

    fontSize: 13,

    fontWeight: '700',
  },

  deleteButton: {
    width: 43,
    height: 43,

    borderRadius: 11,

    backgroundColor: '#FDEBED',

    alignItems: 'center',
    justifyContent: 'center',

    marginLeft: 7,
  },

  deleteIcon: {
    width: 19,
    height: 19,
  },

  logoHelperText: {
    position: 'absolute',

    left: 91,
    bottom: 5,

    color: '#778087',

    fontSize: 11.5,

    fontWeight: '500',
  },

  // ==========================================================
  // INPUT
  // ==========================================================

  inputBox: {
    minHeight: 55,

    borderRadius: 13,

    backgroundColor: '#E8F4FF',

    paddingHorizontal: 14,

    flexDirection: 'row',
    alignItems: 'center',
  },

  inputIcon: {
    width: 21,
    height: 21,

    marginRight: 11,
  },

  inputText: {
    flex: 1,

    color: '#23465A',

    fontSize: 16,

    fontWeight: '500',

    paddingVertical: 7,
  },

  inputTextNoIcon: {
    flex: 1,

    color: '#626D74',

    fontSize: 16,

    fontWeight: '500',

    paddingVertical: 7,
  },

  // ==========================================================
  // SECTION 2
  // ==========================================================

  labelWithBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  lockedBadge: {
    backgroundColor: '#DCEEFF',

    borderRadius: 14,

    paddingHorizontal: 8,
    paddingVertical: 5,

    flexDirection: 'row',
    alignItems: 'center',

    marginLeft: 8,
  },

  lockIcon: {
    width: 13,
    height: 13,

    marginRight: 3,
  },

  lockedText: {
    color: '#5B6B75',

    fontSize: 11,

    fontWeight: '700',
  },

  infoNote: {
    flexDirection: 'row',

    marginTop: 5,

    paddingRight: 5,
  },

  infoNoteIcon: {
    width: 15,
    height: 15,

    marginTop: 2,

    marginRight: 5,
  },

  infoNoteText: {
    flex: 1,

    color: '#777E83',

    fontSize: 12.5,

    lineHeight: 17,
  },

  selectBox: {
    minHeight: 55,

    borderRadius: 13,

    backgroundColor: '#E8F4FF',

    paddingHorizontal: 17,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  selectText: {
    flex: 1,

    color: '#21475D',

    fontSize: 16,

    fontWeight: '500',
  },

  dropdownIcon: {
    width: 18,
    height: 18,

    marginLeft: 8,
  },

  descriptionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginTop: 2,
  },

  characterCount: {
    color: '#72797D',

    fontSize: 12,

    fontWeight: '600',

    marginTop: 12,
  },

  descriptionBox: {
    minHeight: 158,

    borderRadius: 13,

    backgroundColor: '#E8F4FF',

    paddingHorizontal: 15,
    paddingVertical: 8,
  },

  descriptionInput: {
    flex: 1,

    color: '#21475D',

    fontSize: 16,

    fontWeight: '500',

    lineHeight: 24,

    padding: 0,
  },

  descriptionHelper: {
    color: '#81878B',

    fontSize: 12.5,

    lineHeight: 17,

    marginTop: 6,
  },

  // ==========================================================
  // SECTION 4
  // ==========================================================

  addressBox: {
    minHeight: 73,

    borderRadius: 13,

    backgroundColor: '#E8F4FF',

    paddingHorizontal: 14,
    paddingVertical: 7,

    flexDirection: 'row',
    alignItems: 'center',
  },

  addressIcon: {
    width: 22,
    height: 22,

    marginRight: 11,
  },

  addressInput: {
    flex: 1,

    color: '#21475D',

    fontSize: 16,

    fontWeight: '500',

    lineHeight: 22,

    paddingVertical: 5,
  },

  twoColumnRow: {
    flexDirection: 'row',

    gap: 9,
  },

  columnItem: {
    flex: 1,
  },

  smallInputBox: {
    minHeight: 55,

    borderRadius: 13,

    backgroundColor: '#E8F4FF',

    paddingHorizontal: 14,

    justifyContent: 'center',
  },

  smallInputText: {
    color: '#21475D',

    fontSize: 16,

    fontWeight: '500',

    padding: 0,
  },

  mapLabel: {
    color: '#747B80',

    fontSize: 12.5,

    fontWeight: '500',

    marginTop: 15,
    marginBottom: 6,
  },

  mapWrapper: {
    width: '100%',
    height: 143,

    borderRadius: 13,

    overflow: 'hidden',

    position: 'relative',
  },

  mapImage: {
    width: '100%',
    height: '100%',
  },

  mapLocationBadge: {
    position: 'absolute',

    left: 9,
    bottom: 9,

    backgroundColor: '#FFFFFF',

    borderRadius: 8,

    paddingHorizontal: 9,
    paddingVertical: 6,

    flexDirection: 'row',
    alignItems: 'center',

    elevation: 2,
  },

  mapLocationIcon: {
    width: 17,
    height: 17,

    marginRight: 4,
  },

  mapLocationText: {
    color: '#274353',

    fontSize: 12,

    fontWeight: '800',
  },

  // ==========================================================
  // SECTION 5
  // ==========================================================

  campusAccessBadge: {
    backgroundColor: '#DDEFFB',

    borderRadius: 13,

    paddingHorizontal: 9,
    paddingVertical: 4,

    marginLeft: 7,
  },

  campusAccessText: {
    color: '#46738D',

    fontSize: 11,

    fontWeight: '800',
  },

  picDescription: {
    color: '#626A70',

    fontSize: 13,

    lineHeight: 18,

    marginBottom: 3,
  },

  picHelper: {
    color: '#7A8185',

    fontSize: 12.5,

    lineHeight: 17,

    marginTop: 7,
  },

  // ==========================================================
  // ACTION
  // ==========================================================

  actionRow: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 22,

    gap: 9,
  },

  cancelButton: {
    width: '33%',

    height: 56,

    borderRadius: 13,

    backgroundColor: '#DDEEFF',

    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelText: {
    color: '#173C53',

    fontSize: 16,

    fontWeight: '800',
  },

  saveButton: {
    flex: 1,

    height: 56,

    borderRadius: 13,

    backgroundColor: '#06344D',

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    elevation: 3,
  },

  saveIcon: {
    width: 21,
    height: 21,

    marginRight: 7,
  },

  saveText: {
    color: '#FFFFFF',

    fontSize: 16,

    fontWeight: '800',
  },

  // ==========================================================
  // BOTTOM
  // ==========================================================

  bottomSpace: {
    height: 80,
  },

});

export default EditProfilePerusahaanScreen;