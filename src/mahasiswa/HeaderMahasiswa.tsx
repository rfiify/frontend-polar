import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { notificationsApi } from '../services/notifications.api';

const ASSETS = {
  logoPolar: require('../assets/Mahasiswa/header/logo-polar.png'),
  bell: require('../assets/Mahasiswa/header/ic-bell.png'),
} satisfies Record<string, ImageSourcePropType>;

const ROUTE_SUBTITLES: Record<string, string> = {
  BerandaMahasiswa: 'Beranda',
  DashboardMahasiswa: 'Beranda',
  HomeMahasiswa: 'Beranda',
  LowonganMahasiswa: 'Lowongan',
  ProyekMahasiswa: 'Proyek Saya',
  LamaranMahasiswa: 'Lamaran',
  ChatMahasiswa: 'Pesan',
  ProfilMahasiswa: 'Profil',
  NotifikasiMahasiswa: 'Notifikasi',
};

type HeaderProps = {
  navigation?: any;
  subtitle?: string;
  activeRoute?: string;
  hasUnreadNotification?: boolean;
};

function resolveSubtitle(
  navigation?: any,
  subtitle?: string,
  activeRoute?: string,
): string {
  if (subtitle && subtitle.trim().length > 0) {
    return subtitle;
  }

  const routeName =
    activeRoute ||
    navigation?.getState?.()?.routes?.[navigation.getState().index]?.name;

  if (routeName && ROUTE_SUBTITLES[routeName]) {
    return ROUTE_SUBTITLES[routeName];
  }

  return 'Beranda';
}

export default function HeaderMahasiswa({
  navigation,
  subtitle,
  activeRoute,
  hasUnreadNotification,
}: HeaderProps) {
  const currentSubtitle = resolveSubtitle(navigation, subtitle, activeRoute);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    const loadUnread = () => {
      notificationsApi
        .unreadCount()
        .then((res: any) => {
          if (mounted) {
            setUnreadCount(Number(res?.data?.unread_count ?? res?.unread_count ?? 0));
          }
        })
        .catch(() => {});
    };
    loadUnread();
    const unsub = navigation?.addListener?.('focus', loadUnread);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const showDot =
    typeof hasUnreadNotification === 'boolean'
      ? hasUnreadNotification
      : unreadCount > 0;

  return (
    <View style={styles.wrapper}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      <View style={styles.headerContainer}>
        <View style={styles.leftSection}>
          <View style={styles.logoWrapper}>
            <Image
              source={ASSETS.logoPolar}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <View>
            <Text style={styles.brandTitle}>POLAR</Text>
            <Text style={styles.brandSubtitle}>{currentSubtitle}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.notifButton}
          activeOpacity={0.7}
          onPress={() => navigation?.navigate('NotifikasiMahasiswa')}>
          {showDot && <View style={styles.redDot} />}
          <Image
            source={ASSETS.bell}
            style={styles.bellImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#F8FAFC',
    paddingTop:
      Platform.OS === 'android'
        ? Math.max(StatusBar.currentHeight || 0, 42) + 18
        : 56,
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E8EFF7',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#123447',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F2942',
    letterSpacing: -0.2,
  },
  brandSubtitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#3B6E94',
    marginTop: 1,
  },
  notifButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  redDot: {
    position: 'absolute',
    top: 5,
    left: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#B91C1C',
    zIndex: 2,
  },
  bellImage: {
    width: 22,
    height: 22,
  },
});