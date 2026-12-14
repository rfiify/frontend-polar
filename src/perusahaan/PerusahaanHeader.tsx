import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { notificationsApi } from '../services/notifications.api';

// ============================================================
// ASSETS
// ============================================================

const iconBell = require('../assets/iconBell.png');
const iconProfile = require('../assets/iconProfile.png');
const logoPolar = require('../assets/perusahaan/logoPolar.png');

// ============================================================
// SAFE AREA STATUS BAR
// ============================================================

const topInset =
  Platform.OS === 'android'
    ? StatusBar.currentHeight || 0
    : 0;

// ============================================================
// COMPONENT HEADER
// ============================================================

const PerusahaanHeader = ({
  navigation,
  title,
}: any) => {
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    let mounted = true;
    const loadUnread = () => {
      notificationsApi
        .unreadCount()
        .then(res => {
          const count = res?.data?.unread_count ?? (res as any)?.unread_count;
          if (mounted && typeof count === 'number') {
            setUnreadCount(count);
          }
        })
        .catch(() => null);
    };
    loadUnread();
    const unsub = navigation?.addListener?.('focus', loadUnread);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  // ==========================================================
  // STATUS BAR
  // ==========================================================

  useEffect(() => {
    StatusBar.setBarStyle('dark-content', true);

    if (Platform.OS === 'android') {
      if (typeof StatusBar.setBackgroundColor === 'function') {
        StatusBar.setBackgroundColor('#F7F9FC');
      }

      if (typeof StatusBar.setTranslucent === 'function') {
        StatusBar.setTranslucent(true);
      }
    }
  }, []);

  return (
    <View style={styles.headerContainer}>

      {/* ======================================================
          STATUS BAR
          ====================================================== */}

      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor="transparent"
      />

      {/* ======================================================
          HEADER
          ====================================================== */}

      <View style={styles.header}>

        {/* ======================================================
            BAGIAN KIRI
            ====================================================== */}

        <View style={styles.leftContainer}>

          {/* LOGO POLAR */}
          <Image
            source={logoPolar}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* NAMA + TITLE */}
          <View style={styles.brandContainer}>

            {/* BARIS POLAR + MITRA */}
            <View style={styles.brandRow}>

              <Text style={styles.brandText}>
                POLAR
              </Text>

              <View style={styles.mitraBadge}>
                <Text style={styles.mitraText}>
                  Mitra
                </Text>
              </View>

            </View>

            {/* TITLE HALAMAN */}
            <Text style={styles.title}>
              {title}
            </Text>

          </View>

        </View>

        {/* ======================================================
            BAGIAN KANAN
            ====================================================== */}

        <View style={styles.rightContainer}>

          {/* NOTIFIKASI */}
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.notificationButton}
            onPress={() =>
              navigation.navigate('NotifikasiPerusahaan')
            }
          >
            <Image
              source={iconBell}
              style={styles.notificationIcon}
              resizeMode="contain"
            />

            {/* BADGE */}
            {unreadCount > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>
                  {unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* PROFILE */}
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.profileButton}
            onPress={() =>
              navigation.navigate('ProfilPerusahaan')
            }
          >
            <View style={styles.profileCircle}>
              <Image
                source={iconProfile}
                style={styles.profileIcon}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  );
};

// ============================================================
// STYLESHEET
// ============================================================

const styles = StyleSheet.create({

  // ==========================================================
  // HEADER CONTAINER
  // ==========================================================

  headerContainer: {
    backgroundColor: '#F7F9FC',
  },

  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    height: 78 + topInset,

    paddingTop: topInset,
    paddingHorizontal: 20,

    backgroundColor: '#F7F9FC',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // ==========================================================
  // LEFT
  // ==========================================================

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  // ==========================================================
  // LOGO POLAR
  // ==========================================================

  logo: {
    width: 38,
    height: 38,

    marginRight: 10,
  },

  // ==========================================================
  // BRAND
  // ==========================================================

  brandContainer: {
    justifyContent: 'center',
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  brandText: {
    color: '#142F42',

    fontSize: 17,
    fontWeight: '800',

    lineHeight: 20,
  },

  // ==========================================================
  // MITRA BADGE
  // ==========================================================

  mitraBadge: {
    marginLeft: 6,

    paddingHorizontal: 7,
    paddingVertical: 2,

    borderRadius: 5,

    backgroundColor: '#B9DDED',
  },

  mitraText: {
    color: '#31769A',

    fontSize: 8,
    fontWeight: '700',
  },

  // ==========================================================
  // PAGE TITLE
  // ==========================================================

  title: {
    color: '#142F42',

    fontSize: 13,
    fontWeight: '600',

    marginTop: 1,

    lineHeight: 16,
  },

  // ==========================================================
  // RIGHT
  // ==========================================================

  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    marginLeft: 10,
  },

  // ==========================================================
  // NOTIFICATION
  // ==========================================================

  notificationButton: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 4,
  },

  notificationIcon: {
    width: 23,
    height: 23,
  },

  notificationBadge: {
    position: 'absolute',

    top: 3,
    right: 1,

    minWidth: 14,
    height: 14,

    paddingHorizontal: 3,

    borderRadius: 7,

    backgroundColor: '#D82F3D',

    borderWidth: 1.5,
    borderColor: '#F7F9FC',

    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadgeText: {
    color: '#FFFFFF',

    fontSize: 7,
    fontWeight: '800',
  },

  // ==========================================================
  // PROFILE
  // ==========================================================

  profileButton: {
    width: 38,
    height: 38,

    alignItems: 'center',
    justifyContent: 'center',
  },

  // BULATAN PROFILE
  profileCircle: {
    width: 30,
    height: 30,

    borderRadius: 15,

    backgroundColor: '#173B57',

    alignItems: 'center',
    justifyContent: 'center',
  },

  // ICON ORANG
  profileIcon: {
    width: 15,
    height: 15,

    tintColor: '#FFFFFF',
  },

});

export default PerusahaanHeader;