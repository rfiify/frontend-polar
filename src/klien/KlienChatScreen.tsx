import { pick, types } from '@react-native-documents/picker';
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { chatApi } from '../services/chat.api';
import { profileApi } from '../services/profile.api';
import { formatTimeWib } from '../utils/time';
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';

const ASSETS: Record<string, ImageSourcePropType> = {
  back: require('../assets/klien/negosiasi/iconBack.png'),
  moreVertical: require('../assets/klien/chat/iconMoreVertical.png'),
  avatarBagus: require('../assets/kandidat/bagusPratama.png'),
  avatarSiti: require('../assets/kandidat/sitiRahmawati.png'),
  milestoneCheck: require('../assets/klien/chat/iconMilestoneCheck.png'),
  fileDesign: require('../assets/klien/chat/iconDesignTool.png'),
  externalLink: require('../assets/klien/chat/iconExternalLink.png'),
  download: require('../assets/klien/pembayaran/iconDownload.png'),
  doubleCheck: require('../assets/klien/chat/iconDoubleCheck.png'),
  checkSingle: require('../assets/klien/chat/iconCheckSingle.png'),
  escrowGavel: require('../assets/klien/chat/iconEscrowGavel.png'),
  quickReview: require('../assets/klien/chat/iconReviewMilestone.png'),
  quickRevision: require('../assets/klien/chat/iconRevision.png'),
  quickApprove: require('../assets/klien/chat/iconApproveCheck.png'),
  attach: require('../assets/klien/chat/iconAttach.png'),
  send: require('../assets/klien/chat/iconSend.png'),
  lock: require('../assets/klien/pembayaran/iconLock.png'),
  search: require('../assets/klien/chat/iconSearch.png'),
  filterSliders: require('../assets/klien/chat/iconFilter.png'),
  newChat: require('../assets/klien/chat/iconNewChat.png'),
};

const COLORS = {
  navy: '#0C2C40',
  navyDeep: '#0B283E',
  navyBubble: '#092438',
  blue: '#1E6E9E',
  blueAccent: '#1E6495',
  blueBadgeBg: '#D4ECFA',
  blueBadgeText: '#1A628D',
  softBlueBg: '#EEF6FC',
  projectBannerBg: '#EBF3FB',
  projectBannerBorder: '#DCE8F5',
  progressActive: '#72C2FF',
  progressTrack: '#DCE8F5',
  dateChipBg: '#DCEBFA',
  dateChipText: '#2A5B84',
  quickChipBg: '#E7F0F9',
  quickChipText: '#1E3A52',
  attachBtnBg: '#E7F0F9',
  inputPillBg: '#F1F5F9',
  bgPage: '#FFFFFF',
  background: '#F7FAFC',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  textMuted: '#8696A2',
  border: '#E7EEF3',
  bubbleBorder: '#EBF0F5',
  onlineGreen: '#22A06B',
};

type ChatMessageItem =
  | {
    id: string;
    type: 'incoming_text';
    senderName: string;
    senderRole: string;
    text: string;
    time: string;
  }
  | {
    id: string;
    type: 'incoming_file';
    fileName: string;
    fileExt: string;
    fileMeta: string;
  }
  | {
    id: string;
    type: 'outgoing_text';
    text: string;
    time: string;
    read?: boolean;
  };

