import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import { chatApi } from '../services/chat.api';
import { profileApi } from '../services/profile.api';

type Props = {
  navigation?: any;
  route?: any;
};

type ChatMessage = {
  id: string;
  sender: 'client' | 'me';
  text: string;
  time: string;
  read?: boolean;
};

export default function ChatPenawaranProyekMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const offer = route?.params?.offer;
  const scrollViewRef = useRef<any>(null);

  const senderName = offer?.senderName || offer?.company_name || 'Mitra POLAR';
  const organization = offer?.subtitle || offer?.company_name || 'Perusahaan Mitra';
  const initialQuote =
    offer?.messageQuote ||
    offer?.message ||
    'Detail penawaran proyek dari mitra.';
  const budgetInfo =
    offer?.metaPillText || 'Penawaran Proyek POLAR';

  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<number | null>(
    offer?.conversationId ? Number(offer.conversationId) : null,
  );
  const [myUserId, setMyUserId] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getAccount()
      .then((res: any) => {
        if (mounted && res?.data) setMyUserId(Number(res.data.id_user || res.data.id || 0));
      })
      .catch(() => {});

    const targetUid = offer?.company_user_id || offer?.targetUserId;
    if (!conversationId && targetUid) {
      chatApi
        .createConversation(Number(targetUid))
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
  }, [conversationId, offer?.company_user_id, offer?.targetUserId]);

  useEffect(() => {
    if (!conversationId) return;
    let mounted = true;
    chatApi
      .messages(conversationId)
      .then((res: any) => {
        if (!mounted) return;
        const rows = Array.isArray(res?.data) ? res.data : [];
        setMessages(
          rows.map((m: any, idx: number): ChatMessage => {
            const isMe = myUserId ? Number(m.id_user) === myUserId : false;
            const sentAt = m.sent_at || m.created_at;
            return {
              id: String(m.id_message || idx),
              sender: isMe ? 'me' : 'client',
              text: String(m.message || ''),
              time: sentAt
                ? `${new Date(String(sentAt)).toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })} WIB`
                : '',
              read: true,
            };
          }),
        );
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [conversationId, myUserId]);

  const handleSend = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    if (!conversationId) {
      Alert.alert(
        'Percakapan Belum Tersedia',
        'Akun mitra tidak memiliki ID percakapan aktif.',
      );
      return;
    }

    try {
      setInputText('');
      const res: any = await chatApi.send(conversationId, { message: trimmed });
      const now = new Date();
      setMessages(prev => [
        ...prev,
        {
          id: String(res?.data?.id_message || Date.now()),
          sender: 'me',
          text: trimmed,
          time: `${String(now.getHours()).padStart(2, '0')}:${String(
            now.getMinutes(),
          ).padStart(2, '0')} WIB`,
          read: true,
        },
      ]);
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (err: any) {
      setInputText(trimmed);
      Alert.alert('Gagal Mengirim', err?.message || 'Tidak dapat mengirim pesan.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.chevronBackIcon}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerAvatarWrapper}>
          <View style={styles.headerAvatarCircle}>
            <Image
              source={require('../assets/Mahasiswa/user-badge.png')}
              style={styles.headerAvatarAsset}
              resizeMode="contain"
            />
          </View>
          <View style={styles.onlineGreenDot} />
        </View>

        <View style={styles.headerMetaCol}>
          <View style={styles.headerNameRow}>
            <Text style={styles.headerSenderName} numberOfLines={1}>
              {senderName}
            </Text>
            <View style={styles.verifiedBlueCircle}>
              <Image
                source={require('../assets/Mahasiswa/checkb.png')}
                style={styles.verifiedBlueCheckAsset}
                resizeMode="contain"
              />
            </View>
          </View>
          <Text style={styles.headerOrgSub} numberOfLines={1}>
            {organization}
          </Text>
        </View>
      </View>

      <View style={styles.statusSubBanner}>
        <View style={styles.statusGreenPill}>
          <Image
            source={require('../assets/Mahasiswa/tamengceklis.png')}
            style={styles.statusShieldAsset}
            resizeMode="contain"
          />
          <Text style={styles.statusGreenText}>
            Permintaan chat diterima • Obrolan aktif
          </Text>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={{ flex: 1 }}
        contentContainerStyle={styles.chatScrollContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          scrollViewRef.current?.scrollToEnd({ animated: false })
        }>
        <View style={styles.centerPillWrapper}>
          <View style={styles.timeCenterPill}>
            <Text style={styles.timeCenterText}>Hari ini • 10:15 WIB</Text>
          </View>
        </View>

        <View style={styles.senderBadgeLine}>
          <Text style={styles.inlineSenderBold}>{senderName}</Text>
          <View style={styles.inlineOrgPill}>
            <Text style={styles.inlineOrgPillText} numberOfLines={1}>
              {organization}
            </Text>
          </View>
        </View>

        <View style={styles.clientBubbleCard}>
          <Text style={styles.clientBubbleText}>{initialQuote}</Text>
          <Text style={styles.clientTimeRight}>10:15 WIB</Text>
        </View>

        {budgetInfo ? (
          <View style={styles.budgetInfoBanner}>
            <Image
              source={require('../assets/Mahasiswa/wallet.png')}
              style={styles.budgetWalletAsset}
              resizeMode="contain"
            />
            <Text style={styles.budgetInfoText}>{budgetInfo}</Text>
          </View>
        ) : null}

        <View style={styles.systemNoticePill}>
          <Text style={styles.systemNoticeText}>
            Anda menerima permintaan obrolan dan memulai percakapan • 10:28 WIB
          </Text>
        </View>

        {messages.map(msg => {
          if (msg.sender === 'me') {
            return (
              <View key={msg.id} style={styles.myMessageBlock}>
                <Text style={styles.andaLabel}>Anda</Text>
                <View style={styles.myNavyBubble}>
                  <Text style={styles.myBubbleText}>{msg.text}</Text>
                  <View style={styles.myBubbleFooter}>
                    <Text style={styles.myBubbleTime}>{msg.time}</Text>
                    <Image
                      source={require('../assets/Mahasiswa/checkb.png')}
                      style={styles.readTickAsset}
                      resizeMode="contain"
                    />
                  </View>
                </View>
              </View>
            );
          }

          return (
            <View key={msg.id} style={styles.clientReplyBlock}>
              <Text style={styles.clientReplySender}>{senderName}</Text>
              <View style={styles.clientBubbleCard}>
                <Text style={styles.clientBubbleText}>{msg.text}</Text>
                <Text style={styles.clientTimeRight}>{msg.time}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.inputBarContainer}>
        <TouchableOpacity
          style={styles.attachButton}
          activeOpacity={0.75}
          onPress={() =>
            Alert.alert(
              'Lampirkan Berkas',
              'Pilih dokumen proposal, portofolio, atau gambar untuk dikirim.',
            )
          }>
          <Image
            source={require('../assets/Mahasiswa/link.png')}
            style={styles.attachAsset}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={styles.textInputWrapper}>
          <TextInput
            style={styles.chatTextInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ketik pesan..."
            placeholderTextColor="#94A3B8"
            multiline
          />
        </View>

        <TouchableOpacity
          style={styles.sendNavyButton}
          activeOpacity={0.85}
          onPress={handleSend}>
          <Image
            source={require('../assets/Mahasiswa/send.png')}
            style={styles.sendAsset}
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

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 10,
    paddingHorizontal: 14,
    gap: 10,
  },
  backButton: {
    padding: 4,
  },
  chevronBackIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 26,
    color: '#0F172A',
    lineHeight: 26,
  },
  headerAvatarWrapper: {
    width: 38,
    height: 38,
    position: 'relative',
  },
  headerAvatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarAsset: {
    width: 19,
    height: 19,
    tintColor: '#FFFFFF',
  },
  onlineGreenDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  headerMetaCol: {
    flex: 1,
  },
  headerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  headerSenderName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
    flexShrink: 1,
  },
  verifiedBlueCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBlueCheckAsset: {
    width: 8,
    height: 8,
    tintColor: '#FFFFFF',
  },
  headerOrgSub: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0284C7',
    marginTop: 1,
  },

  statusSubBanner: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  statusGreenPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 12,
    paddingVertical: 4.5,
    borderRadius: 14,
    gap: 6,
  },
  statusShieldAsset: {
    width: 12,
    height: 12,
    tintColor: '#059669',
  },
  statusGreenText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#059669',
  },

  chatScrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  centerPillWrapper: {
    alignItems: 'center',
    marginBottom: 14,
  },
  timeCenterPill: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 12,
  },
  timeCenterText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#475569',
  },

  senderBadgeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  inlineSenderBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
  },
  inlineOrgPill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 8,
    flexShrink: 1,
  },
  inlineOrgPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#0284C7',
  },

  clientBubbleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderTopLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    maxWidth: '88%',
    marginBottom: 8,
  },
  clientBubbleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#1E293B',
    lineHeight: 18,
  },
  clientTimeRight: {
    fontFamily: 'Inter-Regular',
    fontSize: 9.5,
    color: '#94A3B8',
    textAlign: 'right',
    marginTop: 6,
  },

  budgetInfoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EBF4FA',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 6,
    marginBottom: 14,
  },
  budgetWalletAsset: {
    width: 13,
    height: 13,
    tintColor: '#0369A1',
  },
  budgetInfoText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0369A1',
  },

  systemNoticePill: {
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 7,
    alignItems: 'center',
    marginBottom: 16,
  },
  systemNoticeText: {
    fontFamily: 'Inter-Medium',
    fontSize: 10.5,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 15,
  },

  myMessageBlock: {
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  andaLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#64748B',
    marginBottom: 5,
  },
  myNavyBubble: {
    backgroundColor: '#0A2942',
    borderRadius: 16,
    borderTopRightRadius: 4,
    padding: 14,
    maxWidth: '88%',
  },
  myBubbleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#FFFFFF',
    lineHeight: 18.5,
  },
  myBubbleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 5,
    marginTop: 8,
  },
  myBubbleTime: {
    fontFamily: 'Inter-Regular',
    fontSize: 9.5,
    color: '#CBD5E1',
  },
  readTickAsset: {
    width: 11,
    height: 11,
    tintColor: '#38BDF8',
  },

  clientReplyBlock: {
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  clientReplySender: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
    marginBottom: 5,
  },

  inputBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 9,
  },
  attachButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachAsset: {
    width: 18,
    height: 18,
    tintColor: '#64748B',
  },
  textInputWrapper: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 13,
    paddingVertical: 8,
    minHeight: 42,
    maxHeight: 100,
    justifyContent: 'center',
  },
  chatTextInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#0F172A',
    padding: 0,
  },
  sendNavyButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
});