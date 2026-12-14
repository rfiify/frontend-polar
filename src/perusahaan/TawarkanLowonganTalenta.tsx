import React, { useEffect, useState } from 'react';
import {
  Alert,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Image,
} from 'react-native';
import { gigsApi } from '../services/gigs.api';
import { chatApi } from '../services/chat.api';
import { profileApi } from '../services/profile.api';

// ============================================================
// ASSETS
// ============================================================

const iconClose = require('../assets/perusahaan/tawarkanLowonganTalenta/iconClose.png');

const iconCompany = require('../assets/perusahaan/tawarkanLowonganTalenta/iconCompany.png');
const iconVerified = require('../assets/perusahaan/tawarkanLowonganTalenta/iconVerified.png');

const iconTechnology = require('../assets/perusahaan/tawarkanLowonganTalenta/iconTechnology.png');
const iconDesign = require('../assets/perusahaan/tawarkanLowonganTalenta/iconDesign.png');
const iconManufacture = require('../assets/perusahaan/tawarkanLowonganTalenta/iconManufacture.png');
const iconAgriculture = require('../assets/perusahaan/tawarkanLowonganTalenta/iconAgriculture.png');
const iconAccounting = require('../assets/perusahaan/tawarkanLowonganTalenta/iconAccounting.png');

const iconOffline = require('../assets/perusahaan/tawarkanLowonganTalenta/iconOffline.png');
const iconOnline = require('../assets/perusahaan/tawarkanLowonganTalenta/iconOnline.png');

const iconOffice = require('../assets/perusahaan/tawarkanLowonganTalenta/iconOffice.png');
const iconRemote = require('../assets/perusahaan/tawarkanLowonganTalenta/iconRemote.png');

const iconLocation = require('../assets/perusahaan/tawarkanLowonganTalenta/iconLocation.png');

const iconAdd = require('../assets/perusahaan/tawarkanLowonganTalenta/iconAdd.png');

const iconCloseTag = require('../assets/perusahaan/tawarkanLowonganTalenta/iconCloseTag.png');

const iconOffer = require('../assets/perusahaan/tawarkanLowonganTalenta/iconOffer.png');

// ============================================================
// TYPES
// ============================================================

type Props = {
  navigation: any;
  route?: any;
};

// ============================================================
// DATA
// ============================================================

const kategoriData = [
  {
    id: 'technology',
    title: 'Teknologi Informasi & Software',
    icon: iconTechnology,
  },
  {
    id: 'design',
    title: 'Desain & Kreatif',
    icon: iconDesign,
  },
  {
    id: 'manufacture',
    title: 'Teknik & Manufaktur',
    icon: iconManufacture,
  },
  {
    id: 'agriculture',
    title: 'Agribisnis & Pertanian',
    icon: iconAgriculture,
  },
  {
    id: 'accounting',
    title: 'Akuntansi & Keuangan',
    icon: iconAccounting,
  },
];

const skillAwal = [
  'JavaScript',
  'React.js',
  'Tailwind CSS',
  'Git & GitHub',
  'REST API',
  'Figma Dasar',
];

// ============================================================
// COMPONENT
// ============================================================

