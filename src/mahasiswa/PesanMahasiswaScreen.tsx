import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { chatApi, Conversation } from '../services/chat.api';
import NavbarMahasiswa, { NavTabKey } from './NavbarMahasiswa';

type Props = {
  navigation?: any;
};

type ChatItem = {
  id: string;
  name: string;
  verifiedType?: 'badge' | 'grad' | null;
  roleLabel: string;
  message: string;
  time: string;
  timeHighlight?: boolean;
  unread?: boolean;
  isOnline?: boolean;
  checkStatus?: 'single' | 'double' | null;
  avatarImage?: ImageSourcePropType;
  avatarText?: string;
  avatarBg?: string;
  avatarTextColor?: string;
  isSupportIcon?: boolean;
};

export default function PesanMahasiswaScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<NavTabKey>('Pesan');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [chatLoading, setChatLoading] = useState(true);

  const handleTabChange = (tab: NavTabKey) => {
    setActiveTab(tab);
    if (tab === 'Beranda') {
      navigation?.navigate('BerandaMahasiswa');
    } else if (tab === 'Lowongan') {
      navigation?.navigate('LowonganMahasiswa');
    } else if (tab === 'Proyek') {
      navigation?.navigate('ProyekMahasiswa');
    } else if (tab === 'Pesan') {
      navigation?.navigate('PesanMahasiswa');
    } else if (tab === 'Menu/Akun') {
      navigation?.navigate('MenuAkunMahasiswa');
    }
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const result = await chatApi.conversations();
        if (active) setConversations(result.data);
      } catch (error) {
        if (active) setConversations([]);
      } finally {
        if (active) setChatLoading(false);
      }
    };
    load();
    const interval = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const filteredChats = conversations
    .map((conversation: any): ChatItem => {
      const participant = conversation.other_participant || {};
      return {
        id: String(conversation.conversation_id),
        name: String(participant.name || participant.email || 'Pengguna'),
        roleLabel: String(participant.role || 'Pengguna POLAR'),
        message: String(
          conversation.last_message?.text ||
          (conversation.last_message?.attachment_url
            ? 'Mengirim lampiran'
            : 'Belum ada pesan'),
        ),
        time: conversation.last_message?.sent_at
          ? new Date(String(conversation.last_message.sent_at)).toLocaleTimeString(
            'id-ID',
            { hour: '2-digit', minute: '2-digit' },
          )
          : '',
        unread: Number(conversation.unread_count || 0) > 0,
        isOnline: false,
        checkStatus: null,
        avatarText: String(participant.name || participant.email || 'P')
          .slice(0, 2)
          .toUpperCase(),
        avatarBg: '#15344E',
        avatarTextColor: '#FFFFFF',
      };
    })
    .filter(item =>
      `${item.name} ${item.roleLabel} ${item.message}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header Judul Pesan & Search */}
      <View style={styles.topSection}>
        <Text style={styles.pageTitle}>Pesan</Text>

        <View style={styles.searchBox}>
          <Image
            source={require('../assets/Mahasiswa/search.png')}
            style={styles.searchAssetIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari pesan, mitra, mahasiswa, atau doser"
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filterRow}>
          <TouchableOpacity style={styles.chipActive} activeOpacity={0.85}>
            <Text style={styles.chipActiveText}>Semua</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Daftar Pesan */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {filteredChats.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.chatCard}
            activeOpacity={0.8}
            onPress={() =>
              navigation?.navigate('DetailChatMahasiswa', {
                chatId: item.id,
                conversationId: item.id,
                title: item.name,
                subtitle: item.roleLabel,
                avatarImage: item.avatarImage,
                avatarText: item.avatarText,
                avatarBg: item.avatarBg,
                avatarTextColor: item.avatarTextColor,
                isOnline: item.isOnline,
                verifiedType: item.verifiedType,
              })
            }>
            {/* Avatar dari Asset / Inisial + Indikator Online */}
            <View style={styles.avatarContainer}>
              <View
                style={[
                  styles.avatarBox,
                  { backgroundColor: item.avatarBg || '#15344E' },
                ]}>
                {item.avatarImage ? (
                  <Image
                    source={item.avatarImage}
                    style={
                      item.isSupportIcon
                        ? styles.supportAssetIcon
                        : styles.avatarImage
                    }
                    resizeMode={item.isSupportIcon ? 'contain' : 'cover'}
                  />
                ) : (
                  <Text
                    style={[
                      styles.avatarInitials,
                      { color: item.avatarTextColor || '#FFFFFF' },
                    ]}>
                    {item.avatarText}
                  </Text>
                )}
              </View>
              {item.isOnline && <View style={styles.onlineDot} />}
            </View>

            {/* Konten Pesan */}
            <View style={styles.chatBody}>
              {/* Baris Nama + Verified + Waktu */}
              <View style={styles.nameRow}>
                <View style={styles.nameLeft}>
                  <Text style={styles.senderName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  {item.verifiedType === 'badge' && (
                    <View style={styles.verifiedBadge}>
                      <Image
                        source={require('../assets/Mahasiswa/checkbox.png')}
                        style={styles.verifiedAssetIcon}
                        resizeMode="contain"
                      />
                    </View>
                  )}
                  {item.verifiedType === 'grad' && (
                    <Image
                      source={require('../assets/Mahasiswa/grad-cap.png')}
                      style={styles.gradAssetIcon}
                      resizeMode="contain"
                    />
                  )}
                </View>

                {item.time ? (
                  <Text
                    style={[
                      styles.timeText,
                      item.timeHighlight && styles.timeTextHighlight,
                    ]}>
                    {item.time}
                  </Text>
                ) : null}
              </View>

              {/* Pill Jabatan / Peran */}
              <View style={styles.rolePill}>
                <Text style={styles.rolePillText}>{item.roleLabel}</Text>
              </View>

              {/* Cuplikan Pesan + Centang dari Asset */}
              <View style={styles.messageRow}>
                <Text
                  style={[
                    styles.messageText,
                    item.unread && styles.messageTextUnread,
                  ]}
                  numberOfLines={item.unread ? 3 : 1}>
                  {item.message}
                </Text>

                {item.checkStatus === 'double' && (
                  <Image
                    source={require('../assets/Mahasiswa/double-check.png')}
                    style={styles.doubleCheckAsset}
                    resizeMode="contain"
                  />
                )}
                {item.checkStatus === 'single' && (
                  <Image
                    source={require('../assets/Mahasiswa/ceklis1.png')}
                    style={styles.singleCheckAsset}
                    resizeMode="contain"
                  />
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Tombol Melayang Mulai Chat */}
      <TouchableOpacity
        style={styles.fabButton}
        activeOpacity={0.85}
        onPress={() => navigation?.navigate('MulaiChatMahasiswa')}>
        <Image
          source={require('../assets/Mahasiswa/edit-chat.png')}
          style={styles.fabAssetIcon}
          resizeMode="contain"
        />
        <Text style={styles.fabText}>Mulai Chat</Text>
      </TouchableOpacity>

      {/* Navbar Bawah */}
      <NavbarMahasiswa activeTab={activeTab} onSelectTab={handleTabChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  topSection: {
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 16,
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  pageTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    color: '#0F172A',
    marginBottom: 14,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    marginBottom: 12,
    height: 44,
  },
  searchAssetIcon: {
    width: 16,
    height: 16,
    tintColor: '#64748B',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#0F172A',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: '#15344E',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
  },
  chipActiveText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#FFFFFF',
  },

  // LIST CHAT
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 88,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatarBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  supportAssetIcon: {
    width: 22,
    height: 22,
    tintColor: '#0284C7',
  },
  avatarInitials: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
  },
  onlineDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#0D9488',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  chatBody: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  nameLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 6,
    gap: 5,
  },
  senderName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
    flexShrink: 1,
  },
  verifiedBadge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedAssetIcon: {
    width: 9,
    height: 9,
    tintColor: '#FFFFFF',
  },
  gradAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#15344E',
  },
  timeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  timeTextHighlight: {
    fontFamily: 'Inter-SemiBold',
    color: '#0284C7',
  },
  rolePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 5,
  },
  rolePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#286184',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  messageText: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
  },
  messageTextUnread: {
    fontFamily: 'Inter-Medium',
    color: '#0F172A',
  },
  doubleCheckAsset: {
    width: 14,
    height: 14,
    tintColor: '#3B6E94',
  },
  singleCheckAsset: {
    width: 12,
    height: 12,
    tintColor: '#94A3B8',
  },

  // FLOATING ACTION BUTTON
  fabButton: {
    position: 'absolute',
    right: 16,
    bottom: 76,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#15344E',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    gap: 8,
    elevation: 6,
    shadowColor: '#0F2942',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  fabAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  fabText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: '#FFFFFF',
  },
});