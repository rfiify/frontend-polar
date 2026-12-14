import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Platform,
  StatusBar,
  Alert,
  ImageSourcePropType,
} from 'react-native';
import { profileApi } from '../services/profile.api';

type Props = {
  navigation?: any;
  route?: any;
};

type CategoryOption = {
  id: string;
  label: string;
  icon: ImageSourcePropType;
};

const CATEGORY_OPTIONS: CategoryOption[] = [
  {
    id: 'iot',
    label: 'IoT & Web',
    icon: require('../assets/Mahasiswa/leaf.png'),
  },
  {
    id: 'mobile',
    label: 'Mobile App',
    icon: require('../assets/Mahasiswa/phone.png'),
  },
  {
    id: 'uiux',
    label: 'Desain UI/UX',
    icon: require('../assets/Mahasiswa/desain.png'),
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    icon: require('../assets/Mahasiswa/leaf.png'),
  },
];

export default function EditPortofolioMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const paramPortfolio = route?.params?.portfolio;
  const portfolioId =
    route?.params?.portfolioId || paramPortfolio?.id_portfolio || paramPortfolio?.id;

  const [projectTitle, setProjectTitle] = useState(
    paramPortfolio?.title || route?.params?.title || '',
  );
  const [selectedCategory, setSelectedCategory] = useState(
    paramPortfolio?.category || 'IoT & Web',
  );
  const [roleTitle, setRoleTitle] = useState(
    paramPortfolio?.responsibilities || paramPortfolio?.execution_type || 'Developer',
  );
  const [description, setDescription] = useState(paramPortfolio?.summary || '');
  const [techStacks, setTechStacks] = useState<string[]>(
    paramPortfolio?.tech_stack
      ? String(paramPortfolio.tech_stack)
          .split(',')
          .map((s: string) => s.trim())
          .filter(Boolean)
      : ['React Native', 'Laravel'],
  );
  const [repoUrl, setRepoUrl] = useState(paramPortfolio?.github_url || '');
  const [liveDemoUrl, setLiveDemoUrl] = useState(
    paramPortfolio?.demo_url || paramPortfolio?.project_url || '',
  );
  const [showToRecruiter, setShowToRecruiter] = useState(
    String(paramPortfolio?.publication_status || 'PUBLISHED').toUpperCase() !== 'DRAFT',
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!portfolioId || paramPortfolio) return;
    let mounted = true;
    profileApi
      .getStudentPortfolio(portfolioId)
      .then((res: any) => {
        if (!mounted || !res?.data) return;
        const p = res.data;
        setProjectTitle(p.title || '');
        if (p.category) setSelectedCategory(p.category);
        if (p.responsibilities || p.execution_type) {
          setRoleTitle(p.responsibilities || p.execution_type);
        }
        setDescription(p.summary || '');
        if (p.tech_stack) {
          setTechStacks(
            String(p.tech_stack)
              .split(',')
              .map((s: string) => s.trim())
              .filter(Boolean),
          );
        }
        setRepoUrl(p.github_url || '');
        setLiveDemoUrl(p.demo_url || p.project_url || '');
        setShowToRecruiter(
          String(p.publication_status || 'PUBLISHED').toUpperCase() !== 'DRAFT',
        );
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [portfolioId, paramPortfolio]);

  const handleRemoveStack = (target: string) => {
    setTechStacks(prev => prev.filter(item => item !== target));
  };

  const handleAddStack = () => {
    Alert.alert('Tambah Tech Stack', 'Pilih teknologi untuk ditambahkan', [
      {
        text: 'TypeScript',
        onPress: () =>
          setTechStacks(prev =>
            prev.includes('TypeScript') ? prev : [...prev, 'TypeScript'],
          ),
      },
      {
        text: 'PostgreSQL',
        onPress: () =>
          setTechStacks(prev =>
            prev.includes('PostgreSQL') ? prev : [...prev, 'PostgreSQL'],
          ),
      },
      { text: 'Batal', style: 'cancel' },
    ]);
  };

  const handleSaveChanges = async () => {
    if (!projectTitle.trim()) {
      Alert.alert('Validasi', 'Judul Proyek / Produk wajib diisi.');
      return;
    }
    if (!portfolioId) {
      Alert.alert('Error', 'ID portofolio tidak ditemukan.');
      return;
    }
    try {
      setSaving(true);
      await profileApi.updateStudentPortfolio(portfolioId, {
        title: projectTitle.trim(),
        category: selectedCategory,
        responsibilities: roleTitle.trim(),
        summary: description.trim(),
        tech_stack: techStacks.join(', '),
        github_url: repoUrl.trim() || null,
        demo_url: liveDemoUrl.trim() || null,
        project_url: liveDemoUrl.trim() || repoUrl.trim() || null,
        publication_status: showToRecruiter ? 'PUBLISHED' : 'DRAFT',
      });
      navigation?.navigate('StatusPengajuanPortofolioMahasiswa', {
        mode: 'edit',
        title: projectTitle.trim(),
      });
    } catch (err: any) {
      Alert.alert(
        'Gagal Memperbarui',
        err?.message || 'Tidak dapat menyimpan perubahan portofolio.',
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePortfolio = () => {
    navigation?.navigate('HapusPortofolioMahasiswa', {
      portfolioId,
      portfolio: paramPortfolio,
      title: projectTitle,
      category: selectedCategory,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={require('../assets/Mahasiswa/ic-back.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Edit Portofolio</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Dokumentasi Visual & Media */}
        <View style={styles.sectionCard}>
          <View style={styles.mediaHeaderRow}>
            <View style={styles.mediaHeaderLeft}>
              <Text style={styles.sectionTitle}>
                Dokumentasi Visual & Media
              </Text>
              <Text style={styles.sectionSub}>2 dari 5 berkas terpilih</Text>
            </View>

            <TouchableOpacity
              style={styles.sortOrderBtn}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert('Atur Urutan', 'Mode ubah urutan media diaktifkan.')
              }>
              <Text style={styles.sortOrderIcon}>⇄</Text>
              <Text style={styles.sortOrderText}>Atur Urutan</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.mediaCarousel}>
            <View style={styles.mediaSlideCard}>
              <Image
                source={require('../assets/Mahasiswa/portfolio-smart-farming.png')}
                style={styles.mediaSlideImg}
                resizeMode="cover"
              />
              <View style={styles.mainCoverPill}>
                <Text style={styles.mainCoverText}>★ Sampul Utama</Text>
              </View>
              <TouchableOpacity
                style={styles.removeMediaCircle}
                activeOpacity={0.75}
                onPress={() =>
                  Alert.alert('Hapus Media', 'Hapus Greenhouse_IoT.jpg?')
                }>
                <Text style={styles.removeMediaX}>✕</Text>
              </TouchableOpacity>
              <View style={styles.mediaCaptionBar}>
                <Text style={styles.mediaFileName} numberOfLines={1}>
                  Greenhouse_IoT.jpg
                </Text>
                <Text style={styles.mediaFileSize}>2.4 MB</Text>
              </View>
            </View>

            <View style={styles.mediaSlideCard}>
              <Image
                source={require('../assets/Mahasiswa/portfolio-uiux-tani.png')}
                style={styles.mediaSlideImg}
                resizeMode="cover"
              />
              <View style={styles.mediaCaptionBar}>
                <Text style={styles.mediaFileName} numberOfLines={1}>
                  Skema_ESP32.png
                </Text>
                <Text style={styles.mediaFileSize}>1.1 MB</Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.mediaBottomHintRow}>
            <View style={styles.mediaFormatRow}>
              <Image
                source={require('../assets/Mahasiswa/image-gallery.png')}
                style={styles.mediaFormatAsset}
                resizeMode="contain"
              />
              <Text style={styles.mediaFormatText} numberOfLines={1}>
                JPG, PNG, atau MP4 (Maks. 25MB)
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert('Ganti Sampul', 'Pilih foto sampul utama baru.')
              }>
              <Text style={styles.changeCoverLink}>Ganti Sampul</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Informasi Karya */}
        <View style={styles.sectionCard}>
          <View style={styles.iconSectionHeader}>
            <Image
              source={require('../assets/Mahasiswa/edit-doc.png')}
              style={styles.sectionLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.sectionTitle}>Informasi Karya</Text>
          </View>

          <View style={styles.labelCounterRow}>
            <Text style={styles.fieldLabel}>
              Judul Proyek / Produk <Text style={styles.requiredStar}>*</Text>
            </Text>
            <Text style={styles.counterText}>{projectTitle.length}/80</Text>
          </View>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.textInput}
              value={projectTitle}
              onChangeText={setProjectTitle}
              maxLength={80}
              placeholder="Masukkan judul proyek"
              placeholderTextColor="#94A3B8"
            />
          </View>

          <Text style={[styles.fieldLabel, styles.fieldLabelSpaced]}>
            Kategori Utama
          </Text>
          <View style={styles.categoryWrap}>
            {CATEGORY_OPTIONS.map(cat => {
              const isSelected = selectedCategory === cat.label;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryChip,
                    isSelected && styles.categoryChipActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setSelectedCategory(cat.label)}>
                  <Image
                    source={cat.icon}
                    style={[
                      styles.categoryChipAsset,
                      isSelected && styles.categoryChipAssetActive,
                    ]}
                    resizeMode="contain"
                  />
                  <Text
                    style={[
                      styles.categoryChipText,
                      isSelected && styles.categoryChipTextActive,
                    ]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.fieldLabel, styles.fieldLabelSpaced]}>
            Peran / Kontribusi Utama
          </Text>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.textInput}
              value={roleTitle}
              onChangeText={setRoleTitle}
              placeholder="Masukkan peran Anda"
              placeholderTextColor="#94A3B8"
            />
          </View>

          <View style={[styles.labelCounterRow, styles.fieldLabelSpaced]}>
            <Text style={styles.fieldLabel}>
              Deskripsi & Dampak Karya <Text style={styles.requiredStar}>*</Text>
            </Text>
            <Text style={styles.counterText}>
              {Math.max(204, description.length)}/600
            </Text>
          </View>
          <View style={styles.textAreaBox}>
            <TextInput
              style={styles.textAreaInput}
              value={description}
              onChangeText={setDescription}
              multiline
              maxLength={600}
              textAlignVertical="top"
              placeholder="Jelaskan deskripsi dan dampak karya..."
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>

        {/* Tech Stack & Peralatan */}
        <View style={styles.sectionCard}>
          <View style={styles.stackHeaderRow}>
            <View style={styles.iconSectionHeaderInline}>
              <Image
                source={require('../assets/Mahasiswa/leaf.png')}
                style={styles.sectionLeadAsset}
                resizeMode="contain"
              />
              <Text style={styles.sectionTitle}>Tech Stack & Peralatan</Text>
            </View>
            <Text style={styles.stackCountText}>
              {techStacks.length} Ditambahkan
            </Text>
          </View>

          <View style={styles.stackChipsWrap}>
            {techStacks.map((item, idx) => (
              <View key={idx} style={styles.stackChip}>
                <Text style={styles.stackChipText}>{item}</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => handleRemoveStack(item)}>
                  <Text style={styles.stackRemoveX}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity
              style={styles.addStackBtn}
              activeOpacity={0.8}
              onPress={handleAddStack}>
              <Text style={styles.addStackText}>+ Tambah Stack</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tautan & Berkas Riset */}
        <View style={styles.sectionCard}>
          <View style={styles.iconSectionHeader}>
            <Image
              source={require('../assets/Mahasiswa/link.png')}
              style={styles.sectionLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.sectionTitle}>Tautan & Berkas Riset</Text>
          </View>

          <Text style={[styles.fieldLabel, styles.fieldLabelCompact]}>
            Repository Source Code
          </Text>
          <View style={styles.inputBox}>
            <Text style={styles.codeBracketLead}>{'<>'}</Text>
            <TextInput
              style={styles.textInput}
              value={repoUrl}
              onChangeText={setRepoUrl}
              placeholder="https://github.com/..."
              placeholderTextColor="#94A3B8"
            />
          </View>

          <Text style={[styles.fieldLabel, styles.fieldLabelSpaced]}>
            Live Demo / Dashboard URL
          </Text>
          <View style={styles.inputBox}>
            <Image
              source={require('../assets/Mahasiswa/globe.png')}
              style={styles.inputLeadAsset}
              resizeMode="contain"
            />
            <TextInput
              style={styles.textInput}
              value={liveDemoUrl}
              onChangeText={setLiveDemoUrl}
              placeholder="https://..."
              placeholderTextColor="#94A3B8"
            />
          </View>

          <Text style={[styles.fieldLabel, styles.fieldLabelSpaced]}>
            Dokumen Pendukung / Jurnal
          </Text>
          <TouchableOpacity
            style={styles.docFileRow}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Dokumen Pendukung',
                'Laporan_Akhir_SmartFarming_Polinela.pdf',
              )
            }>
            <Image
              source={require('../assets/Mahasiswa/document.png')}
              style={styles.docFileAsset}
              resizeMode="contain"
            />
            <Text style={styles.docFileName} numberOfLines={1}>
              Laporan_Akhir_SmartFarming_Polinela.pdf
            </Text>
          </TouchableOpacity>
        </View>

        {/* Visibilitas & Kolaborasi */}
        <View style={styles.sectionCard}>
          <View style={styles.iconSectionHeader}>
            <Image
              source={require('../assets/Mahasiswa/share.png')}
              style={styles.sectionLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.sectionTitle}>Visibilitas & Kolaborasi</Text>
          </View>

          <View style={styles.recruiterSwitchRow}>
            <View style={styles.recruiterTextCol}>
              <Text style={styles.recruiterTitle}>
                Tampilkan ke Rekruter Industri
              </Text>
              <Text style={styles.recruiterSub}>
                Karya ini dapat direkomendasikan langsung ke mitra magang
                Polinela.
              </Text>
            </View>

            <Switch
              value={showToRecruiter}
              onValueChange={setShowToRecruiter}
              trackColor={{ false: '#CBD5E1', true: '#06263D' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={[styles.fieldLabel, styles.fieldLabelSpaced]}>
            Rekan Tim & Kontributor Kampus
          </Text>

          <View style={styles.memberCard}>
            <View style={styles.memberAvatar}>
              <Text style={styles.memberInitials}>RP</Text>
            </View>

            <View style={styles.memberInfoCol}>
              <Text style={styles.memberName}>Rayhan Pratama</Text>
              <Text style={styles.memberRole}>Ketua Proyek (Anda)</Text>
            </View>

            <View style={styles.ownerBadge}>
              <Text style={styles.ownerBadgeText}>Pemilik</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.inviteMemberBtn}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Undang Rekan Tim',
                'Masukkan NIM mahasiswa Polinela untuk menambahkan kontributor.',
              )
            }>
            <Image
              source={require('../assets/Mahasiswa/user-badge.png')}
              style={styles.inviteMemberAsset}
              resizeMode="contain"
            />
            <Text style={styles.inviteMemberText}>
              Undang Rekan Tim Kampus via NIM
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Action Footer (ikut di-scroll sampai paling bawah) */}
        <View style={styles.bottomFooter}>
          <TouchableOpacity
            style={styles.savePrimaryBtn}
            activeOpacity={0.85}
            onPress={handleSaveChanges}>
            <Image
              source={require('../assets/Mahasiswa/checkb.png')}
              style={styles.savePrimaryAsset}
              resizeMode="contain"
            />
            <Text style={styles.savePrimaryText}>Simpan Perubahan</Text>
          </TouchableOpacity>

          <View style={styles.bottomSecondaryRow}>
            <TouchableOpacity
              style={styles.cancelSecondaryBtn}
              activeOpacity={0.8}
              onPress={() => navigation?.goBack()}>
              <Text style={styles.cancelSecondaryText}>Batal</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteSecondaryBtn}
              activeOpacity={0.8}
              onPress={handleDeletePortfolio}>
              <Image
                source={require('../assets/Mahasiswa/trash.png')}
                style={styles.deleteSecondaryAsset}
                resizeMode="contain"
              />
              <Text style={styles.deleteSecondaryText}>Hapus Karya</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9FC',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 13,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 21,
    height: 21,
    tintColor: '#0F172A',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
    gap: 14,
  },

  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 16,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 17.5,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.15,
  },
  sectionSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },

  mediaHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 13,
  },
  mediaHeaderLeft: {
    flex: 1,
  },
  sortOrderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingTop: 3,
  },
  sortOrderIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#1D70B8',
  },
  sortOrderText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D70B8',
  },
  mediaCarousel: {
    gap: 11,
    paddingBottom: 12,
  },
  mediaSlideCard: {
    width: 194,
    height: 128,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    position: 'relative',
  },
  mediaSlideImg: {
    width: '100%',
    height: '100%',
  },
  mainCoverPill: {
    position: 'absolute',
    top: 9,
    left: 9,
    backgroundColor: 'rgba(6, 38, 61, 0.88)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 9,
  },
  mainCoverText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  removeMediaCircle: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeMediaX: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
  },
  mediaCaptionBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(15, 23, 42, 0.68)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
  },
  mediaFileName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
  },
  mediaFileSize: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#E2E8F0',
  },
  mediaBottomHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  mediaFormatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  mediaFormatAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  mediaFormatText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    flexShrink: 1,
  },
  changeCoverLink: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D70B8',
  },

  iconSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  iconSectionHeaderInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionLeadAsset: {
    width: 18,
    height: 18,
    tintColor: '#1D4E6E',
  },

  labelCounterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  fieldLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  fieldLabelCompact: {
    marginBottom: 7,
  },
  fieldLabelSpaced: {
    marginTop: 15,
    marginBottom: 8,
  },
  requiredStar: {
    color: '#DC2626',
  },
  counterText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#94A3B8',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    paddingHorizontal: 13,
    height: 48,
    gap: 9,
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
  codeBracketLead: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#64748B',
  },
  inputLeadAsset: {
    width: 16,
    height: 16,
    tintColor: '#334155',
  },

  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 9.5,
    gap: 7,
  },
  categoryChipActive: {
    backgroundColor: '#06263D',
  },
  categoryChipAsset: {
    width: 15,
    height: 15,
    tintColor: '#1D4E6E',
  },
  categoryChipAssetActive: {
    tintColor: '#FFFFFF',
  },
  categoryChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },

  textAreaBox: {
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    padding: 13,
    minHeight: 88,
  },
  textAreaInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#0F172A',
    lineHeight: 20,
    padding: 0,
  },

  stackHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  stackCountText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  stackChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  stackChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF2FA',
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  stackChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    fontWeight: '700',
    color: '#1D4E6E',
  },
  stackRemoveX: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#475569',
  },
  addStackBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  addStackText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },

  docFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    paddingHorizontal: 13,
    height: 48,
    gap: 9,
  },
  docFileAsset: {
    width: 17,
    height: 17,
    tintColor: '#1D70B8',
  },
  docFileName: {
    fontFamily: 'Inter-Medium',
    fontSize: 13,
    color: '#0F172A',
    flex: 1,
  },

  recruiterSwitchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  recruiterTextCol: {
    flex: 1,
  },
  recruiterTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  recruiterSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    lineHeight: 17.5,
    marginTop: 2,
  },

  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    padding: 12,
    gap: 11,
    marginBottom: 11,
  },
  memberAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInitials: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  memberInfoCol: {
    flex: 1,
  },
  memberName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  memberRole: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 1,
  },
  ownerBadge: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9,
  },
  ownerBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#475569',
  },

  inviteMemberBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    paddingVertical: 12.5,
    gap: 8,
  },
  inviteMemberAsset: {
    width: 16,
    height: 16,
    tintColor: '#06263D',
  },
  inviteMemberText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    fontWeight: '700',
    color: '#06263D',
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    gap: 10,
  },
  savePrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 13,
    height: 50,
    gap: 8,
  },
  savePrimaryAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  savePrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomSecondaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cancelSecondaryBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EBF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelSecondaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#475569',
  },
  deleteSecondaryBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  deleteSecondaryAsset: {
    width: 15,
    height: 15,
    tintColor: '#DC2626',
  },
  deleteSecondaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#DC2626',
  },
});