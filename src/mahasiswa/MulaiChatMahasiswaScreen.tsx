import React, { useEffect, useState } from 'react';
import {
  Alert,
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
  StatusBar,
  ImageSourcePropType,
} from 'react-native';
import { chatApi } from '../services/chat.api';
import { profileApi } from '../services/profile.api';

export const MULAI_CHAT_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  search: require('../assets/Mahasiswa/search.png'),
  support: require('../assets/Mahasiswa/support.png'),
  user: require('../assets/Mahasiswa/user.png'),
  briefcase: require('../assets/Mahasiswa/briefcase.png'),
  office: require('../assets/Mahasiswa/office.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  chevronRight: require('../assets/Mahasiswa/chevron-right.png'),
  chat: require('../assets/Mahasiswa/chat.png'),
  daffaAvatar: require('../assets/kandidat/dimasAryaSaputra.png'),
  fajarAvatar: require('../assets/kandidat/bagusPratama.png'),
  putriAvatar: require('../assets/kandidat/sitiRahmawati.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

type ContactItem = {
  id: string;
  name: string;
  subLine1: string;
  subLine2?: string;
  subLine2IsBlue?: boolean;
  isOnline?: boolean;
  verifiedType?: 'badge' | 'grad' | null;
  avatarImage?: ImageSourcePropType;
  avatarIcon?: ImageSourcePropType;
  avatarText?: string;
  avatarBg?: string;
  avatarTextColor?: string;
};

const FREQUENT_CONTACTS: ContactItem[] = [
  {
    id: 'f1',
    name: 'Daffa R.',
    subLine1: 'Gemastik',
    subLine2: 'Rekan Tim Gemastik Divisi UI/UX',
    avatarImage: MULAI_CHAT_ASSETS.daffaAvatar,
    isOnline: true,
  },
  {
    id: 'f2',
    name: 'Bpk. Fajar',
    subLine1: 'Koperasi Kopi',
    subLine2: 'Koperasi Kopi Tanggamus',
    avatarImage: MULAI_CHAT_ASSETS.fajarAvatar,
    verifiedType: 'badge',
    isOnline: true,
  },
  {
    id: 'f3',
    name: 'Putri Amanda',
    subLine1: "TRPL '22",
    subLine2: 'NIM 21753058 • D4 TRPL Polinela',
    avatarImage: MULAI_CHAT_ASSETS.putriAvatar,
  },
  {
    id: 'f4',
    name: 'Dr. Eko P.',
    subLine1: 'Pembimbing',
    subLine2: 'Dosen Pembimbing PKL & MBKM',
    avatarText: 'EP',
    avatarBg: '#06263D',
    avatarTextColor: '#FFFFFF',
    verifiedType: 'grad',
  },
];

const REKAN_MAHASISWA: ContactItem[] = [
  {
    id: 'm1',
    name: 'Daffa Ramadhan',
    subLine1: 'NIM 2215061042 • S1 Teknik Inform',
    subLine2: 'Rekan Tim Gemastik Divisi UI/UX',
    subLine2IsBlue: true,
    isOnline: true,
    avatarImage: MULAI_CHAT_ASSETS.daffaAvatar,
  },
  {
    id: 'm2',
    name: 'Putri Amanda',
    subLine1: 'NIM 21753058 • D4 TRPL Polinela •',
    subLine2: 'Aktif 15 menit lalu',
    avatarImage: MULAI_CHAT_ASSETS.putriAvatar,
  },
  {
    id: 'm3',
    name: 'Bagas Pratama',
    subLine1: 'NIM 2215061019 • Sistem Informasi',
    subLine2: 'UI/UX Designer Magang',
    avatarText: 'BP',
    avatarBg: '#60A5FA',
    avatarTextColor: '#06263D',
  },
  {
    id: 'm4',
    name: 'Nabila Syahrani',
    subLine1: 'NIM 21753040 • D4 TRPL Polinela',
    subLine2: 'Backend Developer • Proyek Capstone',
    avatarText: 'NS',
    avatarBg: '#E2EDF7',
    avatarTextColor: '#06263D',
  },
];

const MITRA_INDUSTRI: ContactItem[] = [
  {
    id: 'k1',
    name: 'Bpk. Fajar Setiawan',
    subLine1: 'Koperasi Kopi Tanggamus',
    subLine2: 'Mitra Klien UMKM • Proyek\nDigitalisasi',
    subLine2IsBlue: true,
    verifiedType: 'badge',
    isOnline: true,
    avatarImage: MULAI_CHAT_ASSETS.fajarAvatar,
  },
  {
    id: 'k2',
    name: 'HRD Telkom Witel Lampung',
    subLine1: 'Bpk. Dimas Ardiansyah',
    subLine2: 'Rekruter Industri Magang MBKM',
    verifiedType: 'badge',
    isOnline: true,
    avatarIcon: MULAI_CHAT_ASSETS.office,
    avatarBg: '#06263D',
    avatarTextColor: '#FFFFFF',
  },
  {
    id: 'k3',
    name: 'Ibu Rina Marlina',
    subLine1: 'PT Astra Graphia IT',
    subLine2: 'Talent Acquisition &\nCampus Partner',
    verifiedType: 'badge',
    avatarText: 'RM',
    avatarBg: '#E2EDF7',
    avatarTextColor: '#06263D',
  },
];

const DOSEN_PEMBIMBING: ContactItem[] = [
  {
    id: 'd1',
    name: 'Dr. Eko Prasetyo, M.Kom.',
    subLine1: 'NIP 198204122008121002',
    subLine2: 'Dosen Pembimbing PKL & MBKM',
    verifiedType: 'grad',
    avatarText: 'EP',
    avatarBg: '#06263D',
    avatarTextColor: '#FFFFFF',
  },
  {
    id: 'd2',
    name: 'Siti Rahmawati, S.T., M.T.',
    subLine1: 'NIP 198807192015042001',
    subLine2: 'Koordinator Magang & Kerjasama\nIndustri',
    verifiedType: 'grad',
    avatarText: 'SR',
    avatarBg: '#06263D',
    avatarTextColor: '#FFFFFF',
  },
];

export default function MulaiChatMahasiswaScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [contacts, setContacts] = useState<ContactItem[]>([]);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getStudentChatContacts(search)
      .then((res: any) => {
        if (!mounted) return;
        const rows = Array.isArray(res?.data) ? res.data : [];
        setContacts(
          rows.map((u: any): ContactItem => {
            const displayName =
              u.company_name || u.client_name || u.full_name || 'Pengguna POLAR';
            const role = String(u.role || '').toUpperCase();
            const initials =
              String(displayName)
                .split(/\s+/)
                .slice(0, 2)
                .map((w: string) => w[0] || '')
                .join('')
                .toUpperCase() || 'PL';
            return {
              id: String(u.id_user),
              name: displayName,
              subLine1:
                role === 'COMPANY'
                  ? 'Mitra Perusahaan POLAR'
                  : role === 'CLIENT'
                    ? 'Klien Proyek POLAR'
                    : 'Admin POLAR',
              subLine2: u.full_name || role,
              isOnline: true,
              verifiedType: role === 'COMPANY' ? 'badge' : null,
              avatarText: initials,
              avatarBg: role === 'COMPANY' ? '#06263D' : '#1E5B88',
              avatarTextColor: '#FFFFFF',
            };
          }),
        );
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [search]);

  const openChatWithContact = async (item: ContactItem) => {
    const uid = Number(item.id);
    if (!uid || isNaN(uid)) {
      navigation?.navigate('LiveChatHelpdeskMahasiswa');
      return;
    }
    try {
      const res: any = await chatApi.createConversation(uid);
      const convId = res?.data?.id_conversation || res?.data?.id;
      navigation?.navigate('DetailChatMahasiswa', {
        conversationId: convId,
        chatId: convId,
        title: item.name,
        subtitle: item.subLine2
          ? `${item.subLine1} • ${item.subLine2.replace('\n', ' ')}`
          : item.subLine1,
        avatarImage: item.avatarImage,
        avatarIcon: item.avatarIcon,
        avatarText: item.avatarText,
        avatarBg: item.avatarBg || '#06263D',
        avatarTextColor: item.avatarTextColor || '#FFFFFF',
        isOnline: item.isOnline ?? false,
        verifiedType: item.verifiedType ?? null,
      });
    } catch (err: any) {
      Alert.alert(
        'Gagal Memulai Chat',
        err?.message || 'Tidak dapat membuka percakapan dengan kontak ini.',
      );
    }
  };

  const filterList = (list: ContactItem[]) =>
    list.filter(
      item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.subLine1.toLowerCase().includes(search.toLowerCase()) ||
        (item.subLine2 &&
          item.subLine2.toLowerCase().includes(search.toLowerCase())),
    );

  const filteredRekan = filterList(
    contacts.filter(c => c.subLine1.includes('Admin') || c.subLine1.includes('Klien')),
  );
  const filteredMitra = filterList(
    contacts.filter(c => c.subLine1.includes('Perusahaan')),
  );
  const filteredDosen = filterList(
    contacts.filter(c => c.subLine1.includes('Admin')),
  );

  const renderContactRow = (item: ContactItem, isLast: boolean) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.contactRow,
        isLast && { borderBottomWidth: 0, paddingBottom: 4 },
      ]}
      activeOpacity={0.8}
      onPress={() => openChatWithContact(item)}>
      {/* Avatar */}
      <View style={styles.rowAvatarWrapper}>
        <View
          style={[
            styles.rowAvatarCircle,
            { backgroundColor: item.avatarBg || '#E2E8F0' },
          ]}>
          {item.avatarImage ? (
            <Image
              source={item.avatarImage}
              style={styles.rowAvatarImage}
              resizeMode="cover"
            />
          ) : item.avatarIcon ? (
            <Image
              source={item.avatarIcon}
              style={[
                styles.rowAvatarAssetIcon,
                { tintColor: item.avatarTextColor || '#FFFFFF' },
              ]}
              resizeMode="contain"
            />
          ) : (
            <Text
              style={[
                styles.rowAvatarInitials,
                { color: item.avatarTextColor || '#06263D' },
              ]}>
              {item.avatarText}
            </Text>
          )}
        </View>

        {item.verifiedType === 'grad' && (
          <View style={styles.gradMiniBadge}>
            <Image
              source={MULAI_CHAT_ASSETS.chevronRight}
              style={styles.gradMiniAssetIcon}
              resizeMode="contain"
            />
          </View>
        )}
      </View>

      {/* Info Kontak */}
      <View style={styles.rowMeta}>
        <View style={styles.rowNameLine}>
          <Text style={styles.rowName} numberOfLines={1}>
            {item.name}
          </Text>
          {item.isOnline && (
            <View style={styles.onlinePill}>
              <Text style={styles.onlinePillText}>Online</Text>
            </View>
          )}
          {item.verifiedType === 'badge' && (
            <View style={styles.blueVerifiedBadge}>
              <Image
                source={MULAI_CHAT_ASSETS.checkbox}
                style={styles.blueVerifiedAssetCheck}
                resizeMode="contain"
              />
            </View>
          )}
        </View>

        <Text style={styles.rowSubLine1} numberOfLines={1}>
          {item.subLine1}
        </Text>

        {item.subLine2 ? (
          <Text
            style={[
              styles.rowSubLine2,
              item.subLine2IsBlue && styles.rowSubLine2Blue,
            ]}>
            {item.subLine2}
          </Text>
        ) : null}
      </View>

      {/* Tombol Chat Kotak di Kanan */}
      <TouchableOpacity
        style={styles.chatSquareBtn}
        activeOpacity={0.8}
        onPress={() => openChatWithContact(item)}>
        <Image
          source={MULAI_CHAT_ASSETS.chat}
          style={styles.chatSquareAssetIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={MULAI_CHAT_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Mulai Chat Baru</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <Image
            source={MULAI_CHAT_ASSETS.search}
            style={styles.searchAssetIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari nama mahasiswa, NIM, mitra in"
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Card Layanan Resmi: POLAR Care */}
        <TouchableOpacity
          style={styles.polarCareCard}
          activeOpacity={0.85}
          onPress={() =>
            openChatWithContact({
              id: 'support-polar',
              name: 'POLAR Care',
              subLine1: 'Bantuan resmi Customer Service',
              verifiedType: 'badge',
              avatarIcon: MULAI_CHAT_ASSETS.support,
              avatarBg: '#DCEBF7',
              avatarTextColor: '#06263D',
            })
          }>
          <View style={styles.polarCareIconBox}>
            <Image
              source={MULAI_CHAT_ASSETS.support}
              style={styles.polarCareAssetIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.polarCareTitle}>POLAR Care</Text>
          <Text style={styles.polarCareSub}>
            Bantuan resmi{'\n'}Customer Service
          </Text>
        </TouchableOpacity>

        {/* ==================== SERING DIHUBUNGI ==================== */}
        <View style={styles.frequentHeaderRow}>
          <Text style={styles.capsSectionLabel}>SERING DIHUBUNGI</Text>
          <Text style={styles.quickHistoryLink}>Riwayat Cepat</Text>
        </View>

        <View style={styles.frequentRow}>
          {contacts.slice(0, 4).map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.frequentItem}
              activeOpacity={0.8}
              onPress={() => openChatWithContact(item)}>
              <View style={styles.frequentAvatarOuter}>
                <View
                  style={[
                    styles.frequentCircle,
                    { backgroundColor: item.avatarBg || '#CBD5E1' },
                  ]}>
                  {item.avatarImage ? (
                    <Image
                      source={item.avatarImage}
                      style={styles.frequentImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <Text
                      style={[
                        styles.frequentInitials,
                        { color: item.avatarTextColor || '#FFFFFF' },
                      ]}>
                      {item.avatarText}
                    </Text>
                  )}
                </View>

                {item.isOnline && <View style={styles.frequentOnlineDot} />}

                {item.verifiedType === 'badge' && (
                  <View style={styles.frequentBlueBadge}>
                    <Image
                      source={MULAI_CHAT_ASSETS.checkbox}
                      style={styles.frequentBlueCheckIcon}
                      resizeMode="contain"
                    />
                  </View>
                )}

                {item.verifiedType === 'grad' && (
                  <View style={styles.frequentGradBadge}>
                    <Image
                      source={MULAI_CHAT_ASSETS.chevronRight}
                      style={styles.frequentGradIcon}
                      resizeMode="contain"
                    />
                  </View>
                )}
              </View>

              <Text style={styles.frequentName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.frequentSub} numberOfLines={1}>
                {item.subLine1}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ==================== REKAN MAHASISWA & TIM ==================== */}
        <View style={styles.groupHeaderRow}>
          <View style={styles.groupTitleLeft}>
            <Image
              source={MULAI_CHAT_ASSETS.user}
              style={styles.groupAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.capsSectionLabel}>REKAN MAHASISWA & TIM</Text>
          </View>
          <Text style={styles.groupRightCount}>{filteredRekan.length} Kontak</Text>
        </View>

        <View style={styles.groupCard}>
          {filteredRekan.map((item, idx) =>
            renderContactRow(item, idx === filteredRekan.length - 1),
          )}
        </View>

        {/* ==================== MITRA INDUSTRI & KLIEN MBKM ==================== */}
        <View style={styles.groupHeaderRow}>
          <View style={styles.groupTitleLeft}>
            <Image
              source={MULAI_CHAT_ASSETS.briefcase}
              style={styles.groupAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.capsSectionLabel}>
              MITRA INDUSTRI & KLIEN MBKM
            </Text>
          </View>
          <View style={styles.verifiedTagPill}>
            <Text style={styles.verifiedTagText}>Terverifikasi</Text>
          </View>
        </View>

        <View style={styles.groupCard}>
          {filteredMitra.map((item, idx) =>
            renderContactRow(item, idx === filteredMitra.length - 1),
          )}
        </View>

        {/* ==================== DOSEN & PEMBIMBING KAMPUS ==================== */}
        <View style={styles.groupHeaderRow}>
          <View style={styles.groupTitleLeft}>
            <Image
              source={MULAI_CHAT_ASSETS.chevronRight}
              style={styles.groupAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.capsSectionLabel}>
              DOSEN & PEMBIMBING KAMPUS
            </Text>
          </View>
          <Text style={styles.groupRightCount}>2 Pembimbing</Text>
        </View>

        <View style={styles.groupCard}>
          {filteredDosen.map((item, idx) =>
            renderContactRow(item, idx === filteredDosen.length - 1),
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // TOP BAR
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 20,
    paddingBottom: 14,
    paddingHorizontal: 16,
    gap: 14,
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#0F172A',
  },
  topBarTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
  },

  // SEARCH BAR
  searchWrapper: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    height: 48,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  searchAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#64748B',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 14.5,
    color: '#0F172A',
    paddingVertical: 0,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 34,
  },

  // POLAR CARE CARD
  polarCareCard: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 22,
    minWidth: 158,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  polarCareIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  polarCareAssetIcon: {
    width: 21,
    height: 21,
    tintColor: '#06263D',
  },
  polarCareTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
    marginBottom: 4,
  },
  polarCareSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },

  // SERING DIHUBUNGI
  frequentHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  capsSectionLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#475569',
    letterSpacing: 0.5,
  },
  quickHistoryLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#286184',
  },
  frequentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 8,
  },
  frequentItem: {
    flex: 1,
    alignItems: 'center',
  },
  frequentAvatarOuter: {
    position: 'relative',
    marginBottom: 8,
  },
  frequentCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  frequentImage: {
    width: '100%',
    height: '100%',
  },
  frequentInitials: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
  },
  frequentOnlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#34D399',
    borderWidth: 2,
    borderColor: '#F8FAFC',
  },
  frequentBlueBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#F8FAFC',
  },
  frequentBlueCheckIcon: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  frequentGradBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#F8FAFC',
  },
  frequentGradIcon: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  frequentName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
    textAlign: 'center',
  },
  frequentSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 2,
  },

  // GROUP SECTION HEADERS
  groupHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },
  groupTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  groupAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#06263D',
  },
  groupRightCount: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#64748B',
  },
  verifiedTagPill: {
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 11,
  },
  verifiedTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#1D4E6E',
  },

  // GROUP CARD & CONTACT ROWS
  groupCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 22,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  rowAvatarWrapper: {
    position: 'relative',
  },
  rowAvatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  rowAvatarImage: {
    width: '100%',
    height: '100%',
  },
  rowAvatarAssetIcon: {
    width: 22,
    height: 22,
  },
  rowAvatarInitials: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
  },
  gradMiniBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  gradMiniAssetIcon: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  rowMeta: {
    flex: 1,
  },
  rowNameLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
  },
  rowName: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
    flexShrink: 1,
  },
  onlinePill: {
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 7,
  },
  onlinePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0F766E',
  },
  blueVerifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blueVerifiedAssetCheck: {
    width: 9,
    height: 9,
    tintColor: '#FFFFFF',
  },
  rowSubLine1: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
  },
  rowSubLine2: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 17.5,
  },
  rowSubLine2Blue: {
    fontFamily: 'Inter-SemiBold',
    color: '#286184',
  },
  chatSquareBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EDF5FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatSquareAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#06263D',
  },
});