export default function KlienChatScreen({ navigation, route }: any) {
  const [filter, setFilter] = useState<'Semua' | 'Belum Dibaca'>('Semua');
  const [query, setQuery] = useState('');
  const [roomId, setRoomId] = useState<string | null>(() =>
    route?.params?.conversationId ? String(route.params.conversationId) : null,
  );
  const [chats, setChats] = useState<any[]>([]);
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [draft, setDraft] = useState('');
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [activePartner, setActivePartner] = useState<{ name: string; role: string }>({
    name: route?.params?.freelancerName || route?.params?.contactName || 'Mahasiswa POLAR',
    role: route?.params?.freelancerRole || route?.params?.roleTitle || 'Talenta POLAR',
  });
  const listRef = useRef<FlatList<ChatMessageItem>>(null);

  useEffect(() => {
    profileApi.getAccount().then((res: any) => {
      const uid = res?.data?.id_user ?? res?.data?.id;
      if (uid) setCurrentUserId(Number(uid));
    }).catch(() => null);
  }, []);

  useEffect(() => {
    let active = true;
    const loadConversations = () => {
      chatApi.conversations().then(res => {
        if (!active || !Array.isArray(res?.data)) return;
        setChats(res.data.map((chat: any) => {
          const p = chat.other_participant || {};
          const convId = String(chat.conversation_id ?? chat.id_conversation ?? chat.id);
          return {
            id: convId,
            conversationId: convId,
            name: String(p.full_name || p.name || chat.other_name || p.email || 'Pengguna POLAR'),
            role: String(p.role || 'Mahasiswa POLAR'),
            message: String(chat.last_message?.message_text || chat.last_message?.text || (chat.last_message?.attachment_url ? 'Mengirim lampiran' : 'Belum ada pesan')),
            time: chat.last_message?.sent_at ? formatTimeWib(chat.last_message.sent_at) : '',
            unread: Number(chat.unread_count || 0),
            avatar: ASSETS.avatarBagus,
          };
        }));
      }).catch(() => {
        if (active) setChats([]);
      });
    };
    loadConversations();
    const interval = setInterval(loadConversations, 5000);
    return () => { active = false; clearInterval(interval); };
  }, []);

  useEffect(() => {
    if (!roomId) return;
    let active = true;
    const loadMessages = () => {
      chatApi.messages(roomId).then(res => {
        if (!active || !Array.isArray(res?.data)) return;
        setMessages(res.data.map((m: any) => {
          const senderId = m.sender_user_id ?? m.sender_id;
          const isMine = currentUserId !== null && senderId !== undefined ? Number(senderId) === currentUserId : Boolean(m.is_mine);
          return {
            id: String(m.id_message ?? m.id),
            type: isMine ? 'outgoing_text' : 'incoming_text',
            senderName: activePartner.name,
            senderRole: activePartner.role,
            text: String(m.message_text || m.message || m.content || ''),
            time: (m.sent_at || m.created_at) ? formatTimeWib(m.sent_at || m.created_at) : '',
            read: Boolean(m.is_read),
          };
        }));
        chatApi.markRead(roomId).catch(() => null);
      }).catch(() => null);
    };
    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    return () => { active = false; clearInterval(interval); };
  }, [roomId, currentUserId, activePartner]);

  const partnerName = activePartner.name;
  const partnerRole = activePartner.role;
  const projectTitle = route?.params?.projectTitle || 'Percakapan Proyek';
  const orderId = route?.params?.orderId || '';

  const visibleChats = chats.filter((chat: any) => {
    const matchesQuery = `${chat.name || ''} ${chat.message || ''}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesFilter = filter === 'Semua' || chat.unread > 0;
    return matchesQuery && matchesFilter;
  });

  const sendMessage = async () => {
    const trimmed = draft.trim();
    if (!trimmed) return;

    let activeConvId = roomId;
    try {
      if (!activeConvId && route?.params?.recipientId) {
        const conversation = await chatApi.createConversation(route.params.recipientId);
        activeConvId = String(conversation.conversation_id);
        setRoomId(activeConvId);
      }
      if (!activeConvId) {
        Alert.alert('Percakapan Belum Terhubung', 'Pilih percakapan dari daftar chat terlebih dahulu.');
        return;
      }
      await chatApi.send(activeConvId, { message: trimmed });
      setMessages(prev => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          type: 'outgoing_text',
          text: trimmed,
          time: formatTimeWib(),
          read: true,
        },
      ]);
      setDraft('');
    } catch (error: any) {
      Alert.alert('Pesan belum terkirim', error?.message || 'Tidak dapat terhubung ke backend.');
    }

    setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 50);
  };

  const handleReviewMilestone = () => {
    navigation.navigate('KlienReviewMilestone', {
      orderId,
      projectTitle,
      freelancerName: partnerName,
    });
  };

  const handleOpenFile = (fileName: string, ext: string) => {
    Alert.alert('Buka File', `Membuka ${fileName}${ext}...`);
  };

  const handleDownloadAsset = (fileName: string, ext: string) => {
    Alert.alert('Unduh Aset', `Mengunduh aset dari ${fileName}${ext}...`);
  };

  const handleEscrowGuide = () => {
    Alert.alert(
      'Panduan Escrow POLAR Polinela',
      'Dana escrow Anda aman di rekening penampung resmi Politeknik Negeri Lampung dan hanya diteruskan setelah deliverable diverifikasi.',
    );
  };

  const handleAttach = async () => {
    if (!roomId) {
      Alert.alert('Percakapan Belum Terhubung', 'Pilih percakapan terlebih dahulu untuk mengirim lampiran.');
      return;
    }
    try {
      const results = await pick({
        type: [types.pdf, types.images, types.zip],
        allowMultiSelection: false,
        mode: 'import',
      });
      const file = Array.isArray(results) ? results[0] : results;
      if (!file?.uri) return;
      const form = new FormData();
      form.append('attachment', {
        uri: file.uri,
        type: file.type || 'application/octet-stream',
        name: file.name || 'lampiran',
      } as any);
      if (draft.trim()) {
        form.append('message', draft.trim());
      }
      await chatApi.send(roomId, form);
      setMessages(prev => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          type: 'outgoing_text',
          text: draft.trim() ? `${draft.trim()} (${file.name || 'lampiran'})` : `Lampiran: ${file.name || 'berkas'}`,
          time: formatTimeWib(),
          read: true,
        },
      ]);
      setDraft('');
    } catch (error: any) {
      if (!String(error?.message || '').toLowerCase().includes('cancel')) {
        Alert.alert('Gagal Mengirim Lampiran', error?.message || 'Tidak dapat mengunggah lampiran.');
      }
    }
  };

  const handleMore = () => {
    Alert.alert('Opsi Percakapan', `${projectTitle} (${orderId})`);
  };

  if (roomId) {
    const renderHeaderComponent = () => (
      <View>
        <View style={r.projectBanner}>
          <View style={r.projectBannerTop}>
            <View style={r.projectLeft}>
              <View style={r.activeTagRow}>
                <View style={r.activeDot} />
                <Text style={r.activeTagText}>PROYEK AKTIF</Text>
              </View>
              <Text style={r.projectTitle}>{projectTitle}</Text>
            </View>

            <TouchableOpacity
              style={r.reviewBtn}
              activeOpacity={0.85}
              onPress={handleReviewMilestone}>
              <Text style={r.reviewBtnText}>{'Review >'}</Text>
            </TouchableOpacity>
          </View>

          <View style={r.milestoneRow}>
            <Image
              source={ASSETS.milestoneCheck}
              style={r.milestoneCheckIcon}
              resizeMode="contain"
            />
            <Text style={r.milestoneText}>
              {orderId ? `Order #${orderId}` : 'Percakapan Langsung'}
            </Text>
          </View>

          <View style={r.progressTrack}>
            <View style={r.progressFill} />
          </View>
        </View>

        <View style={r.dateChip}>
          <Text style={r.dateChipText}>Hari Ini</Text>
        </View>
      </View>
    );

    const renderFooterComponent = () => {
      if (!orderId) return null;
      return (
      <View style={r.escrowCard}>
        <View style={r.escrowTopRow}>
          <View style={r.escrowBadgeCircle}>
            <Image
              source={ASSETS.escrowGavel}
              style={r.escrowBadgeIcon}
              resizeMode="contain"
            />
          </View>
          <View style={r.escrowTitleGroup}>
            <Text style={r.escrowTitle}>Sistem POLAR Escrow</Text>
            <View style={r.autoPill}>
              <Text style={r.autoPillText}>Otomatis</Text>
            </View>
          </View>
        </View>

        <Text style={r.escrowDesc}>
          Tahapan Milestone 2 menanti persetujuan klien. Dana escrow Anda aman
          di rekening penampung resmi Politeknik Negeri Lampung.
        </Text>

        <View style={r.escrowBtnRow}>
          <TouchableOpacity
            style={r.verifyEscrowBtn}
            activeOpacity={0.85}
            onPress={handleReviewMilestone}>
            <Text style={r.verifyEscrowText}>Verifikasi Deliverable</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={r.guideEscrowBtn}
            activeOpacity={0.85}
            onPress={handleEscrowGuide}>
            <Text style={r.guideEscrowText}>Panduan Escrow</Text>
          </TouchableOpacity>
        </View>
      </View>
      );
    };

    const renderMessage = ({ item }: { item: ChatMessageItem }) => {
      if (item.type === 'incoming_text') {
        return (
          <View style={r.incomingGroup}>
            <Text style={r.senderCaption}>
              <Text style={r.senderNameBold}>
                {item.senderName || partnerName}
              </Text>
              {' • ' + (item.senderRole || partnerRole)}
            </Text>
            <View style={r.incomingBubble}>
              <Text style={r.incomingBody}>{item.text}</Text>
              <Text style={r.incomingTime}>{item.time}</Text>
            </View>
          </View>
        );
      }

      if (item.type === 'incoming_file') {
        return (
          <View style={r.fileCard}>
            <View style={r.fileTopRow}>
              <View style={r.fileIconBox}>
                <Image
                  source={ASSETS.fileDesign}
                  style={r.fileIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={r.fileTextCol}>
                <Text style={r.fileName}>{item.fileName}</Text>
                <Text style={r.fileExt}>{item.fileExt}</Text>
                <Text style={r.fileMeta}>{item.fileMeta}</Text>
              </View>
            </View>

            <View style={r.fileBtnRow}>
              <TouchableOpacity
                style={r.fileBtn}
                activeOpacity={0.85}
                onPress={() => handleOpenFile(item.fileName, item.fileExt)}>
                <Image
                  source={ASSETS.externalLink}
                  style={r.btnIcon}
                  resizeMode="contain"
                />
                <Text style={r.fileBtnText}>Buka</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={r.fileBtn}
                activeOpacity={0.85}
                onPress={() => handleDownloadAsset(item.fileName, item.fileExt)}>
                <Image
                  source={ASSETS.download}
                  style={r.btnIcon}
                  resizeMode="contain"
                />
                <Text style={r.fileBtnText}>Unduh Aset</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      }

      return (
        <View style={r.outgoingBubble}>
          <Text style={r.outgoingBody}>{item.text}</Text>
          <View style={r.outgoingMeta}>
            <Text style={r.outgoingTime}>{item.time}</Text>
            {item.read && (
              <Image
                source={ASSETS.doubleCheck}
                style={r.checkIcon}
                resizeMode="contain"
              />
            )}
          </View>
        </View>
      );
    };

    return (
      <SafeAreaView style={r.safeArea}>
        <StatusBar barStyle="dark-content" />

        {/* Ruang Chat Header */}
        <View style={r.header}>
          <TouchableOpacity
            style={r.backButton}
            activeOpacity={0.8}
            onPress={() => setRoomId(null)}>
            <Image
              source={ASSETS.back}
              style={r.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <View style={r.avatarWrap}>
            <Image
              source={ASSETS.avatarBagus}
              style={r.avatar}
              resizeMode="cover"
            />
            <View style={r.onlineBadge} />
          </View>

          <View style={r.identity}>
            <Text style={r.name}>{partnerName}</Text>
            <View style={r.statusRow}>
              <View style={r.statusDot} />
              <Text style={r.statusText}>Online</Text>
            </View>
          </View>

          <TouchableOpacity
            style={r.menuButton}
            activeOpacity={0.8}
            onPress={handleMore}>
            <Image
              source={ASSETS.moreVertical}
              style={r.moreIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          style={r.body}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={item => item.id}
            renderItem={renderMessage}
            ListHeaderComponent={renderHeaderComponent}
            ListFooterComponent={renderFooterComponent}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={r.scrollContent}
          />

          {/* Quick Action Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={r.quickActionsBar}
            contentContainerStyle={r.quickActionsContent}>
            <TouchableOpacity
              style={r.quickChip}
              activeOpacity={0.85}
              onPress={handleReviewMilestone}>
              <Image
                source={ASSETS.quickReview}
                style={r.quickChipIcon}
                resizeMode="contain"
              />
              <Text style={r.quickChipText}>Review Milestone</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={r.quickChip}
              activeOpacity={0.85}
              onPress={() =>
                setDraft('Halo Bagus, ada catatan revisi pada bagian ')
              }>
              <Image
                source={ASSETS.quickRevision}
                style={r.quickChipIcon}
                resizeMode="contain"
              />
              <Text style={r.quickChipText}>Ajukan Revisi</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={r.quickChip}
              activeOpacity={0.85}
              onPress={handleReviewMilestone}>
              <Image
                source={ASSETS.quickApprove}
                style={r.quickChipIcon}
                resizeMode="contain"
              />
              <Text style={r.quickChipText}>Setujui Deliv</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Composer Input */}
          <View style={r.composerContainer}>
            <TouchableOpacity
              style={r.clipBtn}
              activeOpacity={0.8}
              onPress={handleAttach}>
              <Image
                source={ASSETS.attach}
                style={r.attachIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={`Tulis pesan ke ${partnerName}`}
              placeholderTextColor={COLORS.textMuted}
              style={r.input}
              onSubmitEditing={sendMessage}
            />

            <TouchableOpacity
              style={r.sendBtn}
              activeOpacity={0.85}
              onPress={sendMessage}>
              <Image
                source={ASSETS.send}
                style={r.sendIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* Ethics Footer */}
          <View style={r.ethicsFooter}>
            <Image
              source={ASSETS.lock}
              style={r.ethicsIcon}
              resizeMode="contain"
            />
            <Text style={r.ethicsText}>
              Dilindungi standar etika komunikasi POLAR Polinela
            </Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={c.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={c.headerWrapper}>
        <KlienHeader title="Chat" navigation={navigation} />
      </View>

      {/* Search Bar */}
      <View style={c.searchRow}>
        <View style={c.searchInputWrap}>
          <Image
            source={ASSETS.search}
            style={c.searchIcon}
            resizeMode="contain"
          />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Cari percakapan, freelancer, atau topik"
            placeholderTextColor={COLORS.textMuted}
            style={c.searchInput}
          />
        </View>

        <TouchableOpacity style={c.filterSquareBtn} activeOpacity={0.8}>
          <Image
            source={ASSETS.filterSliders}
            style={c.filterIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Filter Pills */}
      <View style={c.filterPillsRow}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setFilter('Semua')}
          style={[c.pillBtn, filter === 'Semua' && c.pillBtnActive]}>
          <Text
            style={[c.pillBtnText, filter === 'Semua' && c.pillBtnTextActive]}>
            Semua
          </Text>
          <View style={[c.pillCount, filter === 'Semua' && c.pillCountActive]}>
            <Text
              style={[
                c.pillCountText,
                filter === 'Semua' && c.pillCountTextActive,
              ]}>
              {chats.length}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setFilter('Belum Dibaca')}
          style={[c.pillBtn, filter === 'Belum Dibaca' && c.pillBtnActive]}>
          <Text
            style={[
              c.pillBtnText,
              filter === 'Belum Dibaca' && c.pillBtnTextActive,
            ]}>
            Belum Dibaca
          </Text>
        </TouchableOpacity>
      </View>

      {/* Section Header */}
      <View style={c.sectionHeader}>
        <View style={c.sectionTitleGroup}>
          <Text style={c.sectionTitle}>Percakapan Proyek</Text>
          <View style={c.activeBadge}>
            <Text style={c.activeBadgeText}>{chats.length} Aktif</Text>
          </View>
        </View>

        <TouchableOpacity activeOpacity={0.8}>
          <Text style={c.archiveLink}>Arsip ›</Text>
        </TouchableOpacity>
      </View>

      {/* Chat Threads */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={c.listContent}>
        {visibleChats.length === 0 ? (
          <View style={c.threadCard}>
            <View style={c.threadBody}>
              <Text style={c.threadName}>Belum ada percakapan</Text>
              <Text style={c.threadPreview}>Percakapan Anda dengan talenta mahasiswa akan tampil di sini.</Text>
            </View>
          </View>
        ) : visibleChats.map((chat: any, idx: number) => {
          const displayName = chat.name || 'Pengguna POLAR';
          const displayRole = chat.role || 'Talenta POLAR';
          const displayMessage = chat.message || 'Belum ada pesan';
          const displayTime = chat.time || '';
          const avatarSource = chat.avatar || ASSETS.avatarBagus;

          return (
            <TouchableOpacity
              key={chat.id || idx}
              activeOpacity={0.88}
              onPress={() => {
                setActivePartner({ name: displayName, role: displayRole });
                setRoomId(chat.conversationId || chat.id);
              }}
              style={[c.threadCard, chat.unread > 0 && c.threadCardSelected]}>
              <View style={c.threadAvatarWrap}>
                <Image
                  source={avatarSource}
                  style={c.threadAvatar}
                  resizeMode="cover"
                />
                {chat.unread > 0 && <View style={c.threadOnlineDot} />}
              </View>

              <View style={c.threadBody}>
                <View style={c.threadTopLine}>
                  <View style={c.nameVerifiedWrap}>
                    <Text numberOfLines={1} style={c.threadName}>
                      {displayName}
                    </Text>
                    <View style={c.verifiedTick}>
                      <Image
                        source={ASSETS.checkSingle}
                        style={c.verifiedTickIcon}
                        resizeMode="contain"
                      />
                    </View>
                  </View>

                  <Text
                    style={[c.threadTime, chat.unread > 0 && c.threadTimeActive]}>
                    {displayTime}
                  </Text>
                </View>

                <Text numberOfLines={1} style={c.threadRole}>
                  {displayRole}
                </Text>

                <View style={c.messagePreviewRow}>
                  {chat.unread === 0 && (
                    <Image
                      source={ASSETS.checkSingle}
                      style={c.readTickIcon}
                      resizeMode="contain"
                    />
                  )}
                  <Text numberOfLines={1} style={c.threadPreview}>
                    {displayMessage}
                  </Text>
                </View>

                <View style={c.threadBottomRow}>
                  {chat.unread > 0 ? (
                    <View style={c.unreadCounter}>
                      <Text style={c.unreadCounterText}>
                        {chat.unread}
                      </Text>
                    </View>
                  ) : (
                    <Text style={c.readLabel}>Dibaca</Text>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Floating New Chat Button */}
      <TouchableOpacity
        style={c.fabButton}
        activeOpacity={0.88}
        onPress={() => {
          if (chats.length > 0) {
            setActivePartner({ name: chats[0].name, role: chats[0].role });
            setRoomId(chats[0].conversationId || chats[0].id);
          } else {
            Alert.alert(
              'Belum Ada Percakapan',
              'Mulai dengan memilih talenta atau membuat pesanan proyek terlebih dahulu.',
              [
                { text: 'Tutup', style: 'cancel' },
                { text: 'Cari Talenta', onPress: () => navigation.navigate('KlienTalenta') },
              ],
            );
          }
        }}>
        <Image
          source={ASSETS.newChat}
          style={c.fabIcon}
          resizeMode="contain"
        />
        <Text style={c.fabText}>Pesan Baru</Text>
      </TouchableOpacity>

      <KlienBottomNav navigation={navigation} active="KlienChat" />
    </SafeAreaView>
  );
}

const c = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  headerWrapper: {
    paddingTop: Platform.OS === 'android' ? 0 : 16,
    backgroundColor: COLORS.white,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 10,
    gap: 10,
  },
  searchInputWrap: {
    flex: 1,
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.softBlueBg,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textMuted,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginLeft: 9,
    paddingVertical: 0,
  },
  filterSquareBtn: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.softBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.textPrimary,
  },
  filterPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 12,
    gap: 8,
  },
  pillBtn: {
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.softBlueBg,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnActive: {
    backgroundColor: COLORS.navy,
  },
  pillBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  pillBtnTextActive: {
    color: COLORS.white,
  },
  pillCount: {
    marginLeft: 6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  pillCountActive: {
    backgroundColor: COLORS.white,
  },
  pillCountText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  pillCountTextActive: {
    color: COLORS.navy,
  },
  sectionHeader: {
    marginTop: 16,
    marginBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  activeBadge: {
    marginLeft: 8,
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 2.5,
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  archiveLink: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.blue,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 96,
  },
  threadCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 13,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  threadCardSelected: {
    borderColor: '#C5DFEE',
    backgroundColor: '#FCFDFE',
  },
  threadAvatarWrap: {
    width: 54,
    height: 54,
    position: 'relative',
    marginRight: 12,
  },
  threadAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.softBlueBg,
  },
  threadOnlineDot: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: COLORS.onlineGreen,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  threadBody: {
    flex: 1,
  },
  threadTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameVerifiedWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 6,
  },
  threadName: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  verifiedTick: {
    marginLeft: 5,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedTickIcon: {
    width: 9,
    height: 9,
    tintColor: COLORS.white,
  },
  threadTime: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  threadTimeActive: {
    color: COLORS.blue,
    fontWeight: '700',
  },
  threadRole: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  messagePreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  readTickIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.blue,
    marginRight: 5,
  },
  threadPreview: {
    flex: 1,
    fontSize: 13.5,
    color: COLORS.textSecondary,
  },
  threadBottomRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chipsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  projectChip: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
  },
  projectChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.blue,
  },
  milestoneChip: {
    backgroundColor: '#EEF2F5',
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
  },
  milestoneChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  escrowChip: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  escrowChipIcon: {
    width: 10,
    height: 10,
    tintColor: COLORS.blue,
  },
  escrowChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.blue,
  },
  unreadCounter: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: 6,
  },
  unreadCounterText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  bottomMetaRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greyTaskChip: {
    backgroundColor: '#EEF2F5',
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
  },
  greyTaskChipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  readLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  fabButton: {
    position: 'absolute',
    right: 18,
    bottom: 84,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.navy,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: COLORS.navy,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 4,
  },
  fabIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
  fabText: {
    color: COLORS.white,
    fontSize: 14.5,
    fontWeight: '800',
  },
});

const r = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  header: {
    minHeight: Platform.OS === 'android' ? 104 : 78,
    paddingTop: Platform.OS === 'android' ? 44 : 18,
    paddingBottom: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  backIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.textPrimary,
  },
  avatarWrap: {
    width: 44,
    height: 44,
    position: 'relative',
    marginRight: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.softBlueBg,
  },
  onlineBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.onlineGreen,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  identity: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 5,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.onlineGreen,
  },
  statusText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.onlineGreen,
  },
  menuButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.textPrimary,
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 18,
  },
  projectBanner: {
    backgroundColor: COLORS.projectBannerBg,
    borderWidth: 1,
    borderColor: COLORS.projectBannerBorder,
    borderRadius: 15,
    padding: 13,
  },
  projectBannerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  projectLeft: {
    flex: 1,
  },
  activeTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.blueAccent,
  },
  activeTagText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.blueAccent,
    letterSpacing: 0.4,
  },
  projectTitle: {
    marginTop: 3,
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  reviewBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.projectBannerBorder,
  },
  reviewBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  milestoneCheckIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  milestoneText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  progressTrack: {
    marginTop: 7,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.progressTrack,
    overflow: 'hidden',
  },
  progressFill: {
    width: '65%',
    height: '100%',
    borderRadius: 3,
    backgroundColor: COLORS.progressActive,
  },
  dateChip: {
    alignSelf: 'center',
    marginVertical: 12,
    backgroundColor: COLORS.dateChipBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  dateChipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.dateChipText,
  },
  incomingGroup: {
    marginBottom: 12,
    maxWidth: '86%',
  },
  senderCaption: {
    fontSize: 11.5,
    color: COLORS.textSecondary,
    marginBottom: 4,
    marginLeft: 2,
  },
  senderNameBold: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  incomingBubble: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderTopLeftRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.bubbleBorder,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  incomingBody: {
    fontSize: 13.5,
    color: COLORS.textPrimary,
    lineHeight: 19,
  },
  incomingTime: {
    marginTop: 5,
    fontSize: 10.5,
    color: COLORS.textMuted,
    textAlign: 'right',
  },
  fileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.bubbleBorder,
    padding: 12,
    marginBottom: 12,
    maxWidth: '86%',
  },
  fileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fileIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.softBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.blueAccent,
  },
  fileTextCol: {
    flex: 1,
  },
  fileName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  fileExt: {
    fontSize: 11.5,
    fontWeight: '600',
    color: COLORS.blueAccent,
  },
  fileMeta: {
    marginTop: 1,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  fileBtnRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  fileBtn: {
    flex: 1,
    height: 34,
    borderRadius: 9,
    backgroundColor: COLORS.softBlueBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  btnIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.navyDeep,
  },
  fileBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
  outgoingBubble: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.navyBubble,
    borderRadius: 14,
    borderTopRightRadius: 4,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginBottom: 12,
    maxWidth: '84%',
  },
  outgoingBody: {
    fontSize: 13.5,
    color: COLORS.white,
    lineHeight: 19,
  },
  outgoingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 5,
    gap: 4,
  },
  outgoingTime: {
    fontSize: 10.5,
    color: '#A5BDD0',
  },
  checkIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.progressActive,
  },
  escrowCard: {
    marginTop: 4,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  escrowTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  escrowBadgeCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.softBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  escrowBadgeIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.navyDeep,
  },
  escrowTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  escrowTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  autoPill: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  autoPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  escrowDesc: {
    marginTop: 8,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  escrowBtnRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  verifyEscrowBtn: {
    flex: 1.25,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  verifyEscrowText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.white,
  },
  guideEscrowBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.softBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  guideEscrowText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
  quickActionsBar: {
    maxHeight: 44,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  quickActionsContent: {
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 8,
  },
  quickChip: {
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.quickChipBg,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  quickChipIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.quickChipText,
  },
  quickChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.quickChipText,
  },
  composerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  clipBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.attachBtnBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.navyDeep,
  },
  input: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.inputPillBg,
    paddingHorizontal: 14,
    fontSize: 13.5,
    color: COLORS.textPrimary,
    paddingVertical: 0,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendIcon: {
    width: 17,
    height: 17,
    tintColor: COLORS.white,
  },
  ethicsFooter: {
    backgroundColor: COLORS.white,
    paddingBottom: Platform.OS === 'ios' ? 8 : 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  ethicsIcon: {
    width: 11,
    height: 11,
    tintColor: COLORS.textMuted,
  },
  ethicsText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
});