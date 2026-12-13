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
import { notificationsApi } from '../../services/notifications.api';

const iconBell = require('../../assets/klien/header/iconBell.png');
const iconProfile = require('../../assets/klien/header/iconProfile.png');
const logoPolar = require('../../assets/klien/header/logoPolar.png');

const statusBarHeight =
  Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 12;
const extraTopOffset = Platform.OS === 'android' ? 20 : 10;
const topInset = statusBarHeight + extraTopOffset;

export default function KlienHeader({
  navigation,
  title,
}: {
  title?: string;
  navigation: any;
}) {
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    let mounted = true;
    const loadUnread = () => {
      notificationsApi
        .unreadCount()
        .then(res => {
          if (mounted && typeof res?.unread_count === 'number') {
            setUnreadCount(res.unread_count);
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
      <StatusBar
        barStyle="dark-content"
        translucent={true}
        backgroundColor="transparent"
      />

      <View style={styles.header}>
        {/* LEFT */}
        <View style={styles.leftContainer}>
          <Image
            source={logoPolar}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.brandContainer}>
            <View style={styles.brandRow}>
              <Text style={styles.brandText}>POLAR</Text>

              <View style={styles.klienBadge}>
                <Text style={styles.klienText}>Klien</Text>
              </View>
            </View>

            <Text style={styles.title}>{title}</Text>
          </View>
        </View>

        {/* RIGHT */}
        <View style={styles.rightContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.notificationButton}
            onPress={() => navigation.navigate('KlienNotifikasi')}>
            <Image
              source={iconBell}
              style={styles.notificationIcon}
              resizeMode="contain"
            />

            {unreadCount > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.profileButton}
            onPress={() => navigation.navigate('KlienProfil')}>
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
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#F7F9FC',
  },

  header: {
    minHeight: 74 + topInset,
    paddingTop: topInset,
    paddingBottom: 12,
    paddingHorizontal: 20,
    backgroundColor: '#F7F9FC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  logo: {
    width: 38,
    height: 38,
    marginRight: 10,
  },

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

  klienBadge: {
    marginLeft: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
    backgroundColor: '#B9DDED',
  },

  klienText: {
    color: '#31769A',
    fontSize: 8,
    fontWeight: '700',
  },

  title: {
    color: '#142F42',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 1,
    lineHeight: 16,
  },

  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },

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

  profileButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#173B57',
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileIcon: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
});