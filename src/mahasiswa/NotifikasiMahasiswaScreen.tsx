import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageSourcePropType,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { notificationsApi } from '../services/notifications.api';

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

export default function NotifikasiMahasiswaScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'semua' | 'pesanan' | 'lowongan'>(
    'semua',
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      setLoadError(null);
      const result = await notificationsApi.list();
      const mapped = (result.data || []).map((item: any, index: number): NotificationItem => ({
        id: String(item.id ?? index),
        section: 'HARI INI',
        category: String(item.type || '').toLowerCase().includes('job') ? 'lowongan' : 'pesanan',
        badgeText: String(item.type || 'Aktivitas'),
        badgeVariant: item.is_read ? 'navy' : 'cyan',
        timeLabel: item.created_at ? new Date(item.created_at).toLocaleString('id-ID') : '',
        title: String(item.title || 'Notifikasi'),
        iconSource: require('../assets/Mahasiswa/mail.png'),
        iconBg: '#EBF4FA',
        iconTint: '#0A2942',
        unread: !item.is_read,
        bodyParts: [{ text: String(item.message || '') }],
      }));
      setNotifications(mapped);
    } catch (error: any) {
      setNotifications([]);
      setLoadError(error?.message || 'Gagal memuat notifikasi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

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
    notificationsApi.markRead(target.id).then(() => {
      setNotifications(prev => prev.map(item => item.id === target.id ? { ...item, unread: false } : item));
    }).catch(() => undefined);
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

  if (loading) {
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

        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.loadingText}>Memuat notifikasi...</Text>
        </View>
      </View>
    );
  }

  if (loadError) {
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

        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{loadError}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            activeOpacity={0.8}
            onPress={loadNotifications}>
            <Text style={styles.retryButtonText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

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

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingImage: {
    width: 80,
    height: 80,
    marginBottom: 12,
  },
  loadingText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#64748B',
  },

  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  errorText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#DC2626',
    marginBottom: 12,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  retryButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
});