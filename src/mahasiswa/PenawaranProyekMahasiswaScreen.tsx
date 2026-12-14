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

export const PENAWARAN_PROYEK_ASSETS = {
  backArrow: require('../assets/Mahasiswa/penawaranproyek/ic-back.png'),
  store: require('../assets/Mahasiswa/penawaranproyek/store.png'),
  user: require('../assets/Mahasiswa/penawaranproyek/user.png'),
  checkCircle: require('../assets/Mahasiswa/penawaranproyek/check-circle.png'),
  gradCap: require('../assets/Mahasiswa/penawaranproyek/grad-cap.png'),
  sliders: require('../assets/Mahasiswa/penawaranproyek/sliders.png'),
  editNote: require('../assets/Mahasiswa/penawaranproyek/edit-note.png'),
  chatBubble: require('../assets/Mahasiswa/penawaranproyek/chat-bubble.png'),
  send: require('../assets/Mahasiswa/penawaranproyek/send.png'),
  shieldCheck: require('../assets/Mahasiswa/penawaranproyek/shield-check.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

type NegoMessage = {
  id: string;
  sender: 'client' | 'me';
  senderLabel: string;
  time: string;
  text: string;
};

const INITIAL_MESSAGES: NegoMessage[] = [
  {
    id: 'm1',
    sender: 'client',
    senderLabel: 'Hendrawan Prasetyo',
    time: '09:15',
    text: 'Halo Bagus, untuk desain checkout Kopi Krakatau apakah sudah termasuk 2x sesi revisi minor dan file komponen Figma?',
  },
  {
    id: 'm2',
    sender: 'me',
    senderLabel: 'Anda (Bagus Pratama)',
    time: '09:22',
    text: 'Halo Pak Hendrawan. Betul Pak, sudah termasuk 2x revisi minor, prototipe alur checkout, dan dokumentasi komponen Figma yang rapi.',
  },
  {
    id: 'm3',
    sender: 'client',
    senderLabel: 'Hendrawan Prasetyo',
    time: '09:28',
    text: 'Siap, terima kasih penjelasannya. Silakan tinjau ketentuan proyeknya ya.',
  },
];

export default function NegosiasiPenawaranMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const offer = route?.params?.offer;

  const [price, setPrice] = useState<number>(4500000);
  const initialPrice = 4500000;
  const [durationDays, setDurationDays] = useState<string>('14');
  const [scopeSummary, setScopeSummary] = useState<string>(
    'Desain checkout, prototipe interaktif, dan dokumentasi Figma.',
  );
  const [messages, setMessages] = useState<NegoMessage[]>(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState<string>('');
  const [agreedByStudent, setAgreedByStudent] = useState<boolean>(false);

  const clientName = offer?.senderName || 'Hendrawan Prasetyo';
  const projectCode = '#PLN-2024-8841';
  const projectTitle = 'Desain UI/UX Mobile App Kopi Krakatau';
  const orgName = 'UMKM Kopi Krakatau';

  const formatRupiah = (amount: number) =>
    amount.toLocaleString('id-ID');

  const handlePriceTextChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^0-9]/g, '');
    setPrice(digitsOnly ? parseInt(digitsOnly, 10) : 0);
  };

  const adjustPrice = (delta: number) => {
    setPrice(prev => Math.max(0, prev + delta));
  };

  const handleSendProposal = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    setMessages(prev => [
      ...prev,
      {
        id: String(Date.now()),
        sender: 'me',
        senderLabel: 'Anda (Bagus Pratama)',
        time: `${hh}:${mm}`,
        text: `Usulan ketentuan: Rp ${formatRupiah(
          price,
        )} • ${durationDays || '0'} Hari Kerja. Ruang lingkup: ${scopeSummary}`,
      },
    ]);

    Alert.alert(
      'Usulan Dikirim',
      'Perubahan harga, durasi, dan ruang lingkup telah dikirim ke klien.',
    );
  };

  const handleSendChat = () => {
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    setMessages(prev => [
      ...prev,
      {
        id: String(Date.now()),
        sender: 'me',
        senderLabel: 'Anda (Bagus Pratama)',
        time: `${hh}:${mm}`,
        text: trimmed,
      },
    ]);
    setChatInput('');
  };

  const handleApprove = () => {
    setAgreedByStudent(true);

    const activatedProject = {
      id: `proj-active-${Date.now()}`,
      code: projectCode,
      title: projectTitle,
      client: `${clientName} • ${orgName}`,
      statusLabel: 'Sedang Aktif',
      statusType: 'active',
      deadlineText: `Durasi: ${durationDays || '14'} Hari Kerja • Rp ${formatRupiah(
        price,
      )}`,
      price,
      durationDays: durationDays || '14',
      scopeSummary,
      isNewlyActivated: true,
    };

    Alert.alert(
      'Penawaran Disetujui',
      `Anda menyetujui ketentuan proyek sebesar Rp ${formatRupiah(
        price,
      )}. Klien kini dapat melanjutkan pembayaran via Escrow Midtrans.`,
      [
        {
          text: 'Oke',
          onPress: () =>
            navigation?.navigate('ProyekMahasiswa', {
              activatedProject,
              prependToTop: true,
            }),
        },
      ],
      { cancelable: false },
    );
  };

  const handleReject = () => {
    Alert.alert(
      'Tolak Penawaran',
      'Apakah Anda yakin ingin menolak penawaran proyek ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Tolak',
          style: 'destructive',
          onPress: () => navigation?.goBack(),
        },
      ],
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F9FC" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={PENAWARAN_PROYEK_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text style={styles.topHeaderTitle} numberOfLines={1}>
          Negosiasi & Penawaran
        </Text>

        <View style={styles.topStatusPill}>
          <View style={styles.topStatusDot} />
          <Text style={styles.topStatusText} numberOfLines={1}>
            {agreedByStudent ? 'Disetujui Anda' : 'Menunggu Persetujuan'}
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Card 1: Ringkasan Proyek & Status Persetujuan Dua Pihak */}
        <View style={styles.card}>
          <View style={styles.projectMetaTop}>
            <View style={styles.codePill}>
              <Text style={styles.codePillText}>{projectCode}</Text>
            </View>
            <Text style={styles.officialOfferLabel}>Penawaran Resmi</Text>
          </View>

          <Text style={styles.projectTitle}>{projectTitle}</Text>

          <View style={styles.orgRow}>
            <Image
              source={PENAWARAN_PROYEK_ASSETS.store}
              style={styles.orgIcon}
              resizeMode="contain"
            />
            <Text style={styles.orgText} numberOfLines={1}>
              {clientName} • {orgName}
            </Text>
          </View>

          <View style={styles.partyBox}>
            <Text style={styles.partyBoxTitle}>
              Status Persetujuan Dua Pihak
            </Text>

            <View style={styles.partyRow}>
              <View style={styles.partyLeft}>
                <Image
                  source={PENAWARAN_PROYEK_ASSETS.user}
                  style={styles.partyIcon}
                  resizeMode="contain"
                />
                <Text style={styles.partyLabel} numberOfLines={1}>
                  Klien ({clientName})
                </Text>
              </View>
              <View style={styles.agreedPill}>
                <Image
                  source={PENAWARAN_PROYEK_ASSETS.checkCircle}
                  style={styles.agreedIcon}
                  resizeMode="contain"
                />
                <Text style={styles.agreedText}>Sudah Setuju</Text>
              </View>
            </View>

            <View style={[styles.partyRow, { marginBottom: 0 }]}>
              <View style={styles.partyLeft}>
                <Image
                  source={PENAWARAN_PROYEK_ASSETS.gradCap}
                  style={styles.partyIcon}
                  resizeMode="contain"
                />
                <Text style={styles.partyLabel} numberOfLines={1}>
                  Mahasiswa (Anda / Bagus)
                </Text>
              </View>
              <View
                style={[
                  styles.waitingPill,
                  agreedByStudent && styles.agreedPill,
                ]}>
                <Text
                  style={[
                    styles.waitingText,
                    agreedByStudent && styles.agreedText,
                  ]}>
                  {agreedByStudent ? 'Sudah Setuju' : '• Menunggu Anda'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Card 2: Sesuaikan Ketentuan Penawaran */}
        <View style={styles.card}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading}>
              Sesuaikan Ketentuan Penawaran
            </Text>
            <Image
              source={PENAWARAN_PROYEK_ASSETS.sliders}
              style={styles.sectionHeaderIcon}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.fieldLabel}>Harga Proyek (Rp)</Text>
          <View style={styles.priceInputBox}>
            <Text style={styles.currencyPrefix}>Rp</Text>
            <TextInput
              style={styles.priceInput}
              keyboardType="numeric"
              value={formatRupiah(price)}
              onChangeText={handlePriceTextChange}
            />
          </View>

          <View style={styles.priceHintRow}>
            <Text style={styles.initialPriceText}>
              Harga awal dari klien: Rp{'\n'}
              {formatRupiah(initialPrice)}
            </Text>
            <View style={styles.stepBtnsRow}>
              <TouchableOpacity
                style={styles.stepBtn}
                activeOpacity={0.8}
                onPress={() => adjustPrice(-250000)}>
                <Text style={styles.stepBtnText}>-250rb</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.stepBtn}
                activeOpacity={0.8}
                onPress={() => adjustPrice(250000)}>
                <Text style={styles.stepBtnText}>+250rb</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 16 }]}>
            Durasi Pengerjaan
          </Text>
          <View style={styles.durationInputBox}>
            <TextInput
              style={styles.durationInput}
              keyboardType="numeric"
              value={durationDays}
              onChangeText={setDurationDays}
            />
            <Text style={styles.durationSuffix}>Hari Kerja</Text>
          </View>
          <Text style={styles.durationFootnote}>
            Dihitung setelah pembayaran klien terverifikasi di Escrow.
          </Text>

          <View style={styles.scopeBox}>
            <Text style={styles.scopeTitle}>Ringkasan Ruang Lingkup</Text>
            <TextInput
              style={styles.scopeInput}
              multiline
              value={scopeSummary}
              onChangeText={setScopeSummary}
            />
          </View>

          <TouchableOpacity
            style={styles.proposeChangesBtn}
            activeOpacity={0.85}
            onPress={handleSendProposal}>
            <Image
              source={PENAWARAN_PROYEK_ASSETS.editNote}
              style={styles.proposeIcon}
              resizeMode="contain"
            />
            <Text style={styles.proposeText}>Kirim Usulan Perubahan</Text>
          </TouchableOpacity>
        </View>

        {/* Card 3: Diskusi Negosiasi */}
        <View style={styles.card}>
          <View style={styles.discussHeader}>
            <View style={styles.discussLeft}>
              <Image
                source={PENAWARAN_PROYEK_ASSETS.chatBubble}
                style={styles.discussIcon}
                resizeMode="contain"
              />
              <Text style={styles.sectionHeading}>Diskusi Negosiasi</Text>
            </View>
            <Text style={styles.syncLabel}>Sinkronisasi Langsung</Text>
          </View>

          <View style={styles.messagesList}>
            {messages.map(msg =>
              msg.sender === 'client' ? (
                <View key={msg.id} style={styles.incomingBlock}>
                  <Text style={styles.msgMetaLeft}>
                    {msg.senderLabel} • {msg.time}
                  </Text>
                  <View style={styles.incomingBubble}>
                    <Text style={styles.incomingText}>{msg.text}</Text>
                  </View>
                </View>
              ) : (
                <View key={msg.id} style={styles.outgoingBlock}>
                  <Text style={styles.msgMetaRight}>
                    {msg.senderLabel} • {msg.time}
                  </Text>
                  <View style={styles.outgoingBubble}>
                    <Text style={styles.outgoingText}>{msg.text}</Text>
                  </View>
                </View>
              ),
            )}
          </View>

          <View style={styles.chatInputRow}>
            <TextInput
              style={styles.chatTextInput}
              placeholder="Tulis pesan negosiasi..."
              placeholderTextColor="#94A3B8"
              value={chatInput}
              onChangeText={setChatInput}
              onSubmitEditing={handleSendChat}
            />
            <TouchableOpacity
              style={styles.chatSendBtn}
              activeOpacity={0.85}
              onPress={handleSendChat}>
              <Image
                source={PENAWARAN_PROYEK_ASSETS.send}
                style={styles.chatSendIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Escrow & Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.escrowInfoRow}>
          <Image
            source={PENAWARAN_PROYEK_ASSETS.shieldCheck}
            style={styles.escrowShieldIcon}
            resizeMode="contain"
          />
          <Text style={styles.escrowInfoText}>
            Klien baru dapat membayar via Escrow Midtrans setelah kedua pihak
            menyetujui ketentuan akhir.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.approveBtn}
          activeOpacity={0.85}
          onPress={handleApprove}>
          <Image
            source={PENAWARAN_PROYEK_ASSETS.checkCircle}
            style={styles.approveIcon}
            resizeMode="contain"
          />
          <Text style={styles.approveText} numberOfLines={1}>
            Setujui Penawaran (Rp {formatRupiah(price)})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.rejectOutlineBtn}
          activeOpacity={0.8}
          onPress={handleReject}>
          <Text style={styles.rejectOutlineText}>Tolak Penawaran</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },

  // TOP HEADER
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F9FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 14 : 18,
    paddingBottom: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E6EEF6',
    gap: 8,
  },
  backButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 19,
    height: 19,
    tintColor: '#0F172A',
  },
  topHeaderTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  topStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 9,
    paddingVertical: 4.5,
    borderRadius: 12,
    gap: 5,
  },
  topStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D97706',
  },
  topStatusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B45309',
  },

  scrollContent: {
    padding: 14,
    paddingBottom: 22,
  },

  // SHARED CARD
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },

  // CARD 1: PROJECT & APPROVAL
  projectMetaTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  codePill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 7,
  },
  codePillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0369A1',
  },
  officialOfferLabel: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#64748B',
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
    lineHeight: 24,
    marginBottom: 6,
  },
  orgRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 13,
  },
  orgIcon: {
    width: 15,
    height: 15,
    tintColor: '#286184',
  },
  orgText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#475569',
    flex: 1,
  },
  partyBox: {
    backgroundColor: '#F5F8FB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EBF0F5',
    padding: 12,
  },
  partyBoxTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 10,
  },
  partyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 10,
  },
  partyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flex: 1,
  },
  partyIcon: {
    width: 15,
    height: 15,
    tintColor: '#334155',
  },
  partyLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1E293B',
    flexShrink: 1,
  },
  agreedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  agreedIcon: {
    width: 12,
    height: 12,
    tintColor: '#15803D',
  },
  agreedText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#15803D',
  },
  waitingPill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
  },
  waitingText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0369A1',
  },

  // CARD 2: ADJUST TERMS
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  sectionHeading: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.25,
  },
  sectionHeaderIcon: {
    width: 18,
    height: 18,
    tintColor: '#286184',
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 7,
  },
  priceInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    paddingHorizontal: 13,
    height: 48,
    backgroundColor: '#FFFFFF',
  },
  currencyPrefix: {
    fontSize: 15.5,
    fontWeight: '500',
    color: '#64748B',
    marginRight: 8,
  },
  priceInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    paddingVertical: 0,
  },
  priceHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 8,
  },
  initialPriceText: {
    fontSize: 12.5,
    fontWeight: '400',
    color: '#64748B',
    lineHeight: 17,
  },
  stepBtnsRow: {
    flexDirection: 'row',
    gap: 7,
  },
  stepBtn: {
    backgroundColor: '#EDF5FC',
    paddingHorizontal: 11,
    paddingVertical: 6.5,
    borderRadius: 8,
  },
  stepBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D4E6E',
  },
  durationInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    paddingHorizontal: 13,
    height: 48,
    backgroundColor: '#FFFFFF',
  },
  durationInput: {
    flex: 1,
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    paddingVertical: 0,
  },
  durationSuffix: {
    fontSize: 14.5,
    fontWeight: '400',
    color: '#64748B',
  },
  durationFootnote: {
    fontSize: 12.5,
    fontWeight: '400',
    color: '#64748B',
    marginTop: 6,
    lineHeight: 17.5,
  },
  scopeBox: {
    backgroundColor: '#F5F8FB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EBF0F5',
    padding: 12,
    marginTop: 14,
    marginBottom: 14,
  },
  scopeTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  scopeInput: {
    fontSize: 14,
    fontWeight: '400',
    color: '#1E293B',
    lineHeight: 20,
    paddingVertical: 0,
  },
  proposeChangesBtn: {
    height: 46,
    borderRadius: 11,
    backgroundColor: '#EBF4FA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  proposeIcon: {
    width: 17,
    height: 17,
    tintColor: '#06263D',
  },
  proposeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#06263D',
  },

  // CARD 3: DISCUSS
  discussHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  discussLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  discussIcon: {
    width: 18,
    height: 18,
    tintColor: '#06263D',
  },
  syncLabel: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#64748B',
  },
  messagesList: {
    gap: 12,
    marginBottom: 14,
  },
  incomingBlock: {
    alignItems: 'flex-start',
  },
  msgMetaLeft: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    marginBottom: 5,
    marginLeft: 2,
  },
  incomingBubble: {
    maxWidth: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    borderTopLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  incomingText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#1E293B',
    lineHeight: 20,
  },
  outgoingBlock: {
    alignItems: 'flex-end',
  },
  msgMetaRight: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
    marginBottom: 5,
    marginRight: 2,
  },
  outgoingBubble: {
    maxWidth: '85%',
    backgroundColor: '#05263C',
    borderRadius: 15,
    borderTopRightRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  outgoingText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#FFFFFF',
    lineHeight: 20,
  },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  chatTextInput: {
    flex: 1,
    height: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 13,
    fontSize: 14,
    fontWeight: '400',
    color: '#0F172A',
  },
  chatSendBtn: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#05263C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatSendIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },

  // BOTTOM BAR
  bottomBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingHorizontal: 15,
    paddingTop: 11,
    paddingBottom: Platform.OS === 'ios' ? 20 : 13,
  },
  escrowInfoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 11,
  },
  escrowShieldIcon: {
    width: 15,
    height: 15,
    tintColor: '#286184',
    marginTop: 2,
  },
  escrowInfoText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '400',
    color: '#475569',
    lineHeight: 17.5,
  },
  approveBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#05263C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 9,
    paddingHorizontal: 14,
  },
  approveIcon: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  approveText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  rejectOutlineBtn: {
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectOutlineText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#DC2626',
  },
});