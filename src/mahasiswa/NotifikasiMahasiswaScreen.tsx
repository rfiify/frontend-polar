import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
  ImageSourcePropType,
} from 'react-native';
import { notificationsApi } from '../services/notifications.api';

export const NOTIFIKASI_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  editDoc: require('../assets/Mahasiswa/edit-doc.png'),
  vidio: require('../assets/Mahasiswa/vidio.png'),
  clock: require('../assets/Mahasiswa/clock.png'),
  refresh: require('../assets/Mahasiswa/refresh.png'),
  briefcase: require('../assets/Mahasiswa/briefcase.png'),
  mail: require('../assets/Mahasiswa/mail.png'),
  checkg: require('../assets/Mahasiswa/checkg.png'),
  server: require('../assets/Mahasiswa/server.png'),
  calendar: require('../assets/Mahasiswa/calendar.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

type NotifCategory = 'pesanan' | 'lowongan' | 'sistem';

type NotificationItem = {
  id: string;
  section: 'HARI INI' | 'KEMARIN' | 'SEBELUMNYA';
  category: NotifCategory;
  badgeText: string;
  badgeVariant: 'red' | 'blue' | 'cyan' | 'teal' | 'navy';
  timeLabel: string;
  title: string;
  iconSource: ImageSourcePropType;
  iconBg: string;
  iconTint: string;
  unread?: boolean;
  scheduleNote?: string;
  bodyParts: { text: string; bold?: boolean; italic?: boolean; red?: boolean }[];
};

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    section: 'HARI INI',
    category: 'pesanan',
    badgeText: 'Status Pesanan • Revisi',
    badgeVariant: 'red',
    timeLabel: '15 mnt lalu',
    title: 'Permintaan Revisi Milestone 3',
    iconSource: NOTIFIKASI_ASSETS.editDoc,
    iconBg: '#EBF4FA',
    iconTint: '#06263D',
    unread: true,
    bodyParts: [
      { text: 'Klien ' },
      { text: 'Hendra Wijaya', bold: true },
      { text: ' (CV Agro Lampung Mandiri) meminta revisi untuk proyek ' },
      { text: 'Revamp Landing Page.', italic: true },
    ],
  },
  {
    id: '2',
    section: 'HARI INI',
    category: 'lowongan',
    badgeText: 'Status Lamaran • Wawancara',
    badgeVariant: 'blue',
    timeLabel: '1 jam lalu',
    title: 'Lamaran Diterima: Tahap Wawancara',
    iconSource: NOTIFIKASI_ASSETS.vidio,
    iconBg: '#E0F2FE',
    iconTint: '#0284C7',
    unread: false,
    scheduleNote: 'Jumat, 25 Okt 2024 • 14:00 WIB via Google Meet',
    bodyParts: [
      { text: 'PT Bukalapak Mitra Hub', bold: true },
      { text: ' mengundang Anda untuk sesi wawancara daring untuk posisi ' },
      { text: 'UI/UX & Product Design Intern.', bold: true },
    ],
  },
  {
    id: '3',
    section: 'HARI INI',
    category: 'pesanan',
    badgeText: 'Deadline Mendesak',
    badgeVariant: 'red',
    timeLabel: '3 jam lalu',
    title: 'Peringatan Deadline: Sisa 2 Hari 14 Jam',
    iconSource: NOTIFIKASI_ASSETS.clock,
    iconBg: '#FEE2E2',
    iconTint: '#DC2626',
    unread: true,
    bodyParts: [
      { text: 'Batas akhir pengiriman revisi ' },
      { text: 'Milestone 3', bold: true },
      { text: ' sebelum ' },
      { text: '31 Okt 2024, 23:59 WIB', bold: true, red: true },
      { text: ' agar escrow tidak otomatis dibatalkan.' },
    ],
  },
  {
    id: '4',
    section: 'KEMARIN',
    category: 'pesanan',
    badgeText: 'Status Pesanan • Berjalan',
    badgeVariant: 'cyan',
    timeLabel: 'Kemarin, 18:40',
    title: 'Milestone 2 Telah Disetujui & Masuk Tahap Berjalan',
    iconSource: NOTIFIKASI_ASSETS.refresh,
    iconBg: '#EBF4FA',
    iconTint: '#0284C7',
    unread: false,
    bodyParts: [
      { text: 'Proyek ' },
      { text: '“Desain Mobile App POS”', bold: true },
      {
        text: ' sedang berlangsung. Anda kini dapat melanjutkan pengerjaan Milestone 3 (Desain Final & Prototyping).',
      },
    ],
  },
  {
    id: '5',
    section: 'KEMARIN',
    category: 'lowongan',
    badgeText: 'Lowongan Baru',
    badgeVariant: 'blue',
    timeLabel: 'Kemarin, 11:15',
    title: 'Lowongan Baru Cocok 94%: Junior Frontend Engineer',
    iconSource: NOTIFIKASI_ASSETS.briefcase,
    iconBg: '#EBF4FA',
    iconTint: '#06263D',
    unread: false,
    bodyParts: [
      { text: 'Rekomendasi kemitraan Polinela di ' },
      { text: 'PT Indosat Ooredoo', bold: true },
      { text: ' sesuai dengan profil kompetensi MBKM Anda.' },
    ],
  },
  {
    id: '6',
    section: 'KEMARIN',
    category: 'pesanan',
    badgeText: 'Pesan Masuk',
    badgeVariant: 'blue',
    timeLabel: 'Kemarin, 09:20',
    title: 'Pesan Baru dari CV Agro Lampung Mandiri',
    iconSource: NOTIFIKASI_ASSETS.mail,
    iconBg: '#EBF4FA',
    iconTint: '#06263D',
    unread: false,
    bodyParts: [
      { text: 'Hendra Wijaya', bold: true },
      { text: ' mengirim pesan: ' },
      {
        text: '“Pagi, saya sudah mengunggah aset font dan guideline warna di drive...”',
        italic: true,
      },
    ],
  },
  {
    id: '7',
    section: 'SEBELUMNYA',
    category: 'pesanan',
    badgeText: 'Status Pesanan • Selesai',
    badgeVariant: 'teal',
    timeLabel: '22 Okt 2024',
    title: 'Pesanan Selesai & Escrow Rp 850.000 Dicairkan',
    iconSource: NOTIFIKASI_ASSETS.checkg,
    iconBg: '#E0F2FE',
    iconTint: '#0369A1',
    unread: false,
    bodyParts: [
      { text: 'Proyek ' },
      { text: '“Landing Page & Katalog Produk Kopi Robusta”', bold: true },
      { text: ' selesai tuntas. Dana telah ditransfer ke Saldo POLAR.' },
    ],
  },
  {
    id: '8',
    section: 'SEBELUMNYA',
    category: 'sistem',
    badgeText: 'Info Sistem',
    badgeVariant: 'navy',
    timeLabel: '20 Okt 2024',
    title: 'Pemeliharaan Sistem & Pembaruan Fitur SKPI',
    iconSource: NOTIFIKASI_ASSETS.server,
    iconBg: '#06263D',
    iconTint: '#FFFFFF',
    unread: false,
    bodyParts: [
      {
        text: 'Layanan verifikasi portofolio Polinela telah diperbarui dengan integrasi QR Code sertifikat otomatis. Tidak ada gangguan pada transaksi escrow yang sedang aktif.',
      },
    ],
  },
];

export default function NotifikasiMahasiswaScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'semua' | 'pesanan' | 'lowongan'>(
    'semua',
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadNotifs = () => {
      notificationsApi
        .list()
        .then((res: any) => {
          if (!mounted) return;
          const raw = Array.isArray(res?.data) ? res.data : [];
          const today = new Date();
          const todayStr = today.toDateString();
          const yest = new Date(today);
          yest.setDate(today.getDate() - 1);
          const yestStr = yest.toDateString();
          setNotifications(
            raw.map((n: any): NotificationItem => {
              const created = n.created_at ? new Date(String(n.created_at)) : today;
              const ds = created.toDateString();
              const section: NotificationItem['section'] =
                ds === todayStr ? 'HARI INI' : ds === yestStr ? 'KEMARIN' : 'SEBELUMNYA';
              const typeStr = String(n.type || '').toUpperCase();
              const category: NotifCategory = typeStr.includes('ORDER')
                ? 'pesanan'
                : typeStr.includes('JOB') || typeStr.includes('OFFER') || typeStr.includes('APPLICATION')
                  ? 'lowongan'
                  : 'sistem';
              return {
                id: String(n.id_notification || n.id),
                section,
                category,
                badgeText: typeStr || 'Notifikasi POLAR',
                badgeVariant: category === 'pesanan' ? 'red' : category === 'lowongan' ? 'blue' : 'navy',
                timeLabel: created.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
                title: String(n.title || 'Notifikasi'),
                iconSource: category === 'lowongan' ? NOTIFIKASI_ASSETS.briefcase : NOTIFIKASI_ASSETS.editDoc,
                iconBg: '#EBF4FA',
                iconTint: '#06263D',
                unread: n.is_read === 0 || n.is_read === false,
                bodyParts: [{ text: String(n.message || '') }],
              };
            }),
          );
        })
        .catch(() => {
          if (mounted) setNotifications([]);
        });
    };
    loadNotifs();
    const unsub = navigation?.addListener?.('focus', loadNotifs);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const filteredList = notifications.filter(item => {
    if (activeTab === 'semua') return true;
    return item.category === activeTab;
  });

  const sections: ('HARI INI' | 'KEMARIN' | 'SEBELUMNYA')[] = [
    'HARI INI',
    'KEMARIN',
    'SEBELUMNYA',
  ];

  const handlePressNotif = (target: NotificationItem) => {
    if (target.unread) {
      notificationsApi.markRead(target.id).catch(() => {});
    }
    setNotifications(prev =>
      prev.map(item =>
        item.id === target.id ? { ...item, unread: false } : item,
      ),
    );
    Alert.alert(target.title, target.bodyParts.map(p => p.text).join(''));
  };

  const getBadgeStyle = (variant: NotificationItem['badgeVariant']) => {
    switch (variant) {
      case 'red':
        return {
          bg: '#FEE2E2',
          color: '#B91C1C',
          dot: '#DC2626',
          hasDot: true,
        };
      case 'cyan':
        return {
          bg: '#E0F2FE',
          color: '#0369A1',
          dot: '#0284C7',
          hasDot: true,
        };
      case 'teal':
        return {
          bg: '#CCFBF1',
          color: '#0F766E',
          dot: '#0D9488',
          hasDot: true,
        };
      case 'navy':
        return {
          bg: '#E2E8F0',
          color: '#1E293B',
          dot: '#06263D',
          hasDot: false,
        };
      default:
        return {
          bg: '#EBF4FA',
          color: '#0369A1',
          dot: '#0284C7',
          hasDot: false,
        };
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={NOTIFIKASI_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>NOTIFIKASI</Text>
      </View>

      <View style={styles.tabsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScrollContent}>
          <TouchableOpacity
            style={[
              styles.tabPill,
              activeTab === 'semua' && styles.tabPillActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setActiveTab('semua')}>
            <Text
              style={[
                styles.tabLabelText,
                activeTab === 'semua' && styles.tabLabelTextActive,
              ]}>
              Semua
            </Text>
            <View
              style={[
                styles.tabCountBadge,
                activeTab === 'semua' && styles.tabCountBadgeActive,
              ]}>
              <Text
                style={[
                  styles.tabCountText,
                  activeTab === 'semua' && styles.tabCountTextActive,
                ]}>
                {notifications.length}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabPill,
              activeTab === 'pesanan' && styles.tabPillActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setActiveTab('pesanan')}>
            <Text
              style={[
                styles.tabLabelText,
                activeTab === 'pesanan' && styles.tabLabelTextActive,
              ]}>
              Status Pesanan
            </Text>
            <View
              style={[
                styles.tabCountBadge,
                activeTab === 'pesanan' && styles.tabCountBadgeActive,
              ]}>
              <Text
                style={[
                  styles.tabCountText,
                  activeTab === 'pesanan' && styles.tabCountTextActive,
                ]}>
                {notifications.filter(n => n.category === 'pesanan').length}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabPill,
              activeTab === 'lowongan' && styles.tabPillActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setActiveTab('lowongan')}>
            <Text
              style={[
                styles.tabLabelText,
                activeTab === 'lowongan' && styles.tabLabelTextActive,
              ]}>
              Lowongan
            </Text>
            <View
              style={[
                styles.tabCountBadge,
                activeTab === 'lowongan' && styles.tabCountBadgeActive,
              ]}>
              <Text
                style={[
                  styles.tabCountText,
                  activeTab === 'lowongan' && styles.tabCountTextActive,
                ]}>
                {notifications.filter(n => n.category === 'lowongan').length}
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {filteredList.length === 0 ? (
          <View style={{ paddingVertical: 48, alignItems: 'center' }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: '#0F172A' }}>
              Belum ada notifikasi
            </Text>
            <Text style={{ fontSize: 13, color: '#64748B', marginTop: 6, textAlign: 'center' }}>
              Pembaruan status lamaran, pesanan, dan pesan baru akan muncul di sini.
            </Text>
          </View>
        ) : (
          sections.map(sectionKey => {
          const itemsInSection = filteredList.filter(
            item => item.section === sectionKey,
          );
          if (itemsInSection.length === 0) return null;

          return (
            <View key={sectionKey} style={styles.sectionBlock}>
              <View style={styles.sectionHeaderRow}>
                <View style={styles.sectionLeftInline}>
                  <Text style={styles.sectionUpperTitle}>{sectionKey}</Text>
                  {sectionKey === 'HARI INI' && unreadCount > 0 && (
                    <View style={styles.newNavyPill}>
                      <Text style={styles.newNavyPillText}>
                        {unreadCount} Baru
                      </Text>
                    </View>
                  )}
                </View>

                {sectionKey === 'KEMARIN' && (
                  <Text style={styles.sectionRightHint}>24 Jam Terakhir</Text>
                )}
                {sectionKey === 'SEBELUMNYA' && (
                  <Text style={styles.sectionRightHint}>Riwayat Lampau</Text>
                )}
              </View>

              {itemsInSection.map(item => {
                const badgeStyle = getBadgeStyle(item.badgeVariant);
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.notifCard,
                      item.unread && styles.notifCardUnread,
                    ]}
                    activeOpacity={0.82}
                    onPress={() => handlePressNotif(item)}>
                    <View style={styles.notifLeftCol}>
                      <View
                        style={[
                          styles.notifIconSquare,
                          { backgroundColor: item.iconBg },
                        ]}>
                        <Image
                          source={item.iconSource}
                          style={[
                            styles.notifIconAsset,
                            { tintColor: item.iconTint },
                          ]}
                          resizeMode="contain"
                        />
                      </View>

                      {item.unread && <View style={styles.unreadRedDot} />}
                    </View>

                    <View style={styles.notifBodyCol}>
                      <View style={styles.notifMetaTopRow}>
                        <View
                          style={[
                            styles.statusTagPill,
                            { backgroundColor: badgeStyle.bg },
                          ]}>
                          {badgeStyle.hasDot && (
                            <View
                              style={[
                                styles.statusTagDot,
                                { backgroundColor: badgeStyle.dot },
                              ]}
                            />
                          )}
                          <Text
                            style={[
                              styles.statusTagText,
                              { color: badgeStyle.color },
                            ]}
                            numberOfLines={1}>
                            {item.badgeText}
                          </Text>
                        </View>

                        <Text style={styles.notifTimeText}>
                          {item.timeLabel}
                        </Text>
                      </View>

                      <Text style={styles.notifTitleText}>{item.title}</Text>

                      <Text style={styles.notifDescText}>
                        {item.bodyParts.map((part, idx) => (
                          <Text
                            key={idx}
                            style={[
                              part.bold && styles.descBold,
                              part.italic && styles.descItalic,
                              part.red && styles.descRed,
                            ]}>
                            {part.text}
                          </Text>
                        ))}
                      </Text>

                      {item.scheduleNote && (
                        <View style={styles.schedulePillBox}>
                          <Image
                            source={NOTIFIKASI_ASSETS.calendar}
                            style={styles.scheduleCalendarAsset}
                            resizeMode="contain"
                          />
                          <Text style={styles.scheduleNoteText}>
                            {item.scheduleNote}
                          </Text>
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          );
        })
        )}
      </ScrollView>
    </View>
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
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 20,
    paddingBottom: 14,
    paddingHorizontal: 16,
    gap: 14,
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
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#0F172A',
    letterSpacing: 0.4,
  },

  tabsWrapper: {
    backgroundColor: '#F4F8FC',
    paddingBottom: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EFF6',
  },
  tabsScrollContent: {
    paddingHorizontal: 16,
    gap: 9,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 15,
    paddingVertical: 9,
    gap: 8,
  },
  tabPillActive: {
    backgroundColor: '#06263D',
    borderColor: '#06263D',
  },
  tabLabelText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    color: '#475569',
  },
  tabLabelTextActive: {
    color: '#FFFFFF',
  },
  tabCountBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  tabCountBadgeActive: {
    backgroundColor: '#1E4663',
  },
  tabCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0369A1',
  },
  tabCountTextActive: {
    color: '#FFFFFF',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 34,
  },
  sectionBlock: {
    marginBottom: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
    marginTop: 4,
  },
  sectionLeftInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionUpperTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#334155',
    letterSpacing: 0.4,
  },
  newNavyPill: {
    backgroundColor: '#06263D',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 11,
  },
  newNavyPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    color: '#FFFFFF',
  },
  sectionRightHint: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },

  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    gap: 12,
    marginBottom: 12,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  notifCardUnread: {
    backgroundColor: '#FAFCFF',
    borderColor: '#D6E6F5',
  },
  notifLeftCol: {
    position: 'relative',
  },
  notifIconSquare: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifIconAsset: {
    width: 19,
    height: 19,
  },
  unreadRedDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#DC2626',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },

  notifBodyCol: {
    flex: 1,
  },
  notifMetaTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 6,
  },
  statusTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 9,
    gap: 5,
    flexShrink: 1,
  },
  statusTagDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusTagText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
  },
  notifTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  notifTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
    lineHeight: 20.5,
    marginBottom: 5,
  },
  notifDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
    lineHeight: 19,
  },
  descBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },
  descItalic: {
    fontStyle: 'italic',
  },
  descRed: {
    fontFamily: 'Inter-Bold',
    color: '#DC2626',
  },

  schedulePillBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    paddingHorizontal: 11,
    paddingVertical: 8,
    gap: 8,
    marginTop: 10,
  },
  scheduleCalendarAsset: {
    width: 14,
    height: 14,
    tintColor: '#06263D',
  },
  scheduleNoteText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#1E293B',
    flex: 1,
  },
});