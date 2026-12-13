import React, { useEffect, useState } from 'react';
import { gigsApi } from '../services/gigs.api';
import { profileApi } from '../services/profile.api';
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
  const gigId = route?.params?.gigId || route?.params?.id;
  const initialTitle =
    route?.params?.title || 'Sistem Monitoring Smart Farming Polinela';

  const [projectTitle, setProjectTitle] = useState(initialTitle);
  const [selectedCategory, setSelectedCategory] = useState('IoT & Web');
  const [roleTitle, setRoleTitle] = useState(
    'Fullstack IoT Developer & System Architect',
  );
  const [description, setDescription] = useState(
    'Platform telemetri hidroponik presisi berbasis IoT untuk greenhouse Kampus Polinela dengan pemantauan sensor realtime dan kontrol otomatis.',
  );
  const [isSaving, setIsSaving] = useState(false);
  const [studentName, setStudentName] = useState('Mahasiswa POLAR');

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (mounted && res?.data?.name) setStudentName(String(res.data.name));
      })
      .catch(() => null);
    if (!gigId) {
      return () => {
        mounted = false;
      };
    }
    gigsApi
      .detail(gigId)
      .then(res => {
        if (!mounted || !res?.data) return;
        const g: any = res.data;
        if (g.title) setProjectTitle(String(g.title));
        if (g.category) setSelectedCategory(String(g.category));
        if (g.description) setDescription(String(g.description));
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [gigId]);
  const [techStacks, setTechStacks] = useState<string[]>([
    'React.js',
    'Node.js',
    'ESP32 Arduino',
    'MQTT Protocol',
  ]);
  const [repoUrl, setRepoUrl] = useState(
    'https://github.com/polinela/smart-farming-iot',
  );
  const [liveDemoUrl, setLiveDemoUrl] = useState(
    'https://smartfarm.polinela.ac.id',
  );
  const [showToRecruiter, setShowToRecruiter] = useState(true);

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
    if (isSaving) return;
    if (!projectTitle.trim()) {
      Alert.alert('Validasi', 'Judul Proyek / Produk wajib diisi.');
      return;
    }
    if (gigId) {
      try {
        setIsSaving(true);
        await gigsApi.update(gigId, {
          title: projectTitle.trim(),
          description: description.trim() || projectTitle.trim(),
          category: selectedCategory,
        });
      } catch (err: any) {
        Alert.alert('Gagal Menyimpan', err?.message || 'Tidak dapat memperbarui portofolio.');
        setIsSaving(false);
        return;
      } finally {
        setIsSaving(false);
      }
    }
    navigation?.navigate('StatusPengajuanPortofolioMahasiswa', {
      mode: 'edit',
      gigId,
      title: projectTitle,
      role: roleTitle,
      category: selectedCategory.toUpperCase(),
      charCount: Math.max(238, description.length),
    });
  };

  const handleDeletePortfolio = () => {
    navigation?.navigate('HapusPortofolioMahasiswa', {
      gigId,
      title: projectTitle,
      category: selectedCategory,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Edit Portofolio</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.sectionBlock}>
          <View style={styles.mediaHeaderRow}>
            <View style={{ flex: 1 }}>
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

        <View style={styles.divider} />

        <View style={styles.sectionBlock}>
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

          <Text style={[styles.fieldLabel, { marginTop: 14, marginBottom: 8 }]}>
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
                      isSelected && { tintColor: '#FFFFFF' },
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

          <Text style={[styles.fieldLabel, { marginTop: 14, marginBottom: 6 }]}>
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

          <View style={[styles.labelCounterRow, { marginTop: 14 }]}>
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

        <View style={styles.divider} />

        <View style={styles.sectionBlock}>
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

        <View style={styles.divider} />

        <View style={styles.sectionBlock}>
          <View style={styles.iconSectionHeader}>
            <Image
              source={require('../assets/Mahasiswa/link.png')}
              style={styles.sectionLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.sectionTitle}>Tautan & Berkas Riset</Text>
          </View>

          <Text style={[styles.fieldLabel, { marginBottom: 6 }]}>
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

          <Text style={[styles.fieldLabel, { marginTop: 14, marginBottom: 6 }]}>
            Live Demo / Dashboard URL
          </Text>
          <View style={styles.inputBox}>
            <Image
              source={require('../assets/Mahasiswa/external-link.png')}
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

          <Text style={[styles.fieldLabel, { marginTop: 14, marginBottom: 6 }]}>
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

        <View style={styles.divider} />

        <View style={styles.sectionBlock}>
          <View style={styles.iconSectionHeader}>
            <Image
              source={require('../assets/Mahasiswa/share.png')}
              style={styles.sectionLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.sectionTitle}>Visibilitas & Kolaborasi</Text>
          </View>

          <View style={styles.recruiterSwitchRow}>
            <View style={{ flex: 1 }}>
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
              trackColor={{ false: '#CBD5E1', true: '#0A2942' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 14, marginBottom: 8 }]}>
            Rekan Tim & Kontributor Kampus
          </Text>

          <View style={styles.memberCard}>
            <View style={styles.memberAvatar}>
              <Text style={styles.memberInitials}>RP</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.memberName}>{studentName}</Text>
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
      </ScrollView>

      <View style={styles.bottomFooter}>
        <TouchableOpacity
          style={styles.savePrimaryBtn}
          activeOpacity={0.85}
          onPress={handleSaveChanges}>
          <Image
            source={require('../assets/Mahasiswa/shield-check.png')}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 14,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },

  sectionBlock: {
    marginBottom: 2,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  sectionSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 18,
  },

  mediaHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  sortOrderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: 2,
  },
  sortOrderIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#286184',
  },
  sortOrderText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#286184',
  },
  mediaCarousel: {
    gap: 10,
    paddingBottom: 10,
  },
  mediaSlideCard: {
    width: 174,
    height: 114,
    borderRadius: 14,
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
    top: 8,
    left: 8,
    backgroundColor: 'rgba(10, 41, 66, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  mainCoverText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#FFFFFF',
  },
  removeMediaCircle: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeMediaX: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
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
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    paddingHorizontal: 8,
    paddingVertical: 5,
    gap: 6,
  },
  mediaFileName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#FFFFFF',
    flex: 1,
  },
  mediaFileSize: {
    fontFamily: 'Inter-Regular',
    fontSize: 9,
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
    gap: 5,
    flex: 1,
  },
  mediaFormatAsset: {
    width: 12,
    height: 12,
    tintColor: '#64748B',
  },
  mediaFormatText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    flexShrink: 1,
  },
  changeCoverLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#286184',
  },

  iconSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },
  iconSectionHeaderInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionLeadAsset: {
    width: 15,
    height: 15,
    tintColor: '#286184',
  },

  labelCounterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  fieldLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0F172A',
  },
  requiredStar: {
    color: '#DC2626',
  },
  counterText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#94A3B8',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#0F172A',
    paddingVertical: 0,
  },
  codeBracketLead: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#64748B',
  },
  inputLeadAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },

  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  categoryChipActive: {
    backgroundColor: '#0A2942',
    borderColor: '#0A2942',
  },
  categoryChipAsset: {
    width: 13,
    height: 13,
    tintColor: '#286184',
  },
  categoryChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#1E293B',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },

  textAreaBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    minHeight: 78,
  },
  textAreaInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#0F172A',
    lineHeight: 17.5,
    padding: 0,
  },

  stackHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  stackCountText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  stackChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  stackChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FA',
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 6.5,
    gap: 7,
  },
  stackChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#1D4E6E',
  },
  stackRemoveX: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#475569',
  },
  addStackBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    paddingHorizontal: 11,
    paddingVertical: 6.5,
  },
  addStackText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#475569',
  },

  docFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  docFileAsset: {
    width: 15,
    height: 15,
    tintColor: '#286184',
  },
  docFileName: {
    fontFamily: 'Inter-Medium',
    fontSize: 11.5,
    color: '#0F172A',
    flex: 1,
  },

  recruiterSwitchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  recruiterTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  recruiterSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    lineHeight: 15.5,
    marginTop: 2,
  },

  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    padding: 11,
    gap: 10,
    marginBottom: 10,
  },
  memberAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberInitials: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#FFFFFF',
  },
  memberName: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  memberRole: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 1,
  },
  ownerBadge: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 8,
  },
  ownerBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#475569',
  },

  inviteMemberBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    paddingVertical: 11,
    gap: 7,
  },
  inviteMemberAsset: {
    width: 14,
    height: 14,
    tintColor: '#0A2942',
  },
  inviteMemberText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0A2942',
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 8,
  },
  savePrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 12,
    height: 46,
    gap: 7,
  },
  savePrimaryAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  savePrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },
  bottomSecondaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cancelSecondaryBtn: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelSecondaryText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#475569',
  },
  deleteSecondaryBtn: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#FEF2F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  deleteSecondaryAsset: {
    width: 14,
    height: 14,
    tintColor: '#DC2626',
  },
  deleteSecondaryText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#DC2626',
  },
});