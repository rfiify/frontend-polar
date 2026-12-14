import React, { useState } from 'react';
import {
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
  Alert,
} from 'react-native';

export const DETAIL_CHAT_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  myAvatar: require('../assets/kandidat/profile-rayhan.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  chevronRight: require('../assets/Mahasiswa/chevron-right.png'),
  doubleCheck: require('../assets/Mahasiswa/double-check.png'),
  attachment: require('../assets/Mahasiswa/attachment.png'),
  smile: require('../assets/Mahasiswa/smile.png'),
  send: require('../assets/Mahasiswa/send.png'),
} satisfies Record<string, ImageSourcePropType>;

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

  // Menangkap seluruh data profil dari PesanMahasiswaScreen / MulaiChatMahasiswaScreen
  const chatTitle = route?.params?.title || 'HRD Telkom Witel Lampu';
  const chatSubtitle =
    route?.params?.subtitle || 'Bpk. Dimas Ardiansyah • Mitra Magang\nMBKM';
  const avatarImage = route?.params?.avatarImage;
  const avatarIcon = route?.params?.avatarIcon;
  const avatarText = route?.params?.avatarText || 'TLK';
  const avatarBg = route?.params?.avatarBg || '#06263D';
  const avatarTextColor = route?.params?.avatarTextColor || '#FFFFFF';
  const isOnline = route?.params?.isOnline ?? true;
  const verifiedType = route?.params?.verifiedType ?? 'badge';

  const myAvatarSource: ImageSourcePropType | null =
    route?.params?.myAvatarImage || null;
  const myInitials = route?.params?.myInitials || 'MR';

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    setExtraMessages(prev => [
      ...prev,
      {
        id: String(Date.now()),
        text: trimmed,
        time: `${hours}.${minutes} WIB`,
      },
    ]);
    setInputText('');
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

  // Helper render avatar kecil di sebelah kanan bubble pesan keluar
  const renderOutgoingSmallAvatar = () => (
    <View style={styles.smallAvatarRight}>
      {myAvatarSource ? (
        <Image
          source={myAvatarSource}
          style={styles.smallAvatarImage}
          resizeMode="cover"
        />
      ) : (
        <Text style={styles.smallAvatarRightText}>{myInitials}</Text>
      )}
    </View>
  );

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
            source={DETAIL_CHAT_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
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
                  source={DETAIL_CHAT_ASSETS.checkbox}
                  style={styles.verifiedAssetCheck}
                  resizeMode="contain"
                />
              </View>
            )}
            {verifiedType === 'grad' && (
              <Image
                source={DETAIL_CHAT_ASSETS.chevronRight}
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
                di PT Telkom Witel Lampung.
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
                Selamat siang Bpk. Dimas. Terima kasih banyak atas kesempatannya!
                Saya sangat antusias untuk mengikuti tahap selanjutnya. Jadwal
                Kamis, 20 Februari 2025 pukul 10:00 WIB sangat cocok untuk saya.
              </Text>
            </View>
            <View style={styles.outgoingTimeRow}>
              <Text style={styles.outgoingTime}>14:28 WIB</Text>
              <Image
                source={DETAIL_CHAT_ASSETS.doubleCheck}
                style={styles.doubleCheckAsset}
                resizeMode="contain"
              />
            </View>
          </View>

          {renderOutgoingSmallAvatar()}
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
                source={DETAIL_CHAT_ASSETS.doubleCheck}
                style={styles.doubleCheckAsset}
                resizeMode="contain"
              />
            </View>
          </View>

          {renderOutgoingSmallAvatar()}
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
                  source={DETAIL_CHAT_ASSETS.doubleCheck}
                  style={styles.doubleCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            {renderOutgoingSmallAvatar()}
          </View>
        ))}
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
            source={DETAIL_CHAT_ASSETS.attachment}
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
              source={DETAIL_CHAT_ASSETS.smile}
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
            source={DETAIL_CHAT_ASSETS.send}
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
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarAssetIcon: {
    width: 21,
    height: 21,
  },
  avatarCircleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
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
  titleVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
    flexShrink: 1,
  },
  verifiedBadge: {
    width: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: '#286184',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedAssetCheck: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  gradAssetIcon: {
    width: 15,
    height: 15,
    tintColor: '#06263D',
  },
  headerSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 17,
  },

  // CHAT SCROLL AREA
  chatScrollContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 24,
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

  // INCOMING MESSAGE (LEFT)
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 9,
  },
  smallAvatarLeft: {
    width: 30,
    height: 30,
    borderRadius: 15,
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
    width: 15,
    height: 15,
  },
  smallAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
  },
  incomingCol: {
    maxWidth: '80%',
  },
  incomingBubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderTopLeftRadius: 6,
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
  incomingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: '#1E293B',
    lineHeight: 22,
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
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 6,
    marginLeft: 2,
  },

  // OUTGOING MESSAGE (RIGHT)
  outgoingRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 9,
  },
  outgoingCol: {
    maxWidth: '80%',
    alignItems: 'flex-end',
  },
  outgoingBubble: {
    backgroundColor: '#06263D',
    borderRadius: 20,
    borderTopRightRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#06263D',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },
  outgoingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 22,
  },
  outgoingTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
    marginRight: 2,
  },
  outgoingTime: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  doubleCheckAsset: {
    width: 14,
    height: 14,
    tintColor: '#286184',
  },
  smallAvatarRight: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1E6B94',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: 2,
  },
  smallAvatarRightText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    color: '#FFFFFF',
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
    gap: 9,
  },
  attachButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#64748B',
  },
  inputPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 15,
    height: 46,
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#0F172A',
    paddingVertical: 0,
  },
  emojiAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#94A3B8',
    marginLeft: 6,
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