const TawarkanLowonganTalenta = ({navigation, route}: Props) => {
  const [companyName, setCompanyName] = useState('Perusahaan Mitra');
  const [companyIdLabel, setCompanyIdLabel] = useState('Mitra Industri POLAR');
  const [kategoriAktif, setKategoriAktif] = useState('technology');
  const [sistemKerja, setSistemKerja] = useState('offline');
  const [lokasiKerja, setLokasiKerja] = useState('kantor');

  const [judulPosisi, setJudulPosisi] = useState('');

  const [alamat, setAlamat] = useState('');

  const [skillInput, setSkillInput] = useState('');

  const [skills, setSkills] = useState(skillAwal);

  const [deskripsi, setDeskripsi] = useState('');

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (!mounted || !res?.data) return;
        if (res.data.company_name) setCompanyName(String(res.data.company_name));
        if (res.data.id) setCompanyIdLabel(`Mitra Industri POLAR • ID: ${res.data.id}`);
        if (res.data.address) {
          setAlamat(prev => prev || String(res.data.address));
        }
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, []);

  // ============================================================
  // TAMBAH SKILL
  // ============================================================

  const tambahSkill = () => {
    const skill = skillInput.trim();

    if (!skill) {
      return;
    }

    if (skills.includes(skill)) {
      setSkillInput('');
      return;
    }

    setSkills(prev => [...prev, skill]);
    setSkillInput('');
  };

  // ============================================================
  // HAPUS SKILL
  // ============================================================

  const hapusSkill = (skill: string) => {
    setSkills(prev => prev.filter(item => item !== skill));
  };

  // ============================================================
  // TAWARKAN LOWONGAN
  // ============================================================

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTawarkan = async () => {
    if (isSubmitting) return;
    const kandidat =
      route?.params?.kandidat || 'Bagus Pratama';
    const talent = route?.params?.talent;

    if (!judulPosisi.trim() || !deskripsi.trim()) {
      Alert.alert('Data Belum Lengkap', 'Judul posisi dan deskripsi wajib diisi.');
      return;
    }

    try {
      setIsSubmitting(true);
      const studentId = talent?.studentId || talent?.id;
      if (studentId) {
        await gigsApi.sendTalentOffer(studentId, {
          title: judulPosisi.trim(),
          description: deskripsi.trim(),
          work_model: sistemKerja === 'online' ? 'REMOTE' : 'ONSITE',
          placement_address: alamat.trim(),
        });
      }

      const targetUserId = talent?.studentUserId || talent?.user_id;
      let createdConversationId: string | number | undefined;
      if (targetUserId) {
        try {
          const convRes = await chatApi.createConversation({
            recipient_id: targetUserId,
            context_type: 'TALENT_OFFER',
            context_label: `Penawaran · ${judulPosisi.trim()}`,
          });
          const convId = convRes?.data?.id_conversation;
          if (convId) {
            createdConversationId = convId;
            await chatApi.send(convId, {
              message: `Halo ${kandidat}, kami menawarkan posisi "${judulPosisi.trim()}" (${sistemKerja}).`,
            });
          }
        } catch {
          // Non-blocking: offer creation succeeded
        }
      }

      navigation.navigate('PenawaranBerhasilTalenta', {
        kandidat,
        talent,
        conversationId: createdConversationId,
        recipientId: targetUserId,
      });
    } catch (err: any) {
      Alert.alert('Gagal Mengirim Penawaran', err?.message || 'Tidak dapat mengirim penawaran lowongan.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <View style={styles.container}>
      <StatusBar
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* ======================================================
          HEADER
      ====================================================== */}

      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.closeButton}
          onPress={() => navigation.goBack()}>
          <Image source={iconClose} style={styles.closeIcon} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Tawarkan Lowongan
        </Text>
      </View>

      {/* ======================================================
          CONTENT
      ====================================================== */}

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        {/* ====================================================
            COMPANY CARD
        ==================================================== */}

        <View style={styles.companyCard}>
          <View style={styles.companyIconWrapper}>
            <Image
              source={iconCompany}
              style={styles.companyIcon}
            />
          </View>

          <View style={styles.companyInfo}>
            <View style={styles.companyNameRow}>
              <Text
                style={styles.companyName}
                numberOfLines={1}>
                {companyName}
              </Text>

              <Image
                source={iconVerified}
                style={styles.verifiedIcon}
              />
            </View>

            <Text
              style={styles.companySubtitle}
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
            INTRO
        ==================================================== */}

        <Text style={styles.introText}>
          Isi formulir berikut untuk mempublikasikan lowongan kerja
          atau magang baru ke talenta mahasiswa vokasi Polinela.
        </Text>

        {/* ====================================================
            SECTION A
        ==================================================== */}

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionCircle}>
              <Text style={styles.sectionLetter}>A</Text>
            </View>

            <Text style={styles.sectionTitle}>
              Informasi Dasar Lowongan
            </Text>
          </View>

          <Text style={styles.sectionDescription}>
            Identifikasi posisi peran dan kategori vokasi Polinela.
          </Text>

          {/* JUDUL POSISI */}

          <Text style={styles.label}>
            Judul Posisi / Pekerjaan
            <Text style={styles.required}> *</Text>
          </Text>

          <TextInput
            value={judulPosisi}
            onChangeText={setJudulPosisi}
            style={styles.textInput}
            placeholder="Masukkan judul posisi"
            placeholderTextColor="#8A99A8"
          />

          <Text style={styles.helperText}>
            Gunakan nama posisi yang spesifik dan mudah dipahami
            mahasiswa.
          </Text>

          {/* KATEGORI */}

          <Text
            style={[
              styles.label,
              styles.categoryLabel,
            ]}>
            Kategori Lowongan
            <Text style={styles.required}> *</Text>
          </Text>

          <View style={styles.categoryContainer}>
            {kategoriData.map(item => {
              const active = kategoriAktif === item.id;

              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.8}
                  onPress={() =>
                    setKategoriAktif(item.id)
                  }
                  style={[
                    styles.categoryButton,
                    active &&
                      styles.categoryButtonActive,
                  ]}>
                  <Image
                    source={item.icon}
                    style={[
                      styles.categoryIcon,
                      active &&
                        styles.categoryIconActive,
                    ]}
                  />

                  <Text
                    style={[
                      styles.categoryText,
                      active &&
                        styles.categoryTextActive,
                    ]}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* SISTEM KERJA */}

          <Text
            style={[
              styles.label,
              styles.workLabel,
            ]}>
            Sistem Kerja
          </Text>

          <View style={styles.workModeRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                setSistemKerja('offline')
              }
              style={[
                styles.workModeButton,
                sistemKerja === 'offline' &&
                  styles.workModeButtonActive,
              ]}>
              <Image
                source={iconOffline}
                style={[
                  styles.workModeIcon,
                  sistemKerja === 'offline' &&
                    styles.workModeIconActive,
                ]}
              />

              <Text
                style={[
                  styles.workModeText,
                  sistemKerja === 'offline' &&
                    styles.workModeTextActive,
                ]}>
                Offline
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                setSistemKerja('online')
              }
              style={[
                styles.workModeButton,
                sistemKerja === 'online' &&
                  styles.workModeButtonActive,
              ]}>
              <Image
                source={iconOnline}
                style={[
                  styles.workModeIcon,
                  sistemKerja === 'online' &&
                    styles.workModeIconActive,
                ]}
              />

              <Text
                style={[
                  styles.workModeText,
                  sistemKerja === 'online' &&
                    styles.workModeTextActive,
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
            <View style={styles.sectionCircle}>
              <Text style={styles.sectionLetter}>B</Text>
            </View>

            <Text style={styles.sectionTitle}>
              Lokasi Penempatan Kerja
            </Text>
          </View>

          {/* KANTOR */}

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setLokasiKerja('kantor')}
            style={[
              styles.locationModeButton,
              lokasiKerja === 'kantor' &&
                styles.locationModeButtonActive,
            ]}>
            <Image
              source={iconOffice}
              style={[
                styles.locationModeIcon,
                lokasiKerja === 'kantor' &&
                  styles.locationModeIconActive,
              ]}
            />

            <Text
              style={[
                styles.locationModeText,
                lokasiKerja === 'kantor' &&
                  styles.locationModeTextActive,
              ]}>
              Kantor Perusahaan
            </Text>
          </TouchableOpacity>

          {/* REMOTE */}

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setLokasiKerja('remote')}
            style={[
              styles.locationModeButton,
              lokasiKerja === 'remote' &&
                styles.locationModeButtonActive,
            ]}>
            <Image
              source={iconRemote}
              style={[
                styles.locationModeIcon,
                lokasiKerja === 'remote' &&
                  styles.locationModeIconActive,
              ]}
            />

            <Text
              style={[
                styles.locationModeText,
                lokasiKerja === 'remote' &&
                  styles.locationModeTextActive,
              ]}>
              Penuh Daring / Remote
            </Text>
          </TouchableOpacity>

          <Text style={styles.label}>
            Kota / Alamat Penempatan
          </Text>

          <View style={styles.locationInputWrapper}>
            <Image
              source={iconLocation}
              style={styles.locationIcon}
            />

            <TextInput
              value={alamat}
              onChangeText={setAlamat}
              style={styles.locationInput}
              placeholder="Masukkan kota / alamat"
              placeholderTextColor="#8A99A8"
              numberOfLines={1}
            />
          </View>
        </View>

        {/* ====================================================
            SECTION D
        ==================================================== */}

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionCircle}>
              <Text style={styles.sectionLetter}>D</Text>
            </View>

            <Text style={styles.sectionTitle}>
              Keahlian yang Dibutuhkan
            </Text>
          </View>

          <Text style={styles.label}>
            Tambah Tag Keahlian / Tech Stack
          </Text>

          <View style={styles.skillInputRow}>
            <TextInput
              value={skillInput}
              onChangeText={setSkillInput}
              onSubmitEditing={tambahSkill}
              style={styles.skillInput}
              placeholder="Ketik keahlian lalu tekan tambah."
              placeholderTextColor="#A1ACB8"
              returnKeyType="done"
            />

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.addButton}
              onPress={tambahSkill}>
              <Image
                source={iconAdd}
                style={styles.addIcon}
              />

              <Text style={styles.addButtonText}>
                Tambah
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.selectedSkillText}>
            Skill Terpilih ({skills.length})
          </Text>

          <View style={styles.skillContainer}>
            {skills.map(skill => (
              <View
                key={skill}
                style={styles.skillTag}>
                <Text style={styles.skillTagText}>
                  {skill}
                </Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    hapusSkill(skill)
                  }>
                  <Image
                    source={iconCloseTag}
                    style={styles.closeTagIcon}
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
            <View style={styles.sectionCircle}>
              <Text style={styles.sectionLetter}>E</Text>
            </View>

            <Text style={styles.sectionTitle}>
              Deskripsi & Persyaratan
            </Text>
          </View>

          <Text style={styles.label}>
            Deskripsi Pekerjaan
            <Text style={styles.required}> *</Text>
          </Text>

          <TextInput
            value={deskripsi}
            onChangeText={setDeskripsi}
            style={styles.descriptionInput}
            multiline
            textAlignVertical="top"
            placeholder="Masukkan deskripsi pekerjaan"
            placeholderTextColor="#8A99A8"
          />

          <View style={styles.bottomSpace} />
        </View>

        {/* ======================================================
            BOTTOM BUTTON
        ====================================================== */}

        <View style={styles.bottomAction}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.offerButton}
            onPress={handleTawarkan}>
            <Image
              source={iconOffer}
              style={styles.offerIcon}
            />

            <Text style={styles.offerButtonText}>
              Tawarkan Lowongan
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    paddingTop: StatusBar.currentHeight
      ? StatusBar.currentHeight + 12
      : 38,

    height: StatusBar.currentHeight
      ? StatusBar.currentHeight + 76
      : 90,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 20,

    backgroundColor: '#FFFFFF',

    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F5',

    zIndex: 10,
  },

  closeButton: {
    width: 34,
    height: 34,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 12,
  },

  closeIcon: {
    width: 24,
    height: 24,

    resizeMode: 'contain',
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#102638',
  },

  // ==========================================================
  // SCROLL
  // ==========================================================

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 20,
  },

  // ==========================================================
  // COMPANY
  // ==========================================================

  companyCard: {
    width: '100%',

    flexDirection: 'row',
    alignItems: 'center',

    paddingVertical: 8,
    paddingHorizontal: 0,

    marginBottom: 14,
  },

  companyIconWrapper: {
    width: 45,
    height: 45,

    borderRadius: 10,

    backgroundColor: '#E3F1FF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 10,
  },

  companyIcon: {
    width: 25,
    height: 25,

    resizeMode: 'contain',
  },

  companyInfo: {
    flex: 1,

    minWidth: 0,

    paddingRight: 7,
  },

  companyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 2,
  },

  companyName: {
    flexShrink: 1,

    fontSize: 16,
    fontWeight: '700',

    color: '#142A3B',
  },

  verifiedIcon: {
    width: 16,
    height: 16,

    marginLeft: 5,

    resizeMode: 'contain',
  },

  companySubtitle: {
    fontSize: 13,

    color: '#4D555C',

    lineHeight: 18,
  },

  companyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 7,

    borderRadius: 15,

    backgroundColor: '#BFE4FF',
  },

  companyBadgeText: {
    fontSize: 12,

    fontWeight: '600',

    color: '#377495',
  },

  // ==========================================================
  // INTRO
  // ==========================================================

  introText: {
    fontSize: 14,

    lineHeight: 23,

    color: '#4B535A',

    marginBottom: 18,
  },

  // ==========================================================
  // SECTION CARD
  // ==========================================================

  sectionCard: {
    width: '100%',

    backgroundColor: '#FFFFFF',

    borderRadius: 12,

    borderWidth: 1,
    borderColor: '#F0F1F2',

    padding: 0,

    marginBottom: 18,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 3,

    elevation: 1,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 0,

    marginBottom: 8,
  },

  sectionCircle: {
    width: 31,
    height: 31,

    borderRadius: 16,

    backgroundColor: '#CFE7FF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 9,
  },

  sectionLetter: {
    fontSize: 15,

    fontWeight: '500',

    color: '#143C5A',
  },

  sectionTitleWrapper: {
    flex: 1,
  },

  sectionTitle: {
    flex: 1,

    fontSize: 18,

    fontWeight: '700',

    color: '#132A3B',
  },

  sectionDescription: {
    fontSize: 14,

    color: '#535A61',

    lineHeight: 21,

    marginBottom: 14,
  },

  // ==========================================================
  // LABEL
  // ==========================================================

  label: {
    fontSize: 15,

    fontWeight: '700',

    color: '#152C3E',

    marginBottom: 7,
  },

  required: {
    color: '#D93636',
  },

  helperText: {
    fontSize: 13,

    lineHeight: 18,

    color: '#565D63',

    marginTop: 4,

    marginBottom: 14,
  },

  categoryLabel: {
    marginTop: 2,
  },

  workLabel: {
    marginTop: 14,
  },

  // ==========================================================
  // TEXT INPUT
  // ==========================================================

  textInput: {
    width: '100%',

    minHeight: 56,

    backgroundColor: '#EAF4FF',

    borderRadius: 10,

    paddingHorizontal: 15,

    fontSize: 16,

    color: '#172F42',
  },

  // ==========================================================
  // CATEGORY
  // ==========================================================

  categoryContainer: {
    flexDirection: 'row',

    flexWrap: 'wrap',

    gap: 8,
  },

  categoryButton: {
    minHeight: 37,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 12,

    borderRadius: 9,

    backgroundColor: '#DCEEFF',
  },

  categoryButtonActive: {
    backgroundColor: '#1B405D',
  },

  categoryIcon: {
    width: 16,
    height: 16,

    resizeMode: 'contain',

    marginRight: 7,
  },

  categoryIconActive: {
    tintColor: '#FFFFFF',
  },

  categoryText: {
    fontSize: 13,

    fontWeight: '500',

    color: '#183044',
  },

  categoryTextActive: {
    color: '#FFFFFF',
  },

  // ==========================================================
  // WORK MODE
  // ==========================================================

  workModeRow: {
    flexDirection: 'row',

    gap: 9,

    marginBottom: 2,
  },

  workModeButton: {
    minHeight: 45,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 14,

    borderRadius: 10,

    backgroundColor: '#DCEEFF',
  },

  workModeButtonActive: {
    backgroundColor: '#123B59',
  },

  workModeIcon: {
    width: 17,
    height: 17,

    resizeMode: 'contain',

    marginRight: 7,
  },

  workModeIconActive: {
    tintColor: '#FFFFFF',
  },

  workModeText: {
    fontSize: 15,

    fontWeight: '500',

    color: '#193044',
  },

  workModeTextActive: {
    color: '#FFFFFF',
  },

  // ==========================================================
  // LOCATION
  // ==========================================================

  locationModeButton: {
    alignSelf: 'flex-start',

    minHeight: 40,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 13,

    borderRadius: 9,

    backgroundColor: '#DCEEFF',

    marginBottom: 8,
  },

  locationModeButtonActive: {
    backgroundColor: '#173F5C',
  },

  locationModeIcon: {
    width: 17,
    height: 17,

    resizeMode: 'contain',

    marginRight: 7,
  },

  locationModeIconActive: {
    tintColor: '#FFFFFF',
  },

  locationModeText: {
    fontSize: 14,

    fontWeight: '500',

    color: '#183044',
  },

  locationModeTextActive: {
    color: '#FFFFFF',
  },

  locationInputWrapper: {
    width: '100%',

    minHeight: 54,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#EAF4FF',

    borderRadius: 10,

    paddingHorizontal: 14,

    marginTop: 1,
  },

  locationIcon: {
    width: 20,
    height: 20,

    resizeMode: 'contain',

    marginRight: 9,
  },

  locationInput: {
    flex: 1,

    fontSize: 16,

    color: '#183044',

    paddingVertical: 0,
  },

  // ==========================================================
  // SKILL
  // ==========================================================

  skillInputRow: {
    width: '100%',

    flexDirection: 'row',

    alignItems: 'center',

    gap: 8,

    marginBottom: 13,
  },

  skillInput: {
    flex: 1,

    minHeight: 49,

    backgroundColor: '#EAF4FF',

    borderRadius: 9,

    paddingHorizontal: 13,

    fontSize: 14,

    color: '#173044',
  },

  addButton: {
    minHeight: 49,

    paddingHorizontal: 15,

    borderRadius: 9,

    backgroundColor: '#07334E',

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',
  },

  addIcon: {
    width: 17,
    height: 17,

    resizeMode: 'contain',

    tintColor: '#FFFFFF',

    marginRight: 5,
  },

  addButtonText: {
    fontSize: 15,

    fontWeight: '700',

    color: '#FFFFFF',
  },

  selectedSkillText: {
    fontSize: 14,

    color: '#4D555D',

    marginBottom: 8,
  },

  skillContainer: {
    flexDirection: 'row',

    flexWrap: 'wrap',

    gap: 8,
  },

  skillTag: {
    minHeight: 32,

    flexDirection: 'row',
    alignItems: 'center',

    paddingLeft: 12,
    paddingRight: 8,

    borderRadius: 17,

    backgroundColor: '#CFE6FA',
  },

  skillTagText: {
    fontSize: 14,

    color: '#193246',

    marginRight: 7,
  },

  closeTagIcon: {
    width: 16,
    height: 16,

    resizeMode: 'contain',
  },

  // ==========================================================
  // DESCRIPTION
  // ==========================================================

  descriptionInput: {
    width: '100%',

    minHeight: 153,

    backgroundColor: '#EAF4FF',

    borderRadius: 10,

    paddingHorizontal: 14,
    paddingTop: 13,

    fontSize: 16,

    lineHeight: 26,

    color: '#173044',
  },

  // ==========================================================
  // BOTTOM
  // ==========================================================

  bottomSpace: {
    height: 3,
  },

  bottomAction: {
    marginHorizontal: 20,
    marginTop: 5,
    marginBottom: 20,
  },

  offerButton: {
    width: '100%',

    height: 53,

    borderRadius: 12,

    backgroundColor: '#00344F',

    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',
  },

  offerIcon: {
    width: 20,
    height: 20,

    resizeMode: 'contain',

    tintColor: '#FFFFFF',

    marginRight: 9,
  },

  offerButtonText: {
    fontSize: 16,

    fontWeight: '700',

    color: '#FFFFFF',
  },
});

export default TawarkanLowonganTalenta;