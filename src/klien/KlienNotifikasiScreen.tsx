import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/notifikasi/iconBackArrow.png'),
  wrenchCross: require('../assets/klien/notifikasi/iconWrenchCross.png'),
  graduationCap: require('../assets/klien/notifikasi/iconGraduationCap.png'),
  lockClosed: require('../assets/klien/notifikasi/iconLock.png'),
  avatarSiti: require('../assets/kandidat/sitiRahmawati.png'),
  replyCurve: require('../assets/klien/notifikasi/iconReplyCurve.png'),
  gavelScale: require('../assets/klien/notifikasi/iconGavelScale.png'),
  megaphone: require('../assets/klien/notifikasi/iconMegaphone.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0D2C42',
  blueAccent: '#1B689B',
  blueSoft: '#EEF6FC',
  blueBadgeBg: '#C7E7FC',
  blueBadgeText: '#175D8B',
  redDot: '#D9383A',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  textMuted: '#7E8F9C',
  border: '#E5ECF1',
};

type FilterTab = 'semua' | 'pesanan' | 'pesan' | 'sistem';
type SectionGroup = 'today' | 'earlier';

type NotificationEntry = {
  id: string;
  section: SectionGroup;
  category: Exclude<FilterTab, 'semua'>;
  unread: boolean;
  badgeText: string;
  timeLabel: string;
  title: string;
  subtitle: string;
  subtitleWithCap?: boolean;
  bodyText?: string;
  boldPart?: string;
  bodyTail?: string;
  footerNote?: string;
  quoteText?: string;
  hasMessageActions?: boolean;
  targetRoute?: string;
  leftIcon: ImageSourcePropType;
  isAvatar?: boolean;
};

const INITIAL_NOTIFICATIONS: NotificationEntry[] = [
  {
    id: 'notif-1',
    section: 'today',
    category: 'pesanan',
    unread: true,
    badgeText: 'Menunggu Review',
    timeLabel: '10 menit lalu',
    title: 'Deliverable Milestone 2 Siap Ditinjau',
    subtitle: 'Bagus Pratama • Polinela D4 TI',
    subtitleWithCap: true,
    bodyText: 'Telah mengunggah rancangan Figma v2 untuk ',
    boldPart: 'Proyek Desain UI/UX Mobile App Kopi Krakatau.',
    footerNote: 'Masa validasi berkala 48 jam.',
    targetRoute: 'KlienReviewMilestone',
    leftIcon: ASSETS.wrenchCross,
  },
  {
    id: 'notif-2',
    section: 'today',
    category: 'pesanan',
    unread: true,
    badgeText: 'Escrow Terkunci Aman',
    timeLabel: '2 jam lalu',
    title: 'Pembayaran Escrow Dikonfirmasi',
    subtitle: 'VA Bank Mandiri • Rekber Resmi BLU Polinela',
    bodyText: 'Dana komitmen sebesar ',
    boldPart: 'Rp 1.500.000',
    bodyTail:
      ' telah aman tersimpan di Rekening Bersama Polinela untuk perlindungan Milestone 2.',
    leftIcon: ASSETS.lockClosed,
  },
  {
    id: 'notif-3',
    section: 'today',
    category: 'pesan',
    unread: true,
    badgeText: 'Pesan Masuk',
    timeLabel: '09:15 WIB',
    title: 'Pesan Baru dari Siti Rahmawati',
    subtitle: 'Desainer Identitas Merek • D3 Komputer',
    quoteText:
      '"Halo Pak Hendrawan, draf revisi logo kemasan Kopi Robusta sudah saya sesuaikan dengan catatan label sertifikasi halal. Silakan dicek ya Pak."',
    hasMessageActions: true,
    leftIcon: ASSETS.avatarSiti,
    isAvatar: true,
  },
  {
    id: 'notif-4',
    section: 'earlier',
    category: 'sistem',
    unread: false,
    badgeText: 'Supervisi Aktif',
    timeLabel: 'Kemarin',
    title: 'Tanggapan PIC Mediasi TEFA Polinela',
    subtitle: 'Tiket Penyelesaian #LAP-2024-089',
    bodyText:
      'Tim Fasilitator Polinela mengonfirmasi jadwal klarifikasi daring bersama DPL (Dosen Pembimbing Lapangan) pada hari kerja berikutnya pukul 14:00 WIB via Zoom Room Kampus.',
    leftIcon: ASSETS.gavelScale,
  },
  {
    id: 'notif-5',
    section: 'earlier',
    category: 'sistem',
    unread: false,
    badgeText: 'Regulasi Kampus',
    timeLabel: '3 hari lalu',
    title: 'Pembaruan Regulasi Perlindungan\nKlien\n2024',
    subtitle: 'Kebijakan Teaching Factory & Magang Industri',
    bodyText:
      'Ketentuan penyelesaian sengketa escrow TEFA telah diperbarui untuk menjamin hak pengembalian dana 100% apabila deliverable final tidak sesuai standar TOR awal yang disahkan DPL.',
    leftIcon: ASSETS.megaphone,
  },
];

