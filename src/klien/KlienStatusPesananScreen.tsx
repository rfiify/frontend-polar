import React, { useState } from 'react';
import {
  Alert,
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

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/pesanan/iconBack.png'),
  clockRed: require('../assets/klien/pesanan/iconClockRed.png'),
  shieldEscrow: require('../assets/klien/pesanan/iconShieldEscrow.png'),
  verifiedCheck: require('../assets/klien/pesanan/iconVerifiedCheck.png'),
  chatBubble: require('../assets/klien/pesanan/iconChat.png'),
};

const COLORS = {
  navyDeep: '#0B283C',
  blue: '#1E6E9E',
  blueSoft: '#EEF6FC',
  blueBoxBorder: '#CBE3F5',
  blueBadgeBg: '#C5E6FC',
  blueBadgeText: '#1A5E88',
  redBadgeBg: '#FCDCDC',
  redBadgeText: '#DC2626',
  tealDot: '#0F6B5B',
  lockPillBg: '#A5F3FC',
  lockPillText: '#0E7490',
  chatBoxBg: '#F1F5F9',
  chatBoxBorder: '#E2E8F0',
  selfBubbleBg: '#CFFAFE',
  selfBubbleBorder: '#99F6E4',
  fileBoxBg: '#EFF6FC',
  fileIconBg: '#BFDBFE',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  border: '#E2E8F0',
};

type ChatMessage = {
  id: string;
  sender: string;
  time: string;
  text: string;
  isSelf?: boolean;
};

const DEFAULT_DATA = {
  orderId: '#ESC-PRJ-2048',
  statusBadge: 'Sedang Dikerjakan',
  deadlineBadge: '2 hari lagi',
  projectTitle: 'Desain UI/UX Mobile',
  escrowText: 'Dana terproteksi aman di Escrow Polinela',
  freelancerName: 'Bagus Pratama',
  freelancerInitials: 'BP',
  freelancerMajor: 'D4 TRPL Smt 7 Polinela',
  initialMessages: [
    {
      id: 'msg-1',
      sender: 'Bagus Pratama',
      time: '10:15',
      text: 'Halo Kak, kesepakatan desain UI/UX sudah sesuai ya. Ini progres terbaru saya kirimkan di bawah.',
      isSelf: false,
    },
    {
      id: 'msg-2',
      sender: 'Kamu',
      time: '10:18',
      text: 'Siap Bagus, saya cek dulu file hasil kerjanya ya.',
      isSelf: true,
    },
  ] as ChatMessage[],
  deliverable: {
    fileName: 'Final_UI_POLAR_Mobil',
    meta: '14.8 MB • Dikirim Hari ini, 1...',
  },
};

