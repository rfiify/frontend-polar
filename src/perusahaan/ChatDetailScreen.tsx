import { pick, types } from '@react-native-documents/picker';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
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

/* =========================================================
  ASSETS CHAT DETAIL
  ========================================================= */

// FOTO KANDIDAT
const avaBagusPratama = require('../assets/kandidat/avaBagusPratama.png');

// KEMITRAAN RESMI
const iconVerifiedCampus =
  require('../assets/perusahaan/iconVerifiedCampus.png');

// LOWONGAN
const iconLowonganCode =
  require('../assets/perusahaan/chatDetail/iconLowonganCode.png');

// JADWAL
const iconCalendar =
  require('../assets/perusahaan/iconCalendar.png');

// CHAT
const iconAttachment =
  require('../assets/perusahaan/iconAttachment.png');

const iconSendMessage =
  require('../assets/perusahaan/iconSendMessage.png');

// AKSI CEPAT HRD
const iconQuickAction =
  require('../assets/perusahaan/iconQuickAction.png');

const iconContract =
  require('../assets/perusahaan/iconContract.png');

const iconSchedule =
  require('../assets/perusahaan/iconSchedule.png');


const ChatDetailScreen = ({ navigation, route }: any) => {
  const initialConvId = route?.params?.conversationId ? String(route.params.conversationId) : null;
  const recipientId =
    route?.params?.recipientId ||
    route?.params?.kandidat?.studentUserId ||
    route?.params?.kandidat?.user_id ||
    null;
  const [conversationId, setConversationId] = useState<string | null>(initialConvId);
  const partnerName =
    route?.params?.title ||
    route?.params?.name ||
    route?.params?.kandidat?.nama ||
    'Kandidat POLAR';
  const partnerSubtitle = route?.params?.subtitle || 'Percakapan POLAR';
  const [messages, setMessages] = useState<any[]>([]);
  const [draft, setDraft] = useState('');
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  useEffect(() => {
    profileApi.getAccount().then(result => setCurrentUserId(Number((result.data as any)?.id_user || (result.data as any)?.id || 0) || null)).catch(() => null);
  }, []);

  useEffect(() => {
    if (conversationId) return;
    let active = true;
    const ensureConversation = async () => {
      try {
        if (recipientId) {
          const res = await chatApi.createConversation(recipientId);
          const newId = res?.data?.id_conversation || (res as any)?.conversation_id;
          if (active && newId) {
            setConversationId(String(newId));
            return;
          }
        }
        if (partnerName && partnerName !== 'Kandidat POLAR') {
          const listRes = await chatApi.conversations();
          const matched = (listRes?.data || []).find(
            (c: any) =>
              String(c.partner_full_name || c.display_name || c.other_name || '').toLowerCase() === partnerName.toLowerCase(),
          );
          if (active && (matched?.id_conversation || matched?.conversation_id || matched?.id)) {
            setConversationId(String(matched.id_conversation || matched.conversation_id || matched.id));
          }
        }
      } catch { }
    };
    ensureConversation();
    return () => { active = false; };
  }, [conversationId, recipientId, partnerName]);

  useEffect(() => {
    if (!conversationId) return;
    let active = true;
    const load = async () => {
      try {
        const result = await chatApi.messages(conversationId);
        if (active) setMessages((result.data as any[]).slice().reverse());
        await chatApi.markRead(conversationId);
      } catch { }
    };
    load();
    const interval = setInterval(load, 3000);
    return () => { active = false; clearInterval(interval); };
  }, [conversationId]);

  const sendMessage = async (attachment?: any) => {
    const text = draft.trim();
    if (!text && !attachment) return;

    let activeConvId = conversationId;
    if (!activeConvId && recipientId) {
      try {
        const res = await chatApi.createConversation(recipientId);
        const newId = res?.data?.id_conversation || (res as any)?.conversation_id;
        if (newId) {
          activeConvId = String(newId);
          setConversationId(activeConvId);
        }
      } catch { }
    }

    if (!activeConvId) {
      Alert.alert('Percakapan Belum Terhubung', 'Silakan buka chat melalui daftar Chat atau pilih kandidat yang memiliki akun aktif.');
      return;
    }

    try {
      let body: any = { message: text };
      if (attachment) {
        const form = new FormData();
        if (text) form.append('message', text);
        form.append('attachment', { uri: attachment.uri, name: attachment.name || 'lampiran', type: attachment.type || 'application/octet-stream' } as any);
        body = form;
      }
      const result = await chatApi.send(activeConvId, body);
      const sentId = result.data.id_message || result.data.id;
      setMessages(prev => prev.some(item => (item.id_message || item.id) === sentId) ? prev : [...prev, result.data]);
      setDraft('');
    } catch (err: any) {
      Alert.alert('Gagal Mengirim', err?.message || 'Pesan tidak dapat dikirim.');
    }
  };

  const pickAttachment = async () => {
    try {
      const results = await pick({ type: [types.pdf, types.images], allowMultiSelection: false, mode: 'import' });
      const file = Array.isArray(results) ? results[0] : results;
      if (file) await sendMessage(file);
    } catch { }
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      <StatusBar
        barStyle="dark-content"
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >

        {/* =================================================
            HEADER
        ================================================= */}

        <View style={styles.header}>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >

            <Text style={styles.backIcon}>
              ‹
            </Text>

          </TouchableOpacity>


          <Image
            source={avaBagusPratama}
            style={styles.headerAvatar}
          />


          <View style={styles.headerInfo}>

            <Text style={styles.headerName}>
              {partnerName}
            </Text>

            <Text style={styles.headerSubtitle}>
              {partnerSubtitle}
            </Text>

          </View>


          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.moreButton}
          >

            <Text style={styles.moreIcon}>
              ⋮
            </Text>

          </TouchableOpacity>

        </View>


        {/* =================================================
            CHAT CONTENT
        ================================================= */}

        <ScrollView
          style={styles.chatScroll}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
        >

          {/* =================================================
              KEMITRAAN RESMI KAMPUS
          ================================================= */}

          <View style={styles.verifiedCard}>

            <View style={styles.verifiedIconBox}>

              <Image
                source={iconVerifiedCampus}
                style={styles.verifiedIcon}
                resizeMode="contain"
              />

            </View>


            <View style={styles.verifiedContent}>

              <View style={styles.verifiedTitleRow}>

                <Text style={styles.verifiedTitle}>
                  Kemitraan Resmi Kampus
                </Text>

                <View style={styles.verifiedBadge}>

                  <Text style={styles.verifiedBadgeText}>
                    Verified POLAR
                  </Text>

                </View>

              </View>


              <Text style={styles.verifiedDescription}>
                Percakapan resmi terproteksi etika kampus & diawasi
                Career Center Polinela.
              </Text>

            </View>

          </View>


          {/* =================================================
              LOWONGAN
          ================================================= */}

          <View style={styles.jobCard}>

            <View style={styles.jobIconBox}>

              <Image
                source={iconLowonganCode}
                style={styles.jobIcon}
                resizeMode="contain"
              />

            </View>


            <View style={styles.jobInfo}>

              <Text style={styles.jobTitle}>
                Frontend Web Dev (React.js)
              </Text>


              <View style={styles.jobBottomRow}>

                <Text style={styles.jobCampus}>
                  D4 Rekayasa Perangkat Lunak
                </Text>


                <View style={styles.jobDivider} />


                <View style={styles.ipkBox}>

                  <Text style={styles.ipkLabel}>
                    IPK
                  </Text>

                  <Text style={styles.ipkValue}>
                    3.82
                  </Text>

                </View>

              </View>

            </View>


            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.detailButton}
            >

              <Text style={styles.detailButtonText}>
                Detail
              </Text>

              <Text style={styles.detailArrow}>
                ›
              </Text>

            </TouchableOpacity>

          </View>


          {messages.length === 0 ? (
            <View style={styles.datePill}>
              <Text style={styles.dateText}>
                Belum ada pesan. Mulai percakapan sekarang.
              </Text>
            </View>
          ) : (
            messages.map((msg: any) => {
              const isMine =
                currentUserId !== null
                  ? Number(msg.id_user ?? msg.sender_id) === currentUserId
                  : Boolean(msg.is_mine);
              const timeStr = (msg.sent_at || msg.created_at)
                ? formatTimeWib(msg.sent_at || msg.created_at)
                : '';
              const msgKey = String(msg.id_message || msg.id || Math.random());

              if (isMine) {
                return (
                  <View key={msgKey} style={styles.outgoingRow}>
                    <View style={styles.outgoingMessage}>
                      <Text style={styles.outgoingText}>
                        {msg.message || msg.content || ''}
                      </Text>
                      <View style={styles.outgoingMeta}>
                        <Text style={styles.outgoingTime}>{timeStr}</Text>
                        <Text style={styles.checkIcon}>✓✓</Text>
                      </View>
                    </View>
                  </View>
                );
              }

              return (
                <View key={msgKey} style={styles.incomingRow}>
                  <Image
                    source={avaBagusPratama}
                    style={styles.messageAvatar}
                  />
                  <View style={styles.incomingMessage}>
                    <Text style={styles.messageText}>
                      {msg.message || msg.content || ''}
                    </Text>
                    <Text style={styles.messageTime}>{timeStr}</Text>
                  </View>
                </View>
              );
            })
          )}

          {/* =================================================
              STATUS AKTIF
          ================================================= */}

          <View style={styles.activeStatus}>

            <View style={styles.activeDot} />

            <Text style={styles.activeStatusText}>
              {partnerName} sedang aktif di POLAR
            </Text>

          </View>


          {/* =================================================
              AKSI CEPAT HRD
          ================================================= */}

          <View style={styles.quickActionSection}>

            <View style={styles.quickHeader}>

              <View style={styles.quickTitleRow}>

                <Image
                  source={iconQuickAction}
                  style={styles.quickTitleIcon}
                  resizeMode="contain"
                />

                <Text style={styles.quickTitle}>
                  Aksi Cepat HRD
                </Text>

              </View>


              <TouchableOpacity activeOpacity={0.7}>

                <Text style={styles.templateText}>
                  Lihat Template
                </Text>

              </TouchableOpacity>

            </View>


            <View style={styles.quickActions}>

              {/* KONTRAK */}

              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.quickAction}
              >

                <Image
                  source={iconContract}
                  style={styles.quickActionIcon}
                  resizeMode="contain"
                />

                <Text style={styles.quickActionText}>
                  Kirim Draf Kontrak MBKM
                </Text>

              </TouchableOpacity>


              {/* JADWAL */}

              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.quickAction}
              >

                <Image
                  source={iconSchedule}
                  style={styles.quickActionIcon}
                  resizeMode="contain"
                />

                <Text style={styles.quickActionText}>
                  Atur Ulang Wawancara
                </Text>

              </TouchableOpacity>

            </View>

          </View>

          {messages.map((msg: any, index: number) => {
            const mine = currentUserId !== null && Number(msg.id_user ?? msg.sender_id) === currentUserId;
            const text = String(msg.message || msg.text || '');
            const time = msg.sent_at ? new Date(String(msg.sent_at)).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '';
            const msgKey = String(msg.id_message || msg.id || index);
            return mine ? (
              <View key={msgKey} style={styles.outgoingRow}>
                <View style={styles.outgoingMessage}>
                  {text ? <Text style={styles.outgoingText}>{text}</Text> : null}
                  {msg.attachment_url ? <Text style={styles.outgoingText}>{String(msg.attachment_url)}</Text> : null}
                  <Text style={styles.outgoingTime}>{time}</Text>
                </View>
              </View>
            ) : (
              <View key={msgKey} style={styles.incomingRow}>
                <View style={styles.incomingMessage}>
                  {text ? <Text style={styles.messageText}>{text}</Text> : null}
                  {msg.attachment_url ? <Text style={styles.messageText}>{String(msg.attachment_url)}</Text> : null}
                  <Text style={styles.messageTime}>{time}</Text>
                </View>
              </View>
            );
          })}

        </ScrollView>


        {/* =================================================
            INPUT CHAT
        ================================================= */}

        <View style={styles.inputArea}>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.attachmentButton}
            onPress={pickAttachment}
          >

            <Image
              source={iconAttachment}
              style={styles.attachmentIcon}
              resizeMode="contain"
            />

          </TouchableOpacity>


          <TextInput
            style={styles.messageInput}
            value={draft}
            onChangeText={setDraft}
            placeholder={route?.params?.title ? `Tulis pesan ke ${route.params.title}...` : 'Tulis pesan...'}
            placeholderTextColor="#8B969D"
            returnKeyType="send"
            onSubmitEditing={() => sendMessage()}
          />


          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.sendButton}
            onPress={() => sendMessage()}
          >

            <Image
              source={iconSendMessage}
              style={styles.sendIcon}
              resizeMode="contain"
            />

          </TouchableOpacity>

        </View>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};


