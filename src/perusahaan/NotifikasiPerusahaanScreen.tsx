import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
} from 'react-native';

import PerusahaanNavbar from './PerusahaanNavbar';
import {
  FilterKey,
  NotificationItem,
  useNotifications,
} from './NotificationContext';

/* ============================================================
   ASSETS NOTIFIKASI PERUSAHAAN
   ============================================================ */

const iconTandaiSemua = require('../assets/perusahaan/iconTandaiSemua.png');
const iconKalendar = require('../assets/perusahaan/iconKalendar.png');
const iconMore = require('../assets/perusahaan/iconMore.png');

const NotifikasiPerusahaanScreen = ({navigation}: any) => {
  const {notifications, markAsRead, markAllAsRead} = useNotifications();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications],
  );

  const pelamarCount = useMemo(
    () => notifications.filter((item) => item.category === 'pelamar').length,
    [notifications],
  );

  const mbkmCount = useMemo(
    () => notifications.filter((item) => item.category === 'mbkm').length,
    [notifications],
  );

  const filteredNotifications = useMemo(() => {
    if (activeFilter === 'all') {
      return notifications;
    }
    return notifications.filter((item) => item.category === activeFilter);
  }, [notifications, activeFilter]);

  const todayNotifications = useMemo(
    () => filteredNotifications.filter((item) => item.section === 'today'),
    [filteredNotifications],
  );

  const yesterdayNotifications = useMemo(
    () => filteredNotifications.filter((item) => item.section === 'yesterday'),
    [filteredNotifications],
  );

  const handleNotificationPress = (item: NotificationItem) => {
    markAsRead(item.id);

    if (item.targetScreen) {
      navigation.navigate(item.targetScreen);
    }
  };

  const renderNotificationCard = (item: NotificationItem, isLast = false) => {
    const CardWrapper: any = item.targetScreen ? TouchableOpacity : View;

    return (
      <CardWrapper
        key={item.id}
        {...(item.targetScreen
          ? {
              activeOpacity: 0.8,
              onPress: () => handleNotificationPress(item),
            }
          : {})}
        style={isLast ? styles.notificationCardLast : styles.notificationCard}>
        {item.avatar ? (
          <View style={styles.avatarContainer}>
            <Image
              source={item.avatar}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
        ) : (
          <View style={styles.iconContainer}>
            <Image
              source={item.icon}
              style={styles.notificationImage}
              resizeMode="contain"
            />
          </View>
        )}

        <View style={styles.notificationBody}>
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.tag}</Text>
            </View>

            {item.unread && <View style={styles.unreadSmallDot} />}
          </View>

          <Text style={styles.timeText}>{item.time}</Text>

          <Text style={styles.notificationTitle}>{item.title}</Text>

          <Text style={styles.description}>{item.description}</Text>

          {item.hasStatisticLink && (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.statisticButton}>
              <Text style={styles.statisticText}>
                Lihat Statistik Lowongan →
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.moreButton}>
          <Image
            source={iconMore}
            style={styles.moreIcon}
            resizeMode="contain"
          />
        </View>
      </CardWrapper>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7F9FC"
      />

      <View style={styles.container}>

        {/* ==================================================
            HEADER
            ================================================== */}

        <View style={styles.header}>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>
              ‹
            </Text>
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>

            <Text style={styles.headerTitle}>
              Notifikasi
            </Text>

            <Text style={styles.headerSubtitle}>
              POLAR Perusahaan
            </Text>

          </View>

        </View>


        {/* ==================================================
            CONTENT
            ================================================== */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}>

          {/* ==================================================
              UNREAD + TANDAI SEMUA
              ================================================== */}

          <View style={styles.topActionRow}>

            <View style={styles.unreadContainer}>

              <View style={styles.unreadBlueDot} />

              <Text style={styles.unreadText}>
                {unreadCount} Notifikasi Belum Dibaca
              </Text>

            </View>


            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.markAllButton}
              onPress={markAllAsRead}>

              <Image
                source={iconTandaiSemua}
                style={styles.markAllIcon}
                resizeMode="contain"
              />

              <Text style={styles.markAllText}>
                Tandai Semua Dibaca
              </Text>

            </TouchableOpacity>

          </View>


          {/* ==================================================
              FILTER
              ================================================== */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterContainer}>

            {/* SEMUA */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={
                activeFilter === 'all' ? styles.filterActive : styles.filterItem
              }
              onPress={() => setActiveFilter('all')}>

              <Text
                style={
                  activeFilter === 'all'
                    ? styles.filterActiveText
                    : styles.filterText
                }>
                Semua
              </Text>

              <View
                style={
                  activeFilter === 'all'
                    ? styles.activeBadge
                    : styles.filterBadge
                }>

                <Text
                  style={
                    activeFilter === 'all'
                      ? styles.activeBadgeText
                      : styles.filterBadgeText
                  }>
                  {notifications.length}
                </Text>

              </View>

            </TouchableOpacity>


            {/* PELAMAR MASUK */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={
                activeFilter === 'pelamar'
                  ? styles.filterActive
                  : styles.filterItem
              }
              onPress={() => setActiveFilter('pelamar')}>

              <Text
                style={
                  activeFilter === 'pelamar'
                    ? styles.filterActiveText
                    : styles.filterText
                }>
                Pelamar Masuk
              </Text>

              <View
                style={
                  activeFilter === 'pelamar'
                    ? styles.activeBadge
                    : styles.filterBadge
                }>

                <Text
                  style={
                    activeFilter === 'pelamar'
                      ? styles.activeBadgeText
                      : styles.filterBadgeText
                  }>
                  {pelamarCount}
                </Text>

              </View>

            </TouchableOpacity>


            {/* MBKM & DPL */}

            <TouchableOpacity
              activeOpacity={0.8}
              style={
                activeFilter === 'mbkm'
                  ? styles.filterActive
                  : styles.filterItem
              }
              onPress={() => setActiveFilter('mbkm')}>

              <Text
                style={
                  activeFilter === 'mbkm'
                    ? styles.filterActiveText
                    : styles.filterText
                }>
                MBKM & DPL
              </Text>

              <View
                style={
                  activeFilter === 'mbkm'
                    ? styles.activeBadge
                    : styles.filterBadge
                }>

                <Text
                  style={
                    activeFilter === 'mbkm'
                      ? styles.activeBadgeText
                      : styles.filterBadgeText
                  }>
                  {mbkmCount}
                </Text>

              </View>

            </TouchableOpacity>

          </ScrollView>


          {/* ==================================================
              HARI INI
              ================================================== */}

          {todayNotifications.length > 0 && (
            <>
              <View style={styles.sectionHeader}>

                <View style={styles.sectionLeft}>

                  <Image
                    source={iconKalendar}
                    style={styles.calendarIcon}
                    resizeMode="contain"
                  />

                  <Text style={styles.sectionTitle}>
                    Hari Ini
                  </Text>

                </View>

                <Text style={styles.sectionCount}>
                  {todayNotifications.length} Baru
                </Text>

              </View>

              {todayNotifications.map((item) => renderNotificationCard(item))}
            </>
          )}


          {/* ==================================================
              KEMARIN
              ================================================== */}

          {yesterdayNotifications.length > 0 && (
            <>
              <View style={styles.sectionHeaderYesterday}>

                <View style={styles.sectionLeft}>

                  <Text style={styles.historyIcon}>
                    ◔
                  </Text>

                  <Text style={styles.sectionTitleYesterday}>
                    Kemarin
                  </Text>

                </View>

                <Text style={styles.sectionCount}>
                  {yesterdayNotifications.length} Notifikasi
                </Text>

              </View>

              {yesterdayNotifications.map((item, index) =>
                renderNotificationCard(
                  item,
                  index === yesterdayNotifications.length - 1,
                ),
              )}
            </>
          )}

          {filteredNotifications.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                Belum ada notifikasi untuk kategori ini.
              </Text>
            </View>
          )}

        </ScrollView>


        {/* ==================================================
            NAVBAR PERUSAHAAN
            ================================================== */}

        <PerusahaanNavbar
          navigation={navigation}
          activeScreen="NotifikasiPerusahaan"
        />

      </View>

    </SafeAreaView>
  );
};