export default function KlienStatusPesananScreen({ navigation, route }: any) {
  const params = route?.params || {};
  const orderId = params.orderId || DEFAULT_DATA.orderId;
  const projectTitle = params.projectTitle || DEFAULT_DATA.projectTitle;
  const freelancerName = params.freelancerName || DEFAULT_DATA.freelancerName;
  const freelancerMajor = params.freelancerMajor || DEFAULT_DATA.freelancerMajor;

  const [messages, setMessages] = useState<ChatMessage[]>(
    DEFAULT_DATA.initialMessages,
  );
  const [draftMessage, setDraftMessage] = useState('');
  const [statusBadge, setStatusBadge] = useState(DEFAULT_DATA.statusBadge);

  const formatNowTime = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  };

  const handleSendMessage = () => {
    const trimmed = draftMessage.trim();
    if (!trimmed) return;

    setMessages(prev => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: 'Kamu',
        time: formatNowTime(),
        text: trimmed,
        isSelf: true,
      },
    ]);
    setDraftMessage('');
  };

  const handleOpenChat = () => {
    navigation?.navigate?.('KlienChat', {
      orderId,
      freelancerName,
      projectTitle,
    });
  };

  const handleDownloadDeliverable = () => {
    Alert.alert(
      'Unduh Hasil Pekerjaan',
      `Mengunduh ${DEFAULT_DATA.deliverable.fileName}...`,
    );
  };

  const handleRequestRevision = () => {
    navigation?.navigate?.('KlienAjukanRevisiScreen', {
      orderId,
      projectTitle,
      freelancerName,
      freelancerMajor,
    });
  };

  const handleApproveDeliverable = () => {
    setStatusBadge('Disetujui');
    navigation?.navigate?.('KlienBeriUlasan', {
      orderId,
      projectTitle,
      freelancerName,
      freelancerMajor,
    });
  };

  const handleOpenMediation = () => {
    navigation?.navigate?.('KlienProfil', {
      orderId,
      section: 'mediasi',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.backBtn}
          onPress={() => navigation?.goBack?.()}>
          <Image
            source={ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Status Pesanan</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}>
          {/* Card 1: Status & Escrow */}
          <View style={styles.card}>
            <View style={styles.summaryTopRow}>
              <View style={styles.processPill}>
                <View style={styles.processDot} />
                <Text style={styles.processPillText}>{statusBadge}</Text>
              </View>

              <View style={styles.deadlinePill}>
                <Image
                  source={ASSETS.clockRed}
                  style={styles.deadlinePillIcon}
                  resizeMode="contain"
                />
                <Text style={styles.deadlinePillText}>
                  {DEFAULT_DATA.deadlineBadge}
                </Text>
              </View>
            </View>

            <Text style={styles.projectTitleText}>{projectTitle}</Text>

            <View style={styles.cardDivider} />

            <View style={styles.escrowRow}>
              <Image
                source={ASSETS.shieldEscrow}
                style={styles.escrowIcon}
                resizeMode="contain"
              />
              <Text style={styles.escrowText}>{DEFAULT_DATA.escrowText}</Text>
            </View>
          </View>

          {/* Card 2: Assignee Info */}
          <View style={styles.card}>
            <View style={styles.assigneeRow}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarInitials}>
                  {DEFAULT_DATA.freelancerInitials}
                </Text>
              </View>

              <View style={styles.assigneeInfo}>
                <View style={styles.assigneeNameRow}>
                  <Text numberOfLines={1} style={styles.assigneeNameText}>
                    {freelancerName}
                  </Text>
                  <Image
                    source={ASSETS.verifiedCheck}
                    style={styles.verifiedIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text numberOfLines={1} style={styles.assigneeMajorText}>
                  {freelancerMajor}
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.smallChatBtn}
                onPress={handleOpenChat}>
                <Image
                  source={ASSETS.chatBubble}
                  style={styles.smallChatIcon}
                  resizeMode="contain"
                />
                <Text style={styles.smallChatText}>Chat</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Card 3: Ruang Diskusi & Negosiasi */}
          <View style={styles.card}>
            <View style={styles.discussionHeaderRow}>
              <Text style={styles.discussionTitle}>
                {'Ruang Diskusi &\nNegosiasi'}
              </Text>
              <View style={styles.lockedPill}>
                <Text style={styles.lockedPillText}>Negosiasi Terkunci</Text>
              </View>
            </View>

            <View style={styles.chatContainerBox}>
              {messages.map(msg => (
                <View
                  key={msg.id}
                  style={[
                    styles.bubbleBase,
                    msg.isSelf ? styles.bubbleSelf : styles.bubbleOther,
                  ]}>
                  <View style={styles.bubbleMetaRow}>
                    <Text
                      style={[
                        styles.bubbleSender,
                        msg.isSelf && styles.bubbleSenderSelf,
                      ]}>
                      {msg.sender}
                    </Text>
                    <Text style={styles.bubbleTime}>{msg.time}</Text>
                  </View>
                  <Text style={styles.bubbleText}>{msg.text}</Text>
                </View>
              ))}
            </View>

            <View style={styles.inputRow}>
              <TextInput
                value={draftMessage}
                onChangeText={setDraftMessage}
                placeholder="Tulis pesan atau catatan..."
                placeholderTextColor={COLORS.textMuted}
                style={styles.messageInput}
                returnKeyType="send"
                onSubmitEditing={handleSendMessage}
              />
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.sendBtn}
                onPress={handleSendMessage}>
                <Text style={styles.sendBtnGlyph}>➤</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Card 4: Kiriman Hasil Pekerjaan */}
          <View style={styles.card}>
            <Text style={styles.deliverableHeading}>
              Kiriman Hasil Pekerjaan
            </Text>
            <Text style={styles.deliverableSubheading}>
              File deliverable yang diunggah oleh mahasiswa.
            </Text>

            <View style={styles.deliverableCard}>
              <View style={styles.fileIconSquare}>
                <Text style={styles.fileIconGlyph}>📄</Text>
              </View>

              <View style={styles.fileTextCol}>
                <Text numberOfLines={1} style={styles.fileNameText}>
                  {DEFAULT_DATA.deliverable.fileName}
                </Text>
                <Text numberOfLines={1} style={styles.fileMetaText}>
                  {DEFAULT_DATA.deliverable.meta}
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.downloadBtn}
                onPress={handleDownloadDeliverable}>
                <Text style={styles.downloadBtnText}>↓ Unduh</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Sticky Action Area */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomActionRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.revisionButton}
            onPress={handleRequestRevision}>
            <Text style={styles.revisionButtonText}>Ajukan Revisi</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            style={styles.approveButton}
            onPress={handleApproveDeliverable}>
            <View style={styles.approveCheckCircle}>
              <Text style={styles.approveCheckGlyph}>✓</Text>
            </View>
            <Text style={styles.approveButtonText}>Terima / Setujui</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.mediationLinkBtn}
          onPress={handleOpenMediation}>
          <Text style={styles.mediationLinkText}>
            Butuh Bantuan / Ajukan Mediasi
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  flexOne: {
    flex: 1,
  },

  topBar: {
    paddingTop: Platform.OS === 'android' ? 48 : 24,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textPrimary,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 22,
    gap: 14,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    shadowColor: COLORS.navyDeep,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },

  summaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  processPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 5,
    gap: 6,
  },
  processDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.blueBadgeText,
  },
  processPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  deadlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.redBadgeBg,
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 5,
    gap: 5,
  },
  deadlinePillIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.redBadgeText,
  },
  deadlinePillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.redBadgeText,
  },

  projectTitleText: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  cardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 13,
  },
  escrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  escrowIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.tealDot,
  },
  escrowText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.tealDot,
  },

  assigneeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.4,
  },
  assigneeInfo: {
    flex: 1,
  },
  assigneeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  assigneeNameText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    flexShrink: 1,
  },
  verifiedIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.blue,
  },
  assigneeMajorText: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  smallChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueSoft,
    borderWidth: 1,
    borderColor: COLORS.blueBoxBorder,
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  smallChatIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.navyDeep,
  },
  smallChatText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },

  discussionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  discussionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  lockedPill: {
    backgroundColor: COLORS.lockPillBg,
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  lockedPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.lockPillText,
  },

  chatContainerBox: {
    backgroundColor: COLORS.chatBoxBg,
    borderWidth: 1,
    borderColor: COLORS.chatBoxBorder,
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  bubbleBase: {
    maxWidth: '86%',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
  },
  bubbleOther: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
  },
  bubbleSelf: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.selfBubbleBg,
    borderColor: COLORS.selfBubbleBorder,
  },
  bubbleMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 4,
  },
  bubbleSender: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  bubbleSenderSelf: {
    color: COLORS.tealDot,
  },
  bubbleTime: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  bubbleText: {
    fontSize: 13,
    lineHeight: 18.5,
    color: COLORS.textPrimary,
  },

  inputRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  messageInput: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.chatBoxBg,
    borderWidth: 1,
    borderColor: COLORS.chatBoxBorder,
    paddingHorizontal: 14,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnGlyph: {
    fontSize: 15,
    color: COLORS.white,
  },

  deliverableHeading: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  deliverableSubheading: {
    marginTop: 3,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  deliverableCard: {
    backgroundColor: COLORS.fileBoxBg,
    borderWidth: 1,
    borderColor: COLORS.blueBoxBorder,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fileIconSquare: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.fileIconBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileIconGlyph: {
    fontSize: 18,
  },
  fileTextCol: {
    flex: 1,
  },
  fileNameText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  fileMetaText: {
    marginTop: 2,
    fontSize: 11.5,
    color: COLORS.textSecondary,
  },
  downloadBtn: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  downloadBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 20 : 14,
  },
  bottomActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  revisionButton: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  revisionButtonText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  approveButton: {
    flex: 1.25,
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  approveCheckCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  approveCheckGlyph: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 12,
  },
  approveButtonText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  mediationLinkBtn: {
    marginTop: 10,
    alignItems: 'center',
    paddingVertical: 2,
  },
  mediationLinkText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});