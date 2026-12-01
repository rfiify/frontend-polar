import React, { useState } from 'react';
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
    iconSource: require('../assets/Mahasiswa/edit-doc.png'),
    iconBg: '#EBF4FA',
    iconTint: '#0A2942',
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
    iconSource: require('../assets/Mahasiswa/vidio.png'),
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
    iconSource: require('../assets/Mahasiswa/clock.png'),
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
    iconSource: require('../assets/Mahasiswa/refresh.png'),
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
    iconSource: require('../assets/Mahasiswa/briefcase.png'),
    iconBg: '#EBF4FA',
    iconTint: '#0A2942',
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
    iconSource: require('../assets/Mahasiswa/mail.png'),
    iconBg: '#EBF4FA',
    iconTint: '#0A2942',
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
    iconSource: require('../assets/Mahasiswa/checkg.png'),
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
    iconSource: require('../assets/Mahasiswa/server.png'),
    iconBg: '#0A2942',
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
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );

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
          dot: '#0A2942',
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
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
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
                8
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
                3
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
                1
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {sections.map(sectionKey => {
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
                            source={require('../assets/Mahasiswa/calendar.png')}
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
        })}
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
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    gap: 14,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
    letterSpacing: 0.4,
  },

  tabsWrapper: {
    backgroundColor: '#FFFFFF',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  tabsScrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 7,
  },
  tabPillActive: {
    backgroundColor: '#05263B',
  },
  tabLabelText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#475569',
  },
  tabLabelTextActive: {
    color: '#FFFFFF',
  },
  tabCountBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  tabCountBadgeActive: {
    backgroundColor: '#1E4663',
  },
  tabCountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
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
    marginBottom: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 4,
  },
  sectionLeftInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionUpperTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#334155',
    letterSpacing: 0.4,
  },
  newNavyPill: {
    backgroundColor: '#05263B',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 10,
  },
  newNavyPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    color: '#FFFFFF',
  },
  sectionRightHint: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },

  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    gap: 11,
    marginBottom: 11,
  },
  notifCardUnread: {
    backgroundColor: '#FAFCFF',
    borderColor: '#D6E6F5',
  },
  notifLeftCol: {
    position: 'relative',
  },
  notifIconSquare: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifIconAsset: {
    width: 17,
    height: 17,
  },
  unreadRedDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 9,
    height: 9,
    borderRadius: 4.5,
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
    marginBottom: 5,
  },
  statusTagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 5,
    flexShrink: 1,
  },
  statusTagDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  statusTagText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
  },
  notifTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },
  notifTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
    lineHeight: 18,
    marginBottom: 4,
  },
  notifDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 17,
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
    backgroundColor: '#F1F6FB',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 7,
    marginTop: 9,
  },
  scheduleCalendarAsset: {
    width: 13,
    height: 13,
    tintColor: '#0A2942',
  },
  scheduleNoteText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#1E293B',
    flex: 1,
  },
});