export default function KlienNotifikasiScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<FilterTab>('semua');
  const [items, setItems] = useState<NotificationEntry[]>(INITIAL_NOTIFICATIONS);

  const counts = useMemo(() => {
    const semua = items.length;
    const pesanan = items.filter(i => i.category === 'pesanan').length;
    const pesan = items.filter(i => i.category === 'pesan').length;
    const todayUnread = items.filter(i => i.section === 'today' && i.unread).length;
    return { semua, pesanan, pesan, todayUnread };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeTab === 'semua') {
      return items;
    }
    return items.filter(i => i.category === activeTab);
  }, [items, activeTab]);

  const todayItems = filteredItems.filter(i => i.section === 'today');
  const earlierItems = filteredItems.filter(i => i.section === 'earlier');

  const markAsRead = (id: string) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, unread: false } : item)),
    );
  };

  const handleCardPress = (item: NotificationEntry) => {
    markAsRead(item.id);
    if (item.targetRoute && navigation?.navigate) {
      navigation.navigate(item.targetRoute, {
        notificationId: item.id,
        milestoneTitle: item.title,
      });
    }
  };

  const handleReplyMessage = (item: NotificationEntry) => {
    markAsRead(item.id);
    if (navigation?.navigate) {
      navigation.navigate('KlienChat', {
        contactName: 'Siti Rahmawati',
        roleTitle: 'Desainer Identitas Merek • D3 Komputer',
      });
    }
  };

  const handleBack = () => {
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienBeranda');
    }
  };

  const renderCard = (item: NotificationEntry) => (
    <TouchableOpacity
      key={item.id}
      activeOpacity={0.9}
      onPress={() => handleCardPress(item)}
      style={[s.card, item.unread && s.cardUnread]}>
      <View style={s.cardRow}>
        {item.isAvatar ? (
          <View style={s.avatarWrapper}>
            <Image
              source={item.leftIcon}
              style={s.avatarImage}
              resizeMode="cover"
            />
            {item.unread && <View style={s.avatarOnlineDot} />}
          </View>
        ) : (
          <View style={s.iconBox}>
            <Image
              source={item.leftIcon}
              style={s.cardIconImage}
              resizeMode="contain"
            />
          </View>
        )}

        <View style={s.cardContentCol}>
          <View style={s.cardTopMetaRow}>
            <View style={s.statusBadge}>
              <Text style={s.statusBadgeText}>{item.badgeText}</Text>
            </View>
            <Text style={s.timeText}>{item.timeLabel}</Text>
          </View>

          <Text style={s.cardTitle}>{item.title}</Text>

          <View style={s.subtitleRow}>
            {item.subtitleWithCap && (
              <Image
                source={ASSETS.graduationCap}
                style={s.capIcon}
                resizeMode="contain"
              />
            )}
            <Text style={s.subtitleText}>{item.subtitle}</Text>
          </View>

          {item.bodyText && (
            <Text style={s.bodyText}>
              {item.bodyText}
              {item.boldPart && (
                <Text style={s.bodyBold}>{item.boldPart}</Text>
              )}
              {item.bodyTail}
            </Text>
          )}

          {item.footerNote && (
            <Text style={s.footerNoteText}>{item.footerNote}</Text>
          )}

          {item.quoteText && (
            <View style={s.quoteBubble}>
              <Text style={s.quoteText}>{item.quoteText}</Text>
            </View>
          )}

          {item.hasMessageActions && (
            <View style={s.actionButtonsRow}>
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => handleReplyMessage(item)}
                style={s.replyBtn}>
                <Image
                  source={ASSETS.replyCurve}
                  style={s.replyBtnIcon}
                  resizeMode="contain"
                />
                <Text style={s.replyBtnText}>Balas Pesan</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => markAsRead(item.id)}
                style={s.markReadBtn}>
                <Text style={s.markReadBtnText}>Tandai Dibaca</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top Header */}
      <View style={s.topBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBack}
          style={s.backBtn}>
          <Image
            source={ASSETS.backArrow}
            style={s.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={s.topBarTitle}>Notifikasi</Text>
      </View>

      {/* Filter Chips Bar */}
      <View style={s.filterBarWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.filterChipsRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('semua')}
            style={[
              s.filterChip,
              activeTab === 'semua' ? s.chipActive : s.chipInactive,
            ]}>
            <Text
              style={[
                s.chipLabel,
                activeTab === 'semua' ? s.chipLabelActive : s.chipLabelInactive,
              ]}>
              Semua
            </Text>
            <View
              style={[
                s.countCircle,
                activeTab === 'semua'
                  ? s.countCircleActive
                  : s.countCircleInactive,
              ]}>
              <Text
                style={[
                  s.countCircleText,
                  activeTab === 'semua'
                    ? s.countCircleTextActive
                    : s.countCircleTextInactive,
                ]}>
                {counts.semua}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('pesanan')}
            style={[
              s.filterChip,
              activeTab === 'pesanan' ? s.chipActive : s.chipInactive,
            ]}>
            <Text
              style={[
                s.chipLabel,
                activeTab === 'pesanan'
                  ? s.chipLabelActive
                  : s.chipLabelInactive,
              ]}>
              Pesanan
            </Text>
            <View
              style={[
                s.countCircle,
                activeTab === 'pesanan'
                  ? s.countCircleActive
                  : s.countCircleBlueSoft,
              ]}>
              <Text
                style={[
                  s.countCircleText,
                  activeTab === 'pesanan'
                    ? s.countCircleTextActive
                    : s.countCircleBlueText,
                ]}>
                {counts.pesanan}
              </Text>
            </View>
            <View style={s.chipRedDot} />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('pesan')}
            style={[
              s.filterChip,
              activeTab === 'pesan' ? s.chipActive : s.chipInactive,
            ]}>
            <Text
              style={[
                s.chipLabel,
                activeTab === 'pesan' ? s.chipLabelActive : s.chipLabelInactive,
              ]}>
              Pesan
            </Text>
            <View
              style={[
                s.countCircle,
                activeTab === 'pesan'
                  ? s.countCircleActive
                  : s.countCircleInactive,
              ]}>
              <Text
                style={[
                  s.countCircleText,
                  activeTab === 'pesan'
                    ? s.countCircleTextActive
                    : s.countCircleTextInactive,
                ]}>
                {counts.pesan}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab('sistem')}
            style={[
              s.filterChip,
              activeTab === 'sistem' ? s.chipActive : s.chipInactive,
            ]}>
            <Text
              style={[
                s.chipLabel,
                activeTab === 'sistem'
                  ? s.chipLabelActive
                  : s.chipLabelInactive,
              ]}>
              Sist
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}>
        {todayItems.length > 0 && (
          <View style={s.sectionBlock}>
            <View style={s.sectionHeaderRow}>
              <View style={s.todayLeftGroup}>
                <Text style={s.sectionHeading}>Hari Ini</Text>
                {counts.todayUnread > 0 && (
                  <View style={s.newBadgePill}>
                    <Text style={s.newBadgeText}>
                      {counts.todayUnread} Baru
                    </Text>
                  </View>
                )}
              </View>
              <Text style={s.sectionRightMeta}>Terbaru 10m lalu</Text>
            </View>

            <View style={s.cardsStack}>{todayItems.map(renderCard)}</View>
          </View>
        )}

        {earlierItems.length > 0 && (
          <View style={s.sectionBlock}>
            <View style={s.sectionHeaderRow}>
              <Text style={s.sectionHeading}>Kemarin & Sebelumnya</Text>
              <Text style={s.sectionRightMeta}>Arsip 7 Hari</Text>
            </View>

            <View style={s.cardsStack}>{earlierItems.map(renderCard)}</View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  topBar: {
    paddingTop: Platform.OS === 'android' ? 42 : 12,
    paddingBottom: 12,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.textPrimary,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  filterBarWrapper: {
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  filterChipsRow: {
    paddingHorizontal: 14,
    gap: 8,
    alignItems: 'center',
  },
  filterChip: {
    height: 38,
    borderRadius: 19,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  chipActive: {
    backgroundColor: COLORS.navyDeep,
  },
  chipInactive: {
    backgroundColor: '#E8F1F8',
  },
  chipLabel: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  chipLabelActive: {
    color: COLORS.white,
  },
  chipLabelInactive: {
    color: COLORS.textPrimary,
  },
  countCircle: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countCircleActive: {
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  countCircleInactive: {
    backgroundColor: '#D6E3EC',
  },
  countCircleBlueSoft: {
    backgroundColor: '#B8DEF8',
  },
  countCircleText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  countCircleTextActive: {
    color: COLORS.white,
  },
  countCircleTextInactive: {
    color: COLORS.textPrimary,
  },
  countCircleBlueText: {
    color: COLORS.blueBadgeText,
  },
  chipRedDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.redDot,
    marginLeft: 1,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 18,
  },
  sectionBlock: {
    gap: 11,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  todayLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
  },
  newBadgePill: {
    backgroundColor: '#BCE0FA',
    borderRadius: 11,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  newBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  sectionRightMeta: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  cardsStack: {
    gap: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    overflow: 'hidden',
    shadowColor: COLORS.navy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1.5,
  },
  cardUnread: {
    borderLeftWidth: 4.5,
    borderLeftColor: COLORS.navyDeep,
    paddingLeft: 12,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E9F2FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  cardIconImage: {
    width: 21,
    height: 21,
    tintColor: COLORS.navyDeep,
  },
  avatarWrapper: {
    width: 44,
    height: 44,
    position: 'relative',
    marginTop: 2,
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 12,
  },
  avatarOnlineDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.blueAccent,
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  cardContentCol: {
    flex: 1,
  },
  cardTopMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  statusBadge: {
    backgroundColor: '#D6ECFC',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3.5,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  timeText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  cardTitle: {
    marginTop: 7,
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 21.5,
  },
  subtitleRow: {
    marginTop: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  capIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  subtitleText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
    flex: 1,
  },
  bodyText: {
    marginTop: 8,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 19.5,
  },
  bodyBold: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  footerNoteText: {
    marginTop: 6,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18.5,
  },

  quoteBubble: {
    marginTop: 9,
    backgroundColor: '#ECF5FC',
    borderRadius: 12,
    padding: 12,
  },
  quoteText: {
    fontSize: 13,
    fontStyle: 'italic',
    color: COLORS.textSecondary,
    lineHeight: 18.5,
  },

  actionButtonsRow: {
    marginTop: 11,
    flexDirection: 'row',
    gap: 8,
  },
  replyBtn: {
    flex: 1.15,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#19587E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  replyBtnIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.white,
  },
  replyBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.white,
  },
  markReadBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EAF2F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  markReadBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
});