/* =========================================================
  STYLES
  ========================================================= */

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  container: {
    flex: 1,
  },


  /* ================= HEADER ================= */

  header: {
    height: 120,
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
  },

  backButton: {
    width: 38,
    height: 46,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  backIcon: {
    fontSize: 40,
    lineHeight: 43,
    color: '#102E43',
    fontWeight: '300',
  },

  headerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10,
  },

  headerInfo: {
    flex: 1,
    marginLeft: 0,
  },

  headerName: {
    color: '#102E43',
    fontSize: 18,
    fontWeight: '800',
  },

  headerSubtitle: {
    color: '#657079',
    fontSize: 13,
    marginTop: 3,
  },

  moreButton: {
    width: 40,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto',
  },

  moreIcon: {
    color: '#15506E',
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '800',
  },


  /* ================= CHAT ================= */

  chatScroll: {
    flex: 1,
  },

  chatContent: {
    paddingHorizontal: 18,
    paddingTop: 7,
    paddingBottom: 22,
  },


  /* ================= VERIFIED ================= */

  verifiedCard: {
    width: '100%',
    minHeight: 84,
    backgroundColor: '#D5EBFF',
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: 'row',
    marginBottom: 12,
  },

  verifiedIconBox: {
    width: 38,
    height: 38,
    borderRadius: 9,
    backgroundColor: '#005F66',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  verifiedIcon: {
    width: 22,
    height: 22,
  },

  verifiedContent: {
    flex: 1,
  },

  verifiedTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  verifiedTitle: {
    color: '#123247',
    fontSize: 15,
    fontWeight: '800',
    marginRight: 7,
  },

  verifiedBadge: {
    backgroundColor: '#004C4E',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  verifiedBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },

  verifiedDescription: {
    color: '#465761',
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 5,
  },


  /* ================= JOB ================= */

  jobCard: {
    width: '100%',
    minHeight: 76,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9EEF2',
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  jobIconBox: {
    width: 40,
    height: 40,
    borderRadius: 9,
    backgroundColor: '#CDEBFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  jobIcon: {
    width: 22,
    height: 22,
  },

  jobInfo: {
    flex: 1,
  },

  jobTitle: {
    color: '#173247',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 5,
  },

  jobBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  jobCampus: {
    flex: 1,
    color: '#58636B',
    fontSize: 11,
  },

  jobDivider: {
    width: 1,
    height: 25,
    backgroundColor: '#D9E0E5',
    marginHorizontal: 9,
  },

  ipkBox: {
    width: 40,
  },

  ipkLabel: {
    color: '#43515A',
    fontSize: 10,
  },

  ipkValue: {
    color: '#00636D',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 1,
  },

  detailButton: {
    height: 31,
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: '#DCEFFF',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },

  detailButtonText: {
    color: '#246184',
    fontSize: 10.5,
    fontWeight: '700',
  },

  detailArrow: {
    color: '#246184',
    fontSize: 17,
    marginLeft: 3,
  },


  /* ================= DATE ================= */

  datePill: {
    alignSelf: 'center',
    maxWidth: '94%',
    minHeight: 28,
    paddingHorizontal: 11,
    borderRadius: 15,
    backgroundColor: '#D9EDFC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  dateIcon: {
    color: '#316A89',
    fontSize: 11,
    marginRight: 5,
  },

  dateText: {
    color: '#34576B',
    fontSize: 10.5,
    fontWeight: '600',
  },


  /* ================= MESSAGE ================= */

  incomingRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 15,
    paddingRight: 20,
  },

  messageAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: 8,
  },

  incomingMessage: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,
    borderWidth: 1,
    borderColor: '#EDF0F2',
    paddingHorizontal: 15,
    paddingVertical: 13,
  },

  messageText: {
    color: '#243B4A',
    fontSize: 14.5,
    lineHeight: 23,
  },

  messageTime: {
    alignSelf: 'flex-end',
    color: '#8A9399',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 7,
  },


  /* ================= OUTGOING ================= */

  outgoingRow: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 15,
  },

  outgoingMessage: {
    width: '83%',
    backgroundColor: '#173F5A',
    borderRadius: 17,
    paddingHorizontal: 15,
    paddingVertical: 13,
  },

  outgoingText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    lineHeight: 23,
  },

  outgoingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 6,
  },

  outgoingTime: {
    color: '#BBD0DD',
    fontSize: 10,
    fontWeight: '600',
  },

  checkIcon: {
    color: '#BBD0DD',
    fontSize: 10,
    marginLeft: 4,
    fontWeight: '700',
  },


  /* ================= SCHEDULE ================= */

  messageBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  scheduleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DDF2FC',
    borderRadius: 11,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  scheduleIcon: {
    width: 12,
    height: 12,
    marginRight: 4,
  },

  scheduleText: {
    color: '#22627C',
    fontSize: 9,
    fontWeight: '700',
  },


  /* ================= ACTIVE ================= */

  activeStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    marginBottom: 23,
  },

  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#008B82',
    marginRight: 6,
  },

  activeStatusText: {
    color: '#5E686F',
    fontSize: 12,
    fontWeight: '600',
  },


  /* ================= QUICK ACTION ================= */

  quickActionSection: {
    marginTop: 0,
    marginBottom: 9,
  },

  quickHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 1,
  },

  quickTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  quickTitleIcon: {
    width: 18,
    height: 18,
    marginRight: 5,
  },

  quickTitle: {
    color: '#52606A',
    fontSize: 12,
    fontWeight: '800',
  },

  templateText: {
    color: '#2C6B8D',
    fontSize: 11,
    fontWeight: '700',
  },

  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  quickAction: {
    width: '49%',
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
  },

  quickActionIcon: {
    width: 21,
    height: 21,
    marginRight: 7,
  },

  quickActionText: {
    flex: 1,
    color: '#2A526B',
    fontSize: 11.5,
    fontWeight: '600',
  },


  /* ================= INPUT ================= */

  inputArea: {
    height: 74,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEF1F4',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  attachmentButton: {
    width: 44,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },

  attachmentIcon: {
    width: 25,
    height: 25,
  },

  messageInput: {
    flex: 1,
    height: 50,
    backgroundColor: '#EDF4FA',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 0,
    color: '#203A4C',
    fontSize: 14,
    marginHorizontal: 5,
  },

  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#073852',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },

  sendIcon: {
    width: 24,
    height: 24,
  },

});

export default ChatDetailScreen;