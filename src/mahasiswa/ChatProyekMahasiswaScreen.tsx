import React, { useEffect, useState } from 'react';
import {
  Alert,
  View,
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
} from 'react-native';
import { chatApi } from '../services/chat.api';
import { profileApi } from '../services/profile.api';

export const CHAT_PROYEK_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  arrowRight: require('../assets/Mahasiswa/arrow-right.png'),
  userAvatar: require('../assets/Mahasiswa/user.png'),
  calendar: require('../assets/Mahasiswa/calendar.png'),
  office: require('../assets/Mahasiswa/office.png'),
  doubleCheck: require('../assets/Mahasiswa/double-check.png'),
  send: require('../assets/Mahasiswa/send.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

type MessageItem = {
  id: string;
  sender: 'client' | 'me';
  text: string;
  time: string;
  extraTime?: string;
  showAvatar?: boolean;
};

const INITIAL_MESSAGES_KEMARIN: MessageItem[] = [
  {
    id: '1',
    sender: 'client',
    text: 'Halo mas Rayhan, selamat siang. Bagaimana perkembangan revisi visual untuk hero section destinasi Pahawang?',
    time: '14:15',
    showAvatar: true,
  },
  {
    id: '2',
    sender: 'client',
    text: 'Fokuskan visual hero banner pada keindahan bawah air Pahawang dan kemudahan alur booking boat bagi wisatawan lokal yang baru pertama kali berkunjung ya mas.',
    time: '14:20',
    showAvatar: false,
  },
  {
    id: '3',
    sender: 'me',
    text: 'Selamat siang Pak Hendra! Siap pak, untuk eksplorasi hero section sudah saya selaraskan dengan brand guidelines dan asset photo official. Alur booking kapal cepat juga sudah kami sederhanakan menjadi 3 langkah ringkas.',
    time: '15:02',
    extraTime: '15:03',
  },
];

const INITIAL_MESSAGES_HARI_INI: MessageItem[] = [
  {
    id: '4',
    sender: 'client',
    text: 'Mantap sekali mas Rayhan! Desainnya terlihat sangat segar dan informatif. Boleh sekalian dipersiapkan file finalnya untuk submit Milestone 3 sebelum tanggal 28 Okt nanti ya.',
    time: '09:12',
    showAvatar: true,
  },
  {
    id: '5',
    sender: 'me',
    text: 'Baik Pak Hendra, sedang saya rapikan dokumentasi asetnya dan hari ini siap saya submit di Milestone 3. Terima kasih pak!',
    time: '09:25',
  },
];

export default function ChatProyekMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [inputText, setInputText] = useState('');
  const [todayMessages, setTodayMessages] = useState<MessageItem[]>([]);
  const [myUserId, setMyUserId] = useState<number | null>(null);
  const [conversationId, setConversationId] = useState<number | null>(
    route?.params?.conversationId ? Number(route.params.conversationId) : null,
  );

  const clientName =
    route?.params?.clientName || route?.params?.buyerName || 'Klien Proyek POLAR';
  const clientOrg =
    route?.params?.clientOrg || route?.params?.orderCode || 'Proyek Marketplace POLAR';

  useEffect(() => {
    let mounted = true;
    profileApi
      .getAccount()
      .then((res: any) => {
        if (mounted && res?.data) {
          setMyUserId(Number(res.data.id_user || res.data.id || 0));
        }
      })
      .catch(() => {});

    const targetUserId = route?.params?.targetUserId || route?.params?.clientUserId;
    if (!conversationId && targetUserId) {
      chatApi
        .createConversation(Number(targetUserId))
        .then((res: any) => {
          if (mounted && res?.data?.id_conversation) {
            setConversationId(Number(res.data.id_conversation));
          }
        })
        .catch(() => {});
    }
    return () => {
      mounted = false;
    };
  }, [conversationId, route?.params?.targetUserId, route?.params?.clientUserId]);

  useEffect(() => {
    if (!conversationId) return;
    let mounted = true;
    const loadMsgs = () => {
      chatApi
        .messages(conversationId)
        .then((res: any) => {
          if (!mounted) return;
          const rows = Array.isArray(res?.data) ? res.data : [];
          setTodayMessages(
            rows.map((m: any, idx: number): MessageItem => {
              const isMe = myUserId ? Number(m.id_user) === myUserId : false;
              const sentAt = m.sent_at || m.created_at;
              return {
                id: String(m.id_message || idx),
                sender: isMe ? 'me' : 'client',
                text: String(m.message || ''),
                time: sentAt
                  ? new Date(String(sentAt)).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '',
                showAvatar: !isMe,
              };
            }),
          );
        })
        .catch(() => {});
    };
    loadMsgs();
    const t = setInterval(loadMsgs, 5000);
    return () => {
      mounted = false;
      clearInterval(t);
    };
  }, [conversationId, myUserId]);

  const handleSend = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    if (!conversationId) {
      Alert.alert(
        'Percakapan Belum Terhubung',
        'Buka percakapan dari daftar Pesan atau detail proyek terlebih dahulu.',
      );
      return;
    }

    try {
      setInputText('');
      const res: any = await chatApi.send(conversationId, { message: trimmed });
      const now = new Date();
      setTodayMessages(prev => [
        ...prev,
        {
          id: String(res?.data?.id_message || Date.now()),
          sender: 'me',
          text: trimmed,
          time: `${String(now.getHours()).padStart(2, '0')}:${String(
            now.getMinutes(),
          ).padStart(2, '0')}`,
        },
      ]);
    } catch (err: any) {
      setInputText(trimmed);
      Alert.alert('Gagal Mengirim', err?.message || 'Pesan tidak dapat dikirim.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      {/* Top Header Bar */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={CHAT_PROYEK_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Avatar Bulat Navy + Dot Online */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <Image
              source={CHAT_PROYEK_ASSETS.userAvatar}
              style={styles.avatarUserAsset}
              resizeMode="contain"
            />
          </View>
          <View style={styles.onlineDot} />
        </View>

        {/* Nama & Instansi Klien */}
        <View style={styles.headerMeta}>
          <Text style={styles.clientNameText} numberOfLines={1}>
            {clientName}
          </Text>
          <Text style={styles.clientSubText} numberOfLines={1}>
            {clientOrg}
          </Text>
        </View>
      </View>

      {/* Banner Proyek di Bawah Nama Chat */}
      <View style={styles.projectBannerWrapper}>
        <View style={styles.projectBannerCard}>
          <View style={styles.bannerTopRow}>
            <View style={styles.milestonePill}>
              <View style={styles.milestoneDot} />
              <Text style={styles.milestonePillText}>
                Sedang Berjalan • Milestone 3
              </Text>
            </View>
            <View style={styles.bannerDateRow}>
              <Image
                source={CHAT_PROYEK_ASSETS.calendar}
                style={styles.bannerCalendarAsset}
                resizeMode="contain"
              />
              <Text style={styles.bannerDateText}>28 Okt 2024</Text>
            </View>
          </View>

          <View style={styles.bannerBottomRow}>
            <View style={styles.bannerTextCol}>
              <Text style={styles.bannerProjectTitle} numberOfLines={1}>
                Redesain UI/UX Landing Page Wisata l
              </Text>
              <Text style={styles.bannerProjectSub} numberOfLines={1}>
                Tahap Akhir • Dinas Pariwisata Kab. Pesawar
              </Text>
            </View>

            <TouchableOpacity
              style={styles.detailChipButton}
              activeOpacity={0.8}
              onPress={() => navigation?.navigate('DetailProyekMahasiswa')}>
              <Text style={styles.detailChipText}>Detail</Text>
              <Image
                source={CHAT_PROYEK_ASSETS.arrowRight}
                style={styles.detailChipArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Area Chat */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.chatScrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Divider Tanggal: Hari Ini */}
        <View style={styles.datePillWrapper}>
          <View style={styles.datePill}>
            <Text style={styles.datePillText}>Percakapan Proyek</Text>
          </View>
        </View>

        {/* Daftar Pesan Hari Ini */}
        {todayMessages.map(msg =>
          msg.sender === 'client' ? (
            <View key={msg.id} style={styles.clientMsgRow}>
              <View style={styles.clientSmallAvatarCol}>
                {msg.showAvatar ? (
                  <View style={styles.clientSmallAvatar}>
                    <Image
                      source={CHAT_PROYEK_ASSETS.office}
                      style={styles.clientSmallAvatarAsset}
                      resizeMode="contain"
                    />
                  </View>
                ) : (
                  <View style={styles.clientAvatarSpacer} />
                )}
              </View>

              <View style={styles.clientBubble}>
                <Text style={styles.clientBubbleText}>{msg.text}</Text>
                <Text style={styles.clientTimeText}>{msg.time}</Text>
              </View>
            </View>
          ) : (
            <View key={msg.id} style={styles.myMsgWrapper}>
              <View style={styles.myBubble}>
                <Text style={styles.myBubbleText}>
                  {'        '}
                  {msg.text}
                </Text>
              </View>
              <View style={styles.myTimesCol}>
                <View style={styles.myTimeRow}>
                  <Text style={styles.myTimeText}>{msg.time}</Text>
                  <Image
                    source={CHAT_PROYEK_ASSETS.doubleCheck}
                    style={styles.doubleCheckAsset}
                    resizeMode="contain"
                  />
                </View>
              </View>
            </View>
          ),
        )}
      </ScrollView>

      {/* Input Bar Bawah */}
      <View style={styles.inputBar}>
        <View style={styles.inputPill}>
          <TextInput
            style={styles.textInput}
            placeholder="Tulis pesan ke Bpk. Hendra S..."
            placeholderTextColor="#94A3B8"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleSend}
          />
        </View>

        <TouchableOpacity
          style={styles.sendCircleButton}
          activeOpacity={0.85}
          onPress={handleSend}>
          <Image
            source={CHAT_PROYEK_ASSETS.send}
            style={styles.sendAssetIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // TOP HEADER
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 20,
    paddingBottom: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EFF6',
    gap: 12,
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
  avatarContainer: {
    position: 'relative',
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarUserAsset: {
    width: 22,
    height: 22,
    tintColor: '#FFFFFF',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#14B8A6',
    borderWidth: 2,
    borderColor: '#F4F8FC',
  },
  headerMeta: {
    flex: 1,
  },
  clientNameText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },
  clientSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#64748B',
    marginTop: 1,
  },

  // PROJECT BANNER STICKY
  projectBannerWrapper: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  projectBannerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 13,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  bannerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  milestonePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F4F1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    gap: 6,
  },
  milestoneDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#0D9488',
  },
  milestonePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0F766E',
  },
  bannerDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  bannerCalendarAsset: {
    width: 13,
    height: 13,
    tintColor: '#475569',
  },
  bannerDateText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#475569',
  },
  bannerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  bannerTextCol: {
    flex: 1,
  },
  bannerProjectTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  bannerProjectSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },
  detailChipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2EDF7',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 11,
    gap: 5,
  },
  detailChipText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F2942',
  },
  detailChipArrowIcon: {
    width: 13,
    height: 13,
    tintColor: '#0F2942',
  },

  // CHAT AREA
  chatScrollContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 22,
  },
  datePillWrapper: {
    alignItems: 'center',
    marginVertical: 12,
  },
  datePill: {
    backgroundColor: '#EBF4FA',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
  },
  datePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#286184',
  },

  // CLIENT MESSAGE
  clientMsgRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 14,
    gap: 9,
  },
  clientSmallAvatarCol: {
    width: 30,
    alignItems: 'center',
  },
  clientSmallAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clientSmallAvatarAsset: {
    width: 15,
    height: 15,
    tintColor: '#0F2942',
  },
  clientAvatarSpacer: {
    width: 30,
    height: 30,
  },
  clientBubble: {
    maxWidth: '80%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderBottomLeftRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  clientBubbleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: '#1E293B',
    lineHeight: 22,
  },
  clientTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 8,
  },

  // MY MESSAGE
  myMsgWrapper: {
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  myBubble: {
    maxWidth: '82%',
    backgroundColor: '#06263D',
    borderRadius: 20,
    borderBottomRightRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#06263D',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },
  myBubbleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 22,
  },
  myTimesCol: {
    alignItems: 'flex-end',
    marginTop: 5,
    gap: 3,
  },
  myTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  myTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  doubleCheckAsset: {
    width: 14,
    height: 14,
    tintColor: '#0D9488',
  },

  // INPUT BAR BOTTOM
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderTopWidth: 1,
    borderTopColor: '#E8EFF6',
    gap: 10,
  },
  inputPill: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 16,
    height: 46,
    justifyContent: 'center',
  },
  textInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#0F172A',
    paddingVertical: 0,
  },
  sendCircleButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#FFFFFF',
  },
});