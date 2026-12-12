import React, { useState, useRef } from 'react';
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

type Props = {
  navigation?: any;
  route?: any;
};

type HelpdeskMessage = {
  id: string;
  sender: 'cs' | 'me';
  csName?: string;
  csRole?: string;
  textParts: { text: string; bold?: boolean }[];
  time: string;
};

export default function LiveChatHelpdeskMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const initialTopic: string =
    route?.params?.topic || 'Kendala Pencairan Honor';
  const scrollViewRef = useRef<ScrollView>(null);

  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<HelpdeskMessage[]>([
    {
      id: '1',
      sender: 'cs',
      csName: 'Maya',
      csRole: 'CS POLAR',
      textParts: [
        { text: 'Halo ' },
        { text: 'Rayhan Pratama', bold: true },
        {
          text: ' (NPM 21753024)! Selamat datang di Layanan Bantuan Mahasiswa POLAR. Ada yang bisa kami bantu terkait pesanan, pencairan honor, atau portofolio Anda hari ini?',
        },
      ],
      time: '10:14 WIB',
    },
    {
      id: '2',
      sender: 'me',
      textParts: [
        {
          text: 'Halo Mbak Maya, saya ingin menanyakan status pencairan honor Proyek IoT Smart Greenhouse dari Teaching Factory. Pada halaman riwayat statusnya "Sedang Diverifikasi Bank", kira-kira estimasi masuk ke rekening BCA saya kapan ya?',
        },
      ],
      time: '10:15 WIB',
    },
    {
      id: '3',
      sender: 'cs',
      csName: 'Maya',
      csRole: 'CS POLAR',
      textParts: [
        {
          text: 'Baik Rayhan, terima kasih atas informasinya. Setelah kami cek pada sistem Escrow POLAR, berkas laporan dan SPJ Anda sudah disetujui Dosen Pembimbing per kemarin sore.',
        },
      ],
      time: '10:16 WIB',
    },
  ]);

  const handleSendMessage = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    setMessages(prev => [
      ...prev,
      {
        id: String(Date.now()),
        sender: 'me',
        textParts: [{ text: trimmed }],
        time: `${hours}:${minutes} WIB`,
      },
    ]);
    setInputText('');

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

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

        <View style={styles.headerMetaCol}>
          <Text style={styles.topHeaderTitle}>
            Helpdesk & Bantuan Mahasiswa
          </Text>
          <View style={styles.onlineStatusRow}>
            <View style={styles.onlineGreenDot} />
            <Text style={styles.onlineStatusText}>
              Online • Layanan Resmi Polinela
            </Text>
          </View>
        </View>
      </View>

      {/* Topic Pill Bar */}
      <View style={styles.topicBannerRow}>
        <View style={styles.topicNavyPill}>
          <Image
            source={require('../assets/Mahasiswa/wallet.png')}
            style={styles.topicPillAsset}
            resizeMode="contain"
          />
          <Text style={styles.topicPillText}>{initialTopic}</Text>
        </View>
      </View>

      {/* Chat Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.chatScrollView}
        contentContainerStyle={styles.chatScrollContent}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          scrollViewRef.current?.scrollToEnd({ animated: false })
        }>
        <View style={styles.datePillCenter}>
          <View style={styles.datePillBox}>
            <Text style={styles.datePillText}>Hari ini, 24 Oktober 2024</Text>
          </View>
        </View>

        <View style={styles.privacyNoticeRow}>
          <Image
            source={require('../assets/Mahasiswa/lock.png')}
            style={styles.privacyLockAsset}
            resizeMode="contain"
          />
          <Text style={styles.privacyNoticeText}>
            Layanan Bantuan Resmi POLAR Polinela dilindungi privasi data
            mahasiswa
          </Text>
        </View>

        {messages.map(msg => {
          if (msg.sender === 'cs') {
            return (
              <View key={msg.id} style={styles.csMessageRow}>
                <View style={styles.csAvatarWrapper}>
                  <View style={styles.csAvatarCircle}>
                    <Image
                      source={require('../assets/Mahasiswa/user-badge.png')}
                      style={styles.csAvatarAsset}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={styles.csOnlineDot} />
                </View>

                <View style={styles.csBubbleCol}>
                  <View style={styles.csHeaderLine}>
                    <Text style={styles.csNameBold}>{msg.csName}</Text>
                    <View style={styles.csRoleBadge}>
                      <Text style={styles.csRoleText}>{msg.csRole}</Text>
                    </View>
                  </View>

                  <View style={styles.csBubbleCard}>
                    <Text style={styles.csBubbleText}>
                      {msg.textParts.map((part, idx) => (
                        <Text
                          key={idx}
                          style={part.bold ? styles.csTextBold : undefined}>
                          {part.text}
                        </Text>
                      ))}
                    </Text>
                    <Text style={styles.csTimeRight}>{msg.time}</Text>
                  </View>
                </View>
              </View>
            );
          }

          return (
            <View key={msg.id} style={styles.myMessageBlock}>
              <View style={styles.myNavyBubble}>
                <Text style={styles.myBubbleText}>
                  {msg.textParts.map((part, idx) => (
                    <Text key={idx}>{part.text}</Text>
                  ))}
                </Text>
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
        })}
      </ScrollView>

      {/* Bottom Input Bar */}
      <View style={styles.inputBarContainer}>
        <TouchableOpacity
          style={styles.attachSquareBtn}
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert(
              'Lampirkan Bukti',
              'Unggah tangkapan layar transaksi atau dokumen pendukung.',
            )
          }>
          <Image
            source={require('../assets/Mahasiswa/attachment.png')}
            style={styles.attachAsset}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={styles.textInputBox}>
          <TextInput
            style={styles.chatTextInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Tulis pesan atau pertanya..."
            placeholderTextColor="#94A3B8"
            multiline
          />
          <TouchableOpacity
            style={styles.templateLinesBtn}
            activeOpacity={0.75}
            onPress={() =>
              Alert.alert(
                'Template Pertanyaan',
                'Pilih pertanyaan cepat seputar pencairan honor atau verifikasi akun.',
              )
            }>
            <Text style={styles.menuLinesIcon}>≡</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.sendSquareNavyBtn}
          activeOpacity={0.85}
          onPress={handleSendMessage}>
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
    backgroundColor: '#F6F9FC',
  },
  chatScrollView: {
    flex: 1,
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E4EBF2',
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
  headerMetaCol: {
    flex: 1,
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
    marginBottom: 2,
  },
  onlineStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  onlineGreenDot: {
    width: 7.5,
    height: 7.5,
    borderRadius: 3.75,
    backgroundColor: '#10B981',
  },
  onlineStatusText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#475569',
  },

  topicBannerRow: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    flexDirection: 'row',
  },
  topicNavyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#06263D',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  topicPillAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  topicPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  chatScrollContent: {
    padding: 16,
    paddingBottom: 26,
  },
  datePillCenter: {
    alignItems: 'center',
    marginBottom: 11,
  },
  datePillBox: {
    backgroundColor: '#E6EFF8',
    paddingHorizontal: 13,
    paddingVertical: 5,
    borderRadius: 12,
  },
  datePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#334155',
  },

  privacyNoticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4EBF2',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 9,
    gap: 8,
    marginBottom: 18,
  },
  privacyLockAsset: {
    width: 13,
    height: 13,
    tintColor: '#0284C7',
  },
  privacyNoticeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0284C7',
    lineHeight: 16,
    flexShrink: 1,
  },

  csMessageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 16,
  },
  csAvatarWrapper: {
    width: 36,
    height: 36,
    position: 'relative',
    marginTop: 2,
  },
  csAvatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  csAvatarAsset: {
    width: 17,
    height: 17,
    tintColor: '#06263D',
  },
  csOnlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  csBubbleCol: {
    flex: 1,
  },
  csHeaderLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 6,
  },
  csNameBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },
  csRoleBadge: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 7,
  },
  csRoleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    fontWeight: '800',
    color: '#0284C7',
  },
  csBubbleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderTopLeftRadius: 5,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 14,
    maxWidth: '95%',
  },
  csBubbleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#1E293B',
    lineHeight: 20,
  },
  csTextBold: {
    fontFamily: 'Inter-Bold',
    fontWeight: '700',
    color: '#0F172A',
  },
  csTimeRight: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#94A3B8',
    textAlign: 'right',
    marginTop: 7,
  },

  myMessageBlock: {
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  myNavyBubble: {
    backgroundColor: '#06263D',
    borderRadius: 18,
    borderTopRightRadius: 5,
    padding: 14,
    maxWidth: '87%',
  },
  myBubbleText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#FFFFFF',
    lineHeight: 20,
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
    fontSize: 10.5,
    color: '#CBD5E1',
  },
  readTickAsset: {
    width: 12,
    height: 12,
    tintColor: '#38BDF8',
  },

  inputBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEF2F6',
    gap: 9,
  },
  attachSquareBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EBF2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachAsset: {
    width: 18,
    height: 18,
    tintColor: '#06263D',
  },
  textInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 8,
    minHeight: 44,
    maxHeight: 98,
    gap: 8,
  },
  chatTextInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#0F172A',
    padding: 0,
  },
  templateLinesBtn: {
    padding: 2,
  },
  menuLinesIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    color: '#06263D',
  },
  sendSquareNavyBtn: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
});