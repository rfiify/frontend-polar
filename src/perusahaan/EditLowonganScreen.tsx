import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { jobsApi } from '../services/jobs.api';
import { profileApi } from '../services/profile.api';

// ============================================================
// ASSETS
// ============================================================

// COMPANY
const iconCompany = require('../assets/perusahaan/editLowongan/iconCompany.png');

// HEADER
const iconClose = require('../assets/perusahaan/editLowongan/iconClose.png');

// SECTION
const iconInfo = require('../assets/perusahaan/editLowongan/iconinfo.png');
const iconLocation = require('../assets/perusahaan/editLowongan/iconLocation.png');
const iconSkill = require('../assets/perusahaan/editLowongan/iconSkill.png');
const iconDescription = require('../assets/perusahaan/editLowongan/iconDescription.png');
const iconPublication = require('../assets/perusahaan/editLowongan/iconPublication.png');

// VERIFICATION
const iconVerified = require('../assets/perusahaan/iconVerified.png');

// CATEGORY
const iconTechnology = require('../assets/perusahaan/editLowongan/iconTechnology.png');
const iconDesign = require('../assets/perusahaan/editLowongan/iconDesign.png');
const iconManufacture = require('../assets/perusahaan/editLowongan/iconManufacture.png');
const iconAgriculture = require('../assets/perusahaan/editLowongan/iconAgriculture.png');
const iconAccounting = require('../assets/perusahaan/editLowongan/iconAccounting.png');

// WORK SYSTEM
const iconOffline = require('../assets/perusahaan/editLowongan/iconOffline.png');
const iconOnline = require('../assets/perusahaan/editLowongan/iconOnline.png');

// LOCATION
const iconOffice = require('../assets/perusahaan/editLowongan/iconOffice.png');
const iconRemote = require('../assets/perusahaan/editLowongan/iconRemote.png');

// SKILL
const iconCloseSmall = require('../assets/perusahaan/editLowongan/iconCloseSmall.png');
const iconPlus = require('../assets/perusahaan/editLowongan/iconPlus.png');

// DATE
const iconCalendar = require('../assets/perusahaan/editLowongan/iconCalendar.png');

// SAVE
const iconSave = require('../assets/perusahaan/editLowongan/iconSave.png');

type Props = {
  navigation: any;
  route?: any;
};