const styles = StyleSheet.create({

  /* ==========================================================
     BASIC
     ========================================================== */

  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },


  /* ==========================================================
     HEADER
     ========================================================== */

  header: {
    height: 125,
    paddingHorizontal: 20,
    paddingTop: 35,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
  },

  backButton: {
    width: 30,
    height: 46,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 5,
  },

  backArrow: {
    color: '#183B4F',
    fontSize: 38,
    fontWeight: '300',
    lineHeight: 42,
  },

  headerTextContainer: {
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#142F42',
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 25,
  },

  headerSubtitle: {
    color: '#31769A',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 3,
  },


  /* ==========================================================
     SCROLL
     ========================================================== */

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 21,
    paddingBottom: 20,
  },


  /* ==========================================================
     TOP ACTION
     ========================================================== */

  topActionRow: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  unreadContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  unreadBlueDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#8DD5F2',
    marginRight: 6,
  },

  unreadText: {
    color: '#414D54',
    fontSize: 14,
    fontWeight: '500',
  },

  markAllButton: {
    height: 46,
    paddingHorizontal: 15,
    borderRadius: 24,
    backgroundColor: '#D9EDFC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  markAllIcon: {
    width: 17,
    height: 17,
    marginRight: 6,
  },

  markAllText: {
    color: '#194A66',
    fontSize: 12,
    fontWeight: '700',
  },


  /* ==========================================================
     FILTER
     ========================================================== */

  filterScroll: {
    marginHorizontal: -21,
    marginBottom: 11,
  },

  filterContainer: {
    paddingHorizontal: 21,
    gap: 8,
  },

  filterActive: {
    height: 46,
    paddingHorizontal: 15,
    borderRadius: 24,
    backgroundColor: '#00334E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterActiveText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  activeBadge: {
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: '#9EDCF6',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  activeBadgeText: {
    color: '#174A66',
    fontSize: 11,
    fontWeight: '800',
  },

  filterItem: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 21,
    backgroundColor: '#E4F1FC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterText: {
    color: '#25455A',
    fontSize: 12,
    fontWeight: '600',
  },

  filterBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D1E7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  filterBadgeText: {
    color: '#32627A',
    fontSize: 10.5,
    fontWeight: '800',
  },


  /* ==========================================================
     SECTION
     ========================================================== */

  sectionHeader: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionHeaderYesterday: {
    height: 40,
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  calendarIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  },

  historyIcon: {
    color: '#50595F',
    fontSize: 18,
    marginRight: 6,
  },

  sectionTitle: {
    color: '#244D66',
    fontSize: 14,
    fontWeight: '800',
  },

  sectionTitleYesterday: {
    color: '#4C555B',
    fontSize: 14,
    fontWeight: '800',
  },

  sectionCount: {
    color: '#5B6368',
    fontSize: 11,
    fontWeight: '500',
  },


  /* ==========================================================
     NOTIFICATION CARD
     ========================================================== */

  notificationCard: {
    minHeight: 190,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E9EDF0',
    marginBottom: 10,
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 12,
    paddingRight: 9,
    flexDirection: 'row',
    position: 'relative',
  },

  notificationCardLast: {
    minHeight: 225,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E9EDF0',
    marginBottom: 8,
    paddingTop: 14,
    paddingBottom: 14,
    paddingLeft: 12,
    paddingRight: 9,
    flexDirection: 'row',
    position: 'relative',
  },


  /* ==========================================================
     AVATAR
     ========================================================== */

  avatarContainer: {
    width: 42,
    alignItems: 'center',
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DCE7EC',
  },


  /* ==========================================================
     ICON
     ========================================================== */

  iconContainer: {
    width: 42,
    alignItems: 'center',
  },

  notificationImage: {
    width: 37,
    height: 37,
  },


  /* ==========================================================
     BODY
     ========================================================== */

  notificationBody: {
    flex: 1,
    minWidth: 0,
    marginLeft: 9,
    paddingRight: 17,
  },

  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 20,
  },

  tag: {
    alignSelf: 'flex-start',
    backgroundColor: '#E7F1FA',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  tagText: {
    color: '#255876',
    fontSize: 10.5,
    fontWeight: '700',
  },

  unreadSmallDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#123F5B',
    marginLeft: 6,
  },

  timeText: {
    color: '#687278',
    fontSize: 11.5,
    lineHeight: 15,
    marginTop: 3,
  },

  notificationTitle: {
    color: '#183247',
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 23,
    marginTop: 7,
  },

  description: {
    color: '#5C656B',
    fontSize: 13.5,
    fontWeight: '400',
    lineHeight: 19,
    marginTop: 5,
  },


  /* ==========================================================
     MORE
     ========================================================== */

  moreButton: {
    position: 'absolute',
    right: 6,
    top: 10,
    width: 24,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },

  moreIcon: {
    width: 18,
    height: 18,
  },


  /* ==========================================================
     STATISTIC
     ========================================================== */

  statisticButton: {
    alignSelf: 'flex-start',
    marginTop: 9,
  },

  statisticText: {
    color: '#26739A',
    fontSize: 12,
    fontWeight: '600',
  },


  /* ==========================================================
     EMPTY STATE
     ========================================================== */

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E9EDF0',
    padding: 20,
    alignItems: 'center',
    marginTop: 8,
  },

  emptyText: {
    color: '#5C656B',
    fontSize: 13.5,
    fontWeight: '500',
  },

});

export default NotifikasiPerusahaanScreen;