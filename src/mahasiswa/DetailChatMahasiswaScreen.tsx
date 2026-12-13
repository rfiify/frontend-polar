import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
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

type Props = {
  navigation?: any;
  route?: any;
};

type ExtraMessage = {
  id: string;
  text: string;
  time: string;
};

export default function DetailChatMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [inputText, setInputText] = useState('');
  const [extraMessages, setExtraMessages] = useState<ExtraMessage[]>([]);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  const conversationId = route?.params?.conversationId
    ? String(route.params.conversationId)
    : null;
  const [messages, setMessages] = useState<any[]>([]);

  // Menangkap seluruh data profil dari PesanMahasiswaScreen / MulaiChatMahasiswaScreen
  const chatTitle = route?.params?.title || 'HRD Telkom Witel Lampu';
  const chatSubtitle =
    route?.params?.subtitle || 'Bpk. Dimas Ardiansyah • Mitra Magang\nMBKM';
  const avatarImage = route?.params?.avatarImage;
  const avatarIcon = route?.params?.avatarIcon;
  const avatarText = route?.params?.avatarText || 'TLK';
  const avatarBg = route?.params?.avatarBg || '#05263B';
  const avatarTextColor = route?.params?.avatarTextColor || '#FFFFFF';
  const isOnline = route?.params?.isOnline ?? true;
  const verifiedType = route?.params?.verifiedType ?? 'badge';

  const myAvatarSource = require('../assets/kandidat/profile-rayhan.png');

  useEffect(() => {
    if (!conversationId) return;
    let active = true;
    const load = async () => {
      try {
        const result = await chatApi.messages(conversationId);
        if (active) setMessages(result.data as any[]);
        await chatApi.markRead(conversationId);
      } catch (error) {
        if (active)
          Alert.alert(
            'Chat',
            error instanceof Error ? error.message : 'Gagal memuat pesan.',
          );
      }
    };
    load();
    const interval = setInterval(load, 3000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [conversationId]);

  useEffect(() => {
    profileApi.getAccount()
      .then(result => setCurrentUserId(Number((result.data as any)?.id || 0) || null))
      .catch(() => setCurrentUserId(null));
  }, []);

  const handleSend = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    if (!conversationId) {
      Alert.alert('Chat', 'Percakapan database belum tersedia untuk kontak ini.');
      return;
    }

    try {
      const result = await chatApi.send(conversationId, { message: trimmed });
      setMessages(prev =>
        prev.some(item => item.id === result.data.id)
          ? prev
          : [...prev, result.data],
      );
      setInputText('');
    } catch (error) {
      Alert.alert('Pesan Gagal', error instanceof Error ? error.message : 'Pesan gagal dikirim.');
    }
  };

  // Helper render avatar kecil di sebelah kiri bubble pesan masuk
  const renderIncomingSmallAvatar = () => (
    <View style={[styles.smallAvatarLeft, { backgroundColor: avatarBg }]}>
      {avatarImage ? (
        <Image
          source={avatarImage}
          style={styles.smallAvatarImage}
          resizeMode="cover"
        />
      ) : avatarIcon ? (
        <Image
          source={avatarIcon}
          style={[styles.smallAvatarAssetIcon, { tintColor: avatarTextColor }]}
          resizeMode="contain"
        />
      ) : (
        <Text style={[styles.smallAvatarText, { color: avatarTextColor }]}>
          {avatarText}
        </Text>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header Bar */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        {/* Foto Profil Terbawa + Dot Online */}
        <View style={styles.avatarContainer}>
          <View style={[styles.avatarCircle, { backgroundColor: avatarBg }]}>
            {avatarImage ? (
              <Image
                source={avatarImage}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            ) : avatarIcon ? (
              <Image
                source={avatarIcon}
                style={[styles.avatarAssetIcon, { tintColor: avatarTextColor }]}
                resizeMode="contain"
              />
            ) : (
              <Text
                style={[styles.avatarCircleText, { color: avatarTextColor }]}>
                {avatarText}
              </Text>
            )}
          </View>
          {isOnline && <View style={styles.onlineDot} />}
        </View>

        {/* Nama & Jabatan Kontak */}
        <View style={styles.headerMeta}>
          <View style={styles.titleVerifiedRow}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {chatTitle}
            </Text>
            {verifiedType === 'badge' && (
              <View style={styles.verifiedBadge}>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.verifiedAssetCheck}
                  resizeMode="contain"
                />
              </View>
            )}
            {verifiedType === 'grad' && (
              <Image
                source={require('../assets/Mahasiswa/chevron-right.png')}
                style={styles.gradAssetIcon}
                resizeMode="contain"
              />
            )}
          </View>
          <Text style={styles.headerSubtitle} numberOfLines={2}>
            {chatSubtitle}
          </Text>
        </View>
      </View>

      {/* Area Chat */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.chatScrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Divider Waktu: Hari Ini • 14:15 WIB */}
        <View style={styles.datePillWrapper}>
          <View style={styles.datePill}>
            <Text style={styles.datePillText}>Hari Ini • 14:15 WIB</Text>
          </View>
        </View>

        {/* Pesan 1 */}
        <View style={styles.incomingRow}>
          {renderIncomingSmallAvatar()}

          <View style={styles.incomingCol}>
            <View style={styles.incomingBubble}>
              <Text style={styles.incomingText}>
                Halo Rayhan, selamat siang. Terima kasih sudah mengajukan
                lamaran untuk posisi{' '}
                <Text style={styles.boldText}>
                  Frontend Web Developer Intern
                </Text>{' '}
                di {chatTitle}.
              </Text>
            </View>
            <Text style={styles.incomingTime}>14:15 WIB</Text>
          </View>
        </View>

        {/* Pesan 2 */}
        <View style={styles.incomingRow}>
          {renderIncomingSmallAvatar()}

          <View style={styles.incomingCol}>
            <View style={styles.incomingBubble}>
              <Text style={styles.incomingText}>
                Kami sudah meninjau berkas portofolio kamu di POLAR, terutama
                proyek{' '}
                <Text style={styles.blueLinkText}>
                  Web Portal Alumni Polinela
                </Text>{' '}
                dan <Text style={styles.blueLinkText}>IoT Dashboard</Text>.
                Sangat sesuai dengan tech stack kami (
                <Text style={styles.boldText}>Next.js & Tailwind CSS</Text>).
              </Text>
            </View>
            <Text style={styles.incomingTime}>14:18 WIB</Text>
          </View>
        </View>

        {/* Pesan 3: Rayhan */}
        <View style={styles.outgoingRow}>
          <View style={styles.outgoingCol}>
            <View style={styles.outgoingBubble}>
              <Text style={styles.outgoingText}>
                Selamat siang. Terima kasih banyak atas kesempatannya! Saya
                sangat antusias untuk mengikuti tahap selanjutnya. Jadwal
                Kamis, 20 Februari 2025 pukul 10:00 WIB sangat cocok untuk saya.
              </Text>
            </View>
            <View style={styles.outgoingTimeRow}>
              <Text style={styles.outgoingTime}>14:28 WIB</Text>
              <Image
                source={require('../assets/Mahasiswa/double-check.png')}
                style={styles.doubleCheckAsset}
                resizeMode="contain"
              />
            </View>
          </View>

          <Image
            source={myAvatarSource}
            style={styles.smallAvatarRight}
            resizeMode="cover"
          />
        </View>

        {/* Pesan 4 */}
        <View style={styles.incomingRow}>
          {renderIncomingSmallAvatar()}

          <View style={styles.incomingCol}>
            <View style={styles.incomingBubble}>
              <Text style={styles.incomingText}>
                Halo Rayhan, berkas konfirmasi kamu sudah kami terima. Silakan
                persiapkan lingkungan coding lokal dan repositori GitHub yang
                relevan ya. Semangat!
              </Text>
            </View>
            <Text style={styles.incomingTime}>14:45 WIB</Text>
          </View>
        </View>

        {/* Pesan 5: Rayhan */}
        <View style={styles.outgoingRow}>
          <View style={styles.outgoingCol}>
            <View style={styles.outgoingBubble}>
              <Text style={styles.outgoingText}>Siap, terima kasih! 👍</Text>
            </View>
            <View style={styles.outgoingTimeRow}>
              <Text style={styles.outgoingTime}>22.48 WIB</Text>
              <Image
                source={require('../assets/Mahasiswa/checkbox.png')}
                style={styles.singleCheckAsset}
                resizeMode="contain"
              />
            </View>
          </View>

          <Image
            source={myAvatarSource}
            style={styles.smallAvatarRight}
            resizeMode="cover"
          />
        </View>

        {/* Pesan Baru yang Dikirim User */}
        {extraMessages.map(msg => (
          <View key={msg.id} style={styles.outgoingRow}>
            <View style={styles.outgoingCol}>
              <View style={styles.outgoingBubble}>
                <Text style={styles.outgoingText}>{msg.text}</Text>
              </View>
              <View style={styles.outgoingTimeRow}>
                <Text style={styles.outgoingTime}>{msg.time}</Text>
                <Image
                  source={require('../assets/Mahasiswa/checkbox.png')}
                  style={styles.singleCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Image
              source={myAvatarSource}
              style={styles.smallAvatarRight}
              resizeMode="cover"
            />
          </View>
        ))}

        {/* Pesan dari Database */}
        {messages.map(msg => {
          const isMine = currentUserId !== null && Number(msg.sender_id) === currentUserId;
          const text = String(msg.message || msg.text || '');
          const time = msg.sent_at ? new Date(String(msg.sent_at)).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '';
          if (isMine) {
            return (
              <View key={String(msg.id)} style={styles.outgoingRow}>
                <View style={styles.outgoingCol}>
                  <View style={styles.outgoingBubble}><Text style={styles.outgoingText}>{text}</Text></View>
                  {time ? <View style={styles.outgoingTimeRow}><Text style={styles.outgoingTime}>{time}</Text></View> : null}
                </View>
              </View>
            );
          }
          return (
            <View key={String(msg.id)} style={styles.incomingRow}>
              {renderIncomingSmallAvatar()}
              <View style={styles.incomingCol}>
                <View style={styles.incomingBubble}><Text style={styles.incomingText}>{text}</Text></View>
                {time ? <Text style={styles.incomingTime}>{time}</Text> : null}
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Input Bar Bawah */}
      <View style={styles.inputBar}>
        <TouchableOpacity
          style={styles.attachButton}
          activeOpacity={0.75}
          onPress={() =>
            Alert.alert('Lampirkan File', 'Pilih dokumen atau gambar.')
          }>
          <Image
            source={require('../assets/Mahasiswa/attachment.png')}
            style={styles.attachAssetIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={styles.inputPill}>
          <TextInput
            style={styles.textInput}
            placeholder={`Tulis pesan ke ${chatTitle}...`}
            placeholderTextColor="#94A3B8"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity activeOpacity={0.75}>
            <Image
              source={require('../assets/Mahasiswa/smile.png')}
              style={styles.emojiAssetIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.sendCircleButton}
          activeOpacity={0.85}
          onPress={handleSend}>
          <Image
            source={require('../assets/Mahasiswa/send.png')}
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
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 10,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarAssetIcon: {
    width: 20,
    height: 20,
  },
  avatarCircleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#6EE7B7',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  headerMeta: {
    flex: 1,
  },
  titleVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
    flexShrink: 1,
  },
  verifiedBadge: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    borderWidth: 1.5,
    borderColor: '#286184',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedAssetCheck: {
    width: 8.5,
    height: 8.5,
    tintColor: '#286184',
  },
  gradAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#0F2942',
  },
  headerSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 15,
  },

  // CHAT SCROLL AREA
  chatScrollContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 24,
  },
  datePillWrapper: {
    alignItems: 'center',
    marginBottom: 16,
  },
  datePill: {
    backgroundColor: '#E2EDF7',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 12,
  },
  datePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#286184',
  },

  // INCOMING MESSAGE (LEFT)
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 8,
  },
  smallAvatarLeft: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: 2,
  },
  smallAvatarImage: {
    width: '100%',
    height: '100%',
  },
  smallAvatarAssetIcon: {
    width: 14,
    height: 14,
  },
  smallAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
  },
  incomingCol: {
    maxWidth: '78%',
  },
  incomingBubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderTopLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  incomingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#1E293B',
    lineHeight: 19,
  },
  boldText: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },
  blueLinkText: {
    fontFamily: 'Inter-SemiBold',
    color: '#286184',
  },
  incomingTime: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
    marginTop: 4,
    marginLeft: 2,
  },

  // OUTGOING MESSAGE (RIGHT)
  outgoingRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 8,
  },
  outgoingCol: {
    maxWidth: '78%',
    alignItems: 'flex-end',
  },
  outgoingBubble: {
    backgroundColor: '#05263B',
    borderRadius: 16,
    borderTopRightRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  outgoingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#FFFFFF',
    lineHeight: 19,
  },
  outgoingTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
    marginRight: 2,
  },
  outgoingTime: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
  doubleCheckAsset: {
    width: 12,
    height: 12,
    tintColor: '#286184',
  },
  singleCheckAsset: {
    width: 11,
    height: 11,
    tintColor: '#64748B',
  },
  smallAvatarRight: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#CBD5E1',
    marginTop: 2,
  },

  // INPUT BAR BOTTOM
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    gap: 8,
  },
  attachButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#64748B',
  },
  inputPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    height: 44,
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
  emojiAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#94A3B8',
    marginLeft: 6,
  },
  sendCircleButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#05263B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
});