const EditLowonganScreen = ({ navigation, route }: Props) => {
  const jobId = route?.params?.jobId;
  // ==========================================================
  // STATE
  // ==========================================================

  const [title, setTitle] = useState('');
  const [locationText, setLocationText] = useState('');
  const [descriptionText, setDescriptionText] = useState('');
  const [requirementsText, setRequirementsText] = useState('');
  const [companyName, setCompanyName] = useState('Perusahaan Mitra');
  const [companyIdLabel, setCompanyIdLabel] = useState('Mitra Industri Resmi POLAR');
  const [isSaving, setIsSaving] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState(
    'Teknologi Informasi & Software',
  );

  const [selectedWorkSystem, setSelectedWorkSystem] =
    useState('Offline');

  const [selectedLocation, setSelectedLocation] =
    useState('Kantor Perusahaan');

  const [skills, setSkills] = useState([
    'JavaScript',
    'React.js',
    'Tailwind CSS',
    'Git & GitHub',
    'REST API',
    'Figma Dasar',
  ]);

  const [skillInput, setSkillInput] = useState('');

  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (!mounted || !res?.data) return;
        if (res.data.company_name) setCompanyName(String(res.data.company_name));
        const cid = res.data.id_company || res.data.id;
        if (cid) setCompanyIdLabel(`Mitra Industri POLAR • ID: ${cid}`);
      })
      .catch(() => null);
    if (!jobId) {
      return () => {
        mounted = false;
      };
    }
    jobsApi
      .detail(jobId)
      .then(res => {
        if (!mounted) return;
        const job: any = res?.data;
        if (!job) return;
        if (job.title) setTitle(String(job.title));
        if (job.location) setLocationText(String(job.location));
        if (job.description) setDescriptionText(String(job.description));
        if (job.requirements) setRequirementsText(String(job.requirements));
        if (job.category_name || job.category) setSelectedCategory(String(job.category_name || job.category));
        if (Array.isArray(job.skills) && job.skills.length > 0) setSkills(job.skills);
        if (job.work_model || job.job_type) {
          setSelectedWorkSystem(String(job.work_model || job.job_type).toUpperCase() === 'REMOTE' ? 'Online' : 'Offline');
        }
        setIsPublished(String(job.status || '').toUpperCase() !== 'DRAFT');
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [jobId]);

  // ==========================================================
  // CATEGORY
  // ==========================================================

  const categories = [
    {
      name: 'Teknologi Informasi & Software',
      icon: iconTechnology,
    },
    {
      name: 'Desain & Kreatif',
      icon: iconDesign,
    },
    {
      name: 'Teknik & Manufaktur',
      icon: iconManufacture,
    },
    {
      name: 'Agribisnis & Pertanian',
      icon: iconAgriculture,
    },
    {
      name: 'Akuntansi & Keuangan',
      icon: iconAccounting,
    },
  ];

  // ==========================================================
  // ADD SKILL
  // ==========================================================

  const handleAddSkill = () => {
    const value = skillInput.trim();

    if (!value) {
      return;
    }

    if (!skills.includes(value)) {
      setSkills([...skills, value]);
    }

    setSkillInput('');
  };

  // ==========================================================
  // REMOVE SKILL
  // ==========================================================

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter(item => item !== skill));
  };

  // ==========================================================
  // CANCEL
  // ==========================================================

  const handleCancel = () => {
    navigation.goBack();
  };

  // ==========================================================
  // SAVE
  // ==========================================================

  const handleSave = async () => {
    if (isSaving) return;
    if (!jobId) {
      navigation.goBack();
      return;
    }
    if (!title.trim()) {
      Alert.alert('Validasi', 'Judul lowongan wajib diisi.');
      return;
    }
    try {
      setIsSaving(true);
      await jobsApi.update(jobId, {
        title: title.trim(),
        description: descriptionText.trim() || title.trim(),
        requirements: requirementsText.trim(),
        work_model: selectedWorkSystem.toLowerCase() === 'online' ? 'REMOTE' : 'ONSITE',
        placement_address: locationText.trim(),
        location: locationText.trim(),
        skills,
        status: isPublished ? 'PENDING_VERIFICATION' : 'DRAFT',
      });
      Alert.alert('Berhasil', 'Lowongan berhasil diperbarui.', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (err: any) {
      Alert.alert('Gagal', err?.message || 'Tidak dapat memperbarui lowongan.');
    } finally {
      setIsSaving(false);
    }
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        translucent={false}
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      <View style={styles.container}>

        {/* ======================================================
            HEADER
        ====================================================== */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            activeOpacity={0.7}
            onPress={handleCancel}>
            <Image
              source={iconClose}
              style={styles.closeIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Edit Lowongan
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
              COMPANY CARD
          ==================================================== */}

          <View style={styles.companyCard}>
            <View style={styles.companyIconBox}>
              <Image
                source={iconCompany}
                style={styles.companyIcon}
                resizeMode="contain"
              />
            </View>

            <View style={styles.companyContent}>
              <View style={styles.companyNameRow}>
                <Text style={styles.companyName}>
                  {companyName}
                </Text>

                <Image
                  source={iconVerified}
                  style={styles.companyVerified}
                  resizeMode="contain"
                />
              </View>

              <Text
                style={styles.companyDescription}
                numberOfLines={1}>
                {companyIdLabel}
              </Text>
            </View>

            <View style={styles.companyBadge}>
              <Text style={styles.companyBadgeText}>
                Perusahaan
              </Text>
            </View>
          </View>

          {/* ====================================================
              SECTION A
          ==================================================== */}

          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>
              <View style={styles.sectionLetter}>
                <Text style={styles.sectionLetterText}>
                  A
                </Text>
              </View>

              <Text style={styles.sectionTitle}>
                Informasi Dasar Lowongan
              </Text>
            </View>

            <Text style={styles.sectionDescription}>
              Identifikasi posisi peran dan kategori vokasi Polinela.
            </Text>

            {/* POSITION */}

            <Text style={styles.fieldLabel}>
              Judul Posisi / Pekerjaan
              <Text style={styles.required}> *</Text>
            </Text>

            <View style={styles.textBox}>
              <TextInput
                style={styles.textInput}
                value={title}
                onChangeText={setTitle}
                placeholderTextColor="#8C9AAA"
              />
            </View>

            <Text style={styles.helperText}>
              Gunakan nama posisi yang spesifik dan mudah dipahami
              mahasiswa.
            </Text>

            {/* CATEGORY */}

            <Text style={[styles.fieldLabel, styles.categoryLabel]}>
              Kategori Lowongan
              <Text style={styles.required}> *</Text>
            </Text>

            <View style={styles.categoryContainer}>
              {categories.map(category => {
                const active =
                  selectedCategory === category.name;

                return (
                  <TouchableOpacity
                    key={category.name}
                    activeOpacity={0.8}
                    onPress={() =>
                      setSelectedCategory(category.name)
                    }
                    style={[
                      styles.categoryChip,
                      active && styles.categoryChipActive,
                    ]}>

                    <Image
                      source={category.icon}
                      style={[
                        styles.categoryIcon,
                        active && styles.activeIcon,
                      ]}
                      resizeMode="contain"
                    />

                    <Text
                      style={[
                        styles.categoryText,
                        active && styles.categoryTextActive,
                      ]}>
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* WORK SYSTEM */}

            <Text style={styles.fieldLabel}>
              Sistem Kerja
            </Text>

            <View style={styles.workSystemContainer}>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedWorkSystem('Offline')}
                style={[
                  styles.workChip,
                  selectedWorkSystem === 'Offline' &&
                  styles.workChipActive,
                ]}>

                <Image
                  source={iconOffline}
                  style={[
                    styles.workIcon,
                    selectedWorkSystem === 'Offline' &&
                    styles.activeIcon,
                  ]}
                  resizeMode="contain"
                />

                <Text
                  style={[
                    styles.workText,
                    selectedWorkSystem === 'Offline' &&
                    styles.workTextActive,
                  ]}>
                  Offline
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSelectedWorkSystem('Online')}
                style={[
                  styles.workChip,
                  selectedWorkSystem === 'Online' &&
                  styles.workChipActive,
                ]}>

                <Image
                  source={iconOnline}
                  style={[
                    styles.workIcon,
                    selectedWorkSystem === 'Online' &&
                    styles.activeIcon,
                  ]}
                  resizeMode="contain"
                />

                <Text
                  style={[
                    styles.workText,
                    selectedWorkSystem === 'Online' &&
                    styles.workTextActive,
                  ]}>
                  Online
                </Text>
              </TouchableOpacity>

            </View>
          </View>

          {/* ====================================================
              SECTION B
          ==================================================== */}

          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>
              <View style={styles.sectionLetter}>
                <Text style={styles.sectionLetterText}>
                  B
                </Text>
              </View>

              <Text style={styles.sectionTitle}>
                Lokasi Penempatan Kerja
              </Text>
            </View>

            <View style={styles.locationTypeContainer}>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  setSelectedLocation('Kantor Perusahaan')
                }
                style={[
                  styles.locationChip,
                  selectedLocation === 'Kantor Perusahaan' &&
                  styles.locationChipActive,
                ]}>

                <Image
                  source={iconOffice}
                  style={[
                    styles.locationIcon,
                    selectedLocation === 'Kantor Perusahaan' &&
                    styles.activeIcon,
                  ]}
                  resizeMode="contain"
                />

                <Text
                  style={[
                    styles.locationText,
                    selectedLocation === 'Kantor Perusahaan' &&
                    styles.locationTextActive,
                  ]}>
                  Kantor Perusahaan
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  setSelectedLocation('Penuh Daring / Remote')
                }
                style={[
                  styles.locationChip,
                  selectedLocation === 'Penuh Daring / Remote' &&
                  styles.locationChipActive,
                ]}>

                <Image
                  source={iconRemote}
                  style={[
                    styles.locationIcon,
                    selectedLocation === 'Penuh Daring / Remote' &&
                    styles.activeIcon,
                  ]}
                  resizeMode="contain"
                />

                <Text
                  style={[
                    styles.locationText,
                    selectedLocation === 'Penuh Daring / Remote' &&
                    styles.locationTextActive,
                  ]}>
                  Penuh Daring / Remote
                </Text>
              </TouchableOpacity>

            </View>

            <Text style={styles.fieldLabel}>
              Kota / Alamat Penempatan
            </Text>

            <View style={styles.locationInputBox}>
              <Image
                source={iconLocation}
                style={styles.locationInputIcon}
                resizeMode="contain"
              />

              <TextInput
                style={styles.locationInput}
                value={locationText}
                onChangeText={setLocationText}
                numberOfLines={1}
                placeholderTextColor="#8493A1"
              />
            </View>
          </View>

          {/* ====================================================
              SECTION D
          ==================================================== */}

          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>
              <View style={styles.sectionLetter}>
                <Text style={styles.sectionLetterText}>
                  D
                </Text>
              </View>

              <Text style={styles.sectionTitle}>
                Keahlian yang Dibutuhkan
              </Text>
            </View>

            <Text style={styles.skillLabel}>
              Tambah Tag Keahlian / Tech Stack
            </Text>

            <View style={styles.addSkillRow}>

              <TextInput
                style={styles.skillInput}
                value={skillInput}
                onChangeText={setSkillInput}
                placeholder="Ketik keahlian lalu tekan tambah."
                placeholderTextColor="#A4B0BC"
                onSubmitEditing={handleAddSkill}
              />

              <TouchableOpacity
                style={styles.addSkillButton}
                activeOpacity={0.8}
                onPress={handleAddSkill}>

                <Image
                  source={iconPlus}
                  style={styles.plusIcon}
                  resizeMode="contain"
                />

                <Text style={styles.addSkillText}>
                  Tambah
                </Text>
              </TouchableOpacity>

            </View>

            <Text style={styles.selectedSkillLabel}>
              Skill Terpilih ({skills.length})
            </Text>

            <View style={styles.skillsContainer}>
              {skills.map(skill => (
                <View
                  key={skill}
                  style={styles.skillChip}>

                  <Text style={styles.skillChipText}>
                    {skill}
                  </Text>

                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() =>
                      handleRemoveSkill(skill)
                    }>

                    <Image
                      source={iconCloseSmall}
                      style={styles.skillCloseIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>

                </View>
              ))}
            </View>
          </View>

          {/* ====================================================
              SECTION E
          ==================================================== */}

          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>
              <View style={styles.sectionLetter}>
                <Text style={styles.sectionLetterText}>
                  E
                </Text>
              </View>

              <Text style={styles.sectionTitle}>
                Deskripsi & Persyaratan
              </Text>
            </View>

            {/* DESCRIPTION */}

            <Text style={styles.fieldLabel}>
              Deskripsi Pekerjaan
              <Text style={styles.required}> *</Text>
            </Text>

            <View style={styles.largeTextBox}>
              <TextInput
                style={styles.largeTextInput}
                multiline
                textAlignVertical="top"
                value={descriptionText}
                onChangeText={setDescriptionText}
                placeholder="Deskripsi pekerjaan..."
                placeholderTextColor="#8C9AAA"
              />
            </View>

            {/* REQUIREMENT */}

            <Text style={styles.fieldLabel}>
              Persyaratan Mahasiswa / Kualifikasi
              <Text style={styles.required}> *</Text>
            </Text>

            <View style={styles.largeTextBox}>
              <TextInput
                style={styles.largeTextInput}
                multiline
                textAlignVertical="top"
                value={requirementsText}
                onChangeText={setRequirementsText}
                placeholder="Persyaratan dan kualifikasi..."
                placeholderTextColor="#8C9AAA"
              />
            </View>
          </View>

          {/* ====================================================
              SECTION F
          ==================================================== */}

          <View style={styles.sectionCard}>

            <View style={styles.sectionHeader}>
              <View style={styles.sectionLetter}>
                <Text style={styles.sectionLetterText}>
                  F
                </Text>
              </View>

              <Text style={styles.sectionTitle}>
                Pengaturan Publikasi
              </Text>
            </View>

            <Text style={styles.fieldLabel}>
              Batas Akhir Pendaftaran
              <Text style={styles.required}> *</Text>
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.dateBox}>

              <Image
                source={iconCalendar}
                style={styles.dateIcon}
                resizeMode="contain"
              />

              <Text style={styles.dateText}>
                30 November 2024
              </Text>
            </TouchableOpacity>

            {/* PUBLISH SWITCH */}

            <View style={styles.publishCard}>

              <View style={styles.publishContent}>
                <Text style={styles.publishTitle}>
                  Langsung Publikasikan ke Portal
                  {'\n'}
                  Mahasiswa
                </Text>

                <Text style={styles.publishDescription}>
                  Lowongan akan segera tayang
                </Text>
              </View>

              <Switch
                value={isPublished}
                onValueChange={setIsPublished}
                trackColor={{
                  false: '#C8D3DD',
                  true: '#0B3854',
                }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#C8D3DD"
              />
            </View>

            {/* VERIFICATION NOTICE */}

            <View style={styles.verificationNotice}>

              <Image
                source={iconVerified}
                style={styles.verificationIcon}
                resizeMode="contain"
              />

              <Text style={styles.verificationText}>
                Lowongan dari Mitra Terverifikasi akan otomatis
                mendapat lencana prioritas kurikulum POLAR.
              </Text>

            </View>
          </View>

          {/* ====================================================
              BOTTOM ACTION - PALING BAWAH HALAMAN
          ==================================================== */}

          <View style={styles.bottomAction}>

            <TouchableOpacity
              style={styles.cancelButton}
              activeOpacity={0.8}
              onPress={handleCancel}>

              <Text style={styles.cancelText}>
                Batalkan
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveButton}
              activeOpacity={0.85}
              onPress={handleSave}>

              <Image
                source={iconSave}
                style={styles.saveIcon}
                resizeMode="contain"
              />

              <Text style={styles.saveText}>
                Simpan Pembaruan
              </Text>
            </TouchableOpacity>

          </View>

          {/* EXTRA SPACE */}

          <View style={styles.bottomSpace} />

        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default EditLowonganScreen;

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
    backgroundColor: '#F8FBFF',
  },

  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    height: 82,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 20,
    paddingTop: 55,

    backgroundColor: '#FFFFFF',

    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F5',
  },

  closeButton: {
    width: 30,
    height: 30,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 10,
  },

  closeIcon: {
    width: 20,
    height: 20,
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '700',

    color: '#10283A',
  },

  // ==========================================================
  // SCROLL
  // ==========================================================

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 20,
  },

  // ==========================================================
  // COMPANY
  // ==========================================================

  companyCard: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#FFFFFF',

    borderRadius: 14,

    paddingHorizontal: 13,
    paddingVertical: 12,

    marginBottom: 11,

    borderWidth: 1,
    borderColor: '#F0F3F6',

    shadowColor: '#10283A',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 5,

    elevation: 1,
  },

  companyIconBox: {
    width: 46,
    height: 46,

    borderRadius: 8,

    backgroundColor: '#DCEEFF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 11,
  },

  companyIcon: {
    width: 29,
    height: 29,
  },

  companyContent: {
    flex: 1,

    minWidth: 0,
  },

  companyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 2,
  },

  companyName: {
    flexShrink: 1,

    fontSize: 16,
    fontWeight: '800',

    color: '#102B40',
  },

  companyVerified: {
    width: 17,
    height: 17,

    marginLeft: 5,
  },

  companyDescription: {
    fontSize: 13,

    color: '#626A71',
  },

  companyBadge: {
    backgroundColor: '#B8DDF5',

    paddingHorizontal: 10,
    paddingVertical: 7,

    borderRadius: 14,

    marginLeft: 6,
  },

  companyBadgeText: {
    fontSize: 12,
    fontWeight: '600',

    color: '#326581',
  },

  // ==========================================================
  // SECTION CARD
  // ==========================================================

  sectionCard: {
    backgroundColor: '#FFFFFF',

    borderRadius: 14,

    paddingHorizontal: 15,
    paddingVertical: 15,

    marginBottom: 11,

    borderWidth: 1,
    borderColor: '#F0F3F6',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 9,
  },

  sectionLetter: {
    width: 40,
    height: 40,

    borderRadius: 20,

    backgroundColor: '#DCEEFF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 11,
  },

  sectionLetterText: {
    fontSize: 17,
    fontWeight: '700',

    color: '#123C59',
  },

  sectionTitle: {
    flex: 1,

    fontSize: 18,
    fontWeight: '800',

    color: '#102A3D',
  },

  sectionDescription: {
    fontSize: 14,
    lineHeight: 19,

    color: '#535B62',

    marginBottom: 13,
  },

  // ==========================================================
  // FIELD
  // ==========================================================

  fieldLabel: {
    fontSize: 16,
    fontWeight: '700',

    color: '#132B3D',

    marginBottom: 8,
  },

  required: {
    color: '#D33B32',
  },

  helperText: {
    fontSize: 13,
    lineHeight: 18,

    color: '#5D6268',

    marginTop: 5,
    marginBottom: 14,
  },

  textBox: {
    minHeight: 57,

    backgroundColor: '#EAF4FF',

    borderRadius: 10,

    paddingHorizontal: 13,

    justifyContent: 'center',
  },

  textInput: {
    minHeight: 53,

    paddingVertical: 8,

    fontSize: 16,

    color: '#183348',
  },

  categoryLabel: {
    marginTop: 1,
  },

  // ==========================================================
  // CATEGORY
  // ==========================================================

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    marginBottom: 14,
  },

  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#DCEEFF',

    paddingHorizontal: 12,
    paddingVertical: 9,

    borderRadius: 9,

    marginRight: 8,
    marginBottom: 8,
  },

  categoryChipActive: {
    backgroundColor: '#173F5D',
  },

  categoryIcon: {
    width: 17,
    height: 17,

    marginRight: 6,
  },

  activeIcon: {
    tintColor: '#FFFFFF',
  },

  categoryText: {
    fontSize: 13,
    fontWeight: '500',

    color: '#17364B',
  },

  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // ==========================================================
  // WORK SYSTEM
  // ==========================================================

  workSystemContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  workChip: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#DCEEFF',

    paddingHorizontal: 13,
    paddingVertical: 10,

    borderRadius: 9,

    marginRight: 8,
  },

  workChipActive: {
    backgroundColor: '#173F5D',
  },

  workIcon: {
    width: 18,
    height: 18,

    marginRight: 6,
  },

  workText: {
    fontSize: 14,
    fontWeight: '600',

    color: '#17364B',
  },

  workTextActive: {
    color: '#FFFFFF',
  },

  // ==========================================================
  // LOCATION
  // ==========================================================

  locationTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    marginBottom: 14,
  },

  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#DCEEFF',

    paddingHorizontal: 12,
    paddingVertical: 9,

    borderRadius: 9,

    marginRight: 8,
    marginBottom: 8,
  },

  locationChipActive: {
    backgroundColor: '#173F5D',
  },

  locationIcon: {
    width: 17,
    height: 17,

    marginRight: 6,
  },

  locationText: {
    fontSize: 13,
    fontWeight: '500',

    color: '#17364B',
  },

  locationTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  locationInputBox: {
    minHeight: 58,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#EAF4FF',

    borderRadius: 10,

    paddingHorizontal: 12,
  },

  locationInputIcon: {
    width: 22,
    height: 22,

    marginRight: 8,
  },

  locationInput: {
    flex: 1,

    fontSize: 16,

    color: '#183348',

    paddingVertical: 8,
  },

  // ==========================================================
  // SKILL
  // ==========================================================

  skillLabel: {
    fontSize: 16,
    fontWeight: '700',

    color: '#132B3D',

    marginBottom: 8,
  },

  addSkillRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 13,
  },

  skillInput: {
    flex: 1,

    height: 50,

    backgroundColor: '#EAF4FF',

    borderRadius: 9,

    paddingHorizontal: 12,

    fontSize: 14,

    color: '#17364B',

    marginRight: 8,
  },

  addSkillButton: {
    height: 50,

    minWidth: 94,

    borderRadius: 9,

    backgroundColor: '#073A57',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 12,
  },

  plusIcon: {
    width: 17,
    height: 17,

    marginRight: 5,

    tintColor: '#FFFFFF',
  },

  addSkillText: {
    fontSize: 14,
    fontWeight: '700',

    color: '#FFFFFF',
  },

  selectedSkillLabel: {
    fontSize: 14,

    color: '#5A6269',

    marginBottom: 8,
  },

  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#D7EBFC',

    paddingLeft: 12,
    paddingRight: 8,
    paddingVertical: 8,

    borderRadius: 15,

    marginRight: 7,
    marginBottom: 7,
  },

  skillChipText: {
    fontSize: 13,

    color: '#1C3A4F',

    marginRight: 7,
  },

  skillCloseIcon: {
    width: 14,
    height: 14,
  },

  // ==========================================================
  // DESCRIPTION
  // ==========================================================

  largeTextBox: {
    minHeight: 155,

    backgroundColor: '#EAF4FF',

    borderRadius: 10,

    paddingHorizontal: 12,
    paddingVertical: 8,

    marginBottom: 14,
  },

  largeTextInput: {
    flex: 1,

    minHeight: 137,

    fontSize: 15,
    lineHeight: 24,

    color: '#183348',

    padding: 0,
  },

  // ==========================================================
  // PUBLICATION
  // ==========================================================

  dateBox: {
    height: 55,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#EAF4FF',

    borderRadius: 10,

    paddingHorizontal: 12,

    marginBottom: 13,
  },

  dateIcon: {
    width: 21,
    height: 21,

    marginRight: 9,
  },

  dateText: {
    fontSize: 15,

    color: '#253D50',
  },

  publishCard: {
    minHeight: 82,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#EAF4FF',

    borderRadius: 12,

    paddingHorizontal: 13,
    paddingVertical: 11,

    marginBottom: 13,
  },

  publishContent: {
    flex: 1,

    paddingRight: 10,
  },

  publishTitle: {
    fontSize: 15,
    lineHeight: 20,

    fontWeight: '800',

    color: '#173347',
  },

  publishDescription: {
    fontSize: 13,

    color: '#6A747D',

    marginTop: 3,
  },

  verificationNotice: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#DCEEFF',

    borderRadius: 10,

    paddingHorizontal: 11,
    paddingVertical: 11,
  },

  verificationIcon: {
    width: 22,
    height: 22,

    marginRight: 8,
  },

  verificationText: {
    flex: 1,

    fontSize: 13,
    lineHeight: 18,

    color: '#234257',
  },

  // ==========================================================
  // BOTTOM SPACE
  // ==========================================================

  bottomSpace: {
    height: 20,
  },

  // ==========================================================
  // BOTTOM ACTION
  // ==========================================================

  bottomAction: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#FFFFFF',

    paddingHorizontal: 12,
    paddingTop: 9,
    paddingBottom: 9,

    borderWidth: 1,
    borderColor: '#E8EDF1',

    borderRadius: 10,

    marginTop: 5,
    marginBottom: 5,
  },

  cancelButton: {
    height: 50,

    minWidth: 84,

    borderRadius: 9,

    backgroundColor: '#DCEEFF',

    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 13,

    marginRight: 6,
  },

  cancelText: {
    fontSize: 13,
    fontWeight: '600',

    color: '#53616D',
  },

  saveButton: {
    flex: 1,

    height: 50,

    borderRadius: 9,

    backgroundColor: '#173F5D',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 12,
  },

  saveIcon: {
    width: 19,
    height: 19,

    marginRight: 6,

    tintColor: '#FFFFFF',
  },

  saveText: {
    fontSize: 14,
    fontWeight: '700',

    color: '#FFFFFF',
  },
});