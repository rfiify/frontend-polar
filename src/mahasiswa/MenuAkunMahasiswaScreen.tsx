import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from '../auth/AuthContext';
import { Order, ordersApi } from '../services/orders.api';
import { Payment, paymentsApi } from '../services/payments.api';
import { profileApi } from '../services/profile.api';
import HeaderMahasiswa from './HeaderMahasiswa';
import NavbarMahasiswa, { NavTabKey } from './NavbarMahasiswa';

export const MENU_AKUN_ASSETS = {
  shield: require('../assets/Mahasiswa/shield.png'),
  avatar: require('../assets/Mahasiswa/user-badge.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  gradCap: require('../assets/Mahasiswa/grad-cap.png'),
  star: require('../assets/Mahasiswa/star.png'),
  user: require('../assets/Mahasiswa/user.png'),
  receipt: require('../assets/Mahasiswa/receipt.png'),
  wallet: require('../assets/Mahasiswa/wallet.png'),
  desain: require('../assets/Mahasiswa/desain.png'),
  support: require('../assets/Mahasiswa/support.png'),
  chevronRight: require('../assets/Mahasiswa/senkanan.png'),
  logout: require('../assets/Mahasiswa/logout.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

export default function MenuAkunMahasiswaScreen({ navigation }: Props) {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<NavTabKey>('Menu/Akun');
  const [accountEmail, setAccountEmail] = useState('');
  const [profile, setProfile] = useState<Record<string, any> | null>(null);
  const [gigs, setGigs] = useState<Record<string, any>[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<Payment[]>([]);

  useEffect(() => {
    let mounted = true;

    Promise.allSettled([
      profileApi.getAccount(),
      profileApi.getProfile(),
      profileApi.getMyGigs(),
      ordersApi.list(),
      paymentsApi.transactions(),
    ]).then(results => {
      if (!mounted) return;

      const accountResult = results[0];
      const profileResult = results[1];
      const gigsResult = results[2];
      const ordersResult = results[3];
      const transactionsResult = results[4];

      if (accountResult.status === 'fulfilled') {
        setAccountEmail(String(accountResult.value.data?.email || ''));
      }
      if (profileResult.status === 'fulfilled') {
        setProfile((profileResult.value.data as Record<string, any>) || null);
      }
      if (gigsResult.status === 'fulfilled') {
        setGigs(Array.isArray(gigsResult.value.data) ? gigsResult.value.data : []);
      }
      if (ordersResult.status === 'fulfilled') {
        setOrders(Array.isArray(ordersResult.value.data) ? ordersResult.value.data : []);
      }
      if (transactionsResult.status === 'fulfilled') {
        setTransactions(Array.isArray(transactionsResult.value.data) ? transactionsResult.value.data : []);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const name = profile?.name ? String(profile.name) : 'Tidak ada data nama';
  const npm = profile?.student_number ? String(profile.student_number) : 'Tidak ada NPM';
  const major = profile?.major || profile?.title ? String(profile.major || profile.title) : 'Tidak ada program studi';
  const semester = profile?.semester ? `Smstr ${String(profile.semester)}` : '';
  const address = String(profile?.address || '');
  const photoUri = profile?.profile_photo ? String(profile.profile_photo) : null;
  const completedOrders = orders.filter(order => String(order.status).toUpperCase() === 'COMPLETED').length;
  const activeOrders = orders.filter(order =>
    ['PENDING', 'IN_PROGRESS', 'DELIVERED', 'REVISION'].includes(String(order.status).toUpperCase()),
  ).length;
  const ratings = gigs
    .map(gig => Number(gig.average_rating || gig.rating || 0))
    .filter(rating => rating > 0);
  const profileRating = Number(profile?.average_rating || 0);
  const rating = profileRating > 0
    ? profileRating
    : ratings.length > 0
      ? ratings.reduce((sum, value) => sum + value, 0) / ratings.length
      : 0;
  const portfolioTitles = gigs
    .map(gig => String(gig.title || gig.name || ''))
    .filter(Boolean)
    .slice(0, 3);

  const bankName = String(profile?.bank_name || profile?.primary_bank || '');
  const accountNumber = String(profile?.bank_account_number || profile?.account_number || '');
  const walletName = String(profile?.wallet_name || profile?.e_wallet || '');
  const bankSummary = bankName
    ? `${bankName}${accountNumber ? ` (•••• ${accountNumber.slice(-4)})` : ''}`
    : accountNumber
      ? `Rekening (•••• ${accountNumber.slice(-4)})`
      : 'Tidak ada metode pencairan';

  const handleTabChange = (tab: NavTabKey) => {
    setActiveTab(tab);
    if (tab === 'Beranda') {
      navigation?.navigate('BerandaMahasiswa');
    } else if (tab === 'Lowongan') {
      navigation?.navigate('LowonganMahasiswa');
    } else if (tab === 'Proyek') {
      navigation?.navigate('ProyekMahasiswa');
    } else if (tab === 'Pesan') {
      navigation?.navigate('PesanMahasiswa');
    } else if (tab === 'Menu/Akun') {
      setActiveTab('Menu/Akun');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Keluar dari Akun',
      'Apakah kamu yakin ingin keluar dari POLAR?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation?.reset({
              index: 0,
              routes: [{ name: 'LoginMahasiswa' }],
            });
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <HeaderMahasiswa navigation={navigation} subtitle="Menu & Akun" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Hero Card Profil Mahasiswa */}
        <View style={styles.profileCard}>
          {/* Watermark Perisai Kanan Bawah dari Asset */}
          <Image
            source={MENU_AKUN_ASSETS.shield}
            style={styles.shieldWatermarkAsset}
            resizeMode="contain"
          />

          <View style={styles.profileTopRow}>
            {/* Foto Profil dari Asset + Centang Hijau */}
            <View style={styles.avatarWrapper}>
              <Image
                source={photoUri ? { uri: photoUri } : MENU_AKUN_ASSETS.avatar}
                style={styles.avatarImage}
                resizeMode="cover"
              />
              <View style={styles.verifiedGreenBadge}>
                <Image
                  source={MENU_AKUN_ASSETS.checkbox}
                  style={styles.verifiedGreenAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* Info Nama, NPM & Kampus */}
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{name}</Text>
              <Text style={styles.userNpm}>NPM: {npm}</Text>
              <View style={styles.campusRow}>
                <Image
                  source={MENU_AKUN_ASSETS.gradCap}
                  style={styles.campusAssetIcon}
                  resizeMode="contain"
                />
                <Text style={styles.userCampus} numberOfLines={1}>
                  {'Politeknik Negeri Lampung (Polinela)'}
                </Text>
              </View>
            </View>
          </View>

          {/* Pill Status Mahasiswa */}
          <View style={styles.roleBadgePill}>
            <View style={styles.roleGreenDot} />
            <Text style={styles.roleBadgeText}>Mahasiswa</Text>
          </View>
        </View>

        {/* Statistik Proyek Selesai */}
        <View style={styles.statsCard}>
          <Text style={styles.statsLabel}>Proyek Selesai</Text>
          <View style={styles.statsValueRow}>
            <Text style={styles.statsNumber}>{completedOrders}</Text>
            <Text style={styles.statsUnit}>Gigs</Text>
          </View>
          <View style={styles.ratingRow}>
            <Text style={styles.statsRating}>{rating ? `Rating ${rating.toFixed(1)}` : 'Belum ada rating'}</Text>
            <Image
              source={MENU_AKUN_ASSETS.star}
              style={styles.statsStarAsset}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* ==================== GRUP 1: INFORMASI PRIBADI & AKADEMIK ==================== */}
        <Text style={styles.groupTitle}>INFORMASI PRIBADI & AKADEMIK</Text>
        <View style={styles.menuGroupCard}>
          <TouchableOpacity
            style={styles.menuRow}
            activeOpacity={0.75}
            onPress={() =>
              navigation?.navigate('InformasiPribadiAkademikMahasiswa')
            }>
            <View style={styles.menuIconBox}>
              <Image
                source={MENU_AKUN_ASSETS.user}
                style={styles.menuAssetIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Data Diri & Akademik</Text>
              <Text style={styles.menuSubtitle} numberOfLines={1}>
                {name} • {major}{semester ? ` • ${semester}` : ''}
              </Text>
            </View>
            <Image
              source={MENU_AKUN_ASSETS.chevronRight}
              style={styles.menuChevronAsset}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* ==================== GRUP 2: KEUANGAN & PORTOFOLIO FREELANCE ==================== */}
        <Text style={styles.groupTitle}>KEUANGAN & PORTOFOLIO FREELANCE</Text>
        <View style={styles.menuGroupCard}>
          {/* Pesanan & Transaksi */}
          <TouchableOpacity
            style={[styles.menuRow, styles.menuRowDivider]}
            activeOpacity={0.75}
            onPress={() => navigation?.navigate('PesananTransaksiMahasiswa')}>
            <View style={styles.menuIconBox}>
              <Image
                source={MENU_AKUN_ASSETS.receipt}
                style={styles.menuAssetIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Pesanan & Transaksi</Text>
              <Text style={styles.menuSubtitle} numberOfLines={1}>
                {activeOrders} pesanan aktif • {transactions.length} transaksi
              </Text>
            </View>
            <Image
              source={MENU_AKUN_ASSETS.chevronRight}
              style={styles.menuChevronAsset}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* M-Banking & E-Wallet */}
          <TouchableOpacity
            style={[styles.menuRow, styles.menuRowDivider]}
            activeOpacity={0.75}
            onPress={() => navigation?.navigate('MBankingEWalletMahasiswa')}>
            <View style={styles.menuIconBox}>
              <Image
                source={MENU_AKUN_ASSETS.wallet}
                style={styles.menuAssetIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>M-Banking & E-Wallet</Text>
              <Text style={styles.menuSubtitle} numberOfLines={1}>
                {walletName ? `${bankSummary} • ${walletName}` : bankSummary}
              </Text>
            </View>
            <Image
              source={MENU_AKUN_ASSETS.chevronRight}
              style={styles.menuChevronAsset}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* Portofolio & Karya Saya */}
          <TouchableOpacity
            style={styles.menuRow}
            activeOpacity={0.75}
            onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
            <View style={styles.menuIconBox}>
              <Image
                source={MENU_AKUN_ASSETS.desain}
                style={styles.menuAssetIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Portofolio & Karya Saya</Text>
              <Text style={styles.menuSubtitle} numberOfLines={1}>
                {portfolioTitles.length ? portfolioTitles.join(', ') : 'Belum ada karya di portofolio'}
              </Text>
            </View>
            <Image
              source={MENU_AKUN_ASSETS.chevronRight}
              style={styles.menuChevronAsset}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* ==================== GRUP 3: PENGATURAN & DUKUNGAN ==================== */}
        <Text style={styles.groupTitle}>PENGATURAN & DUKUNGAN</Text>
        <View style={styles.menuGroupCard}>
          <TouchableOpacity
            style={styles.menuRow}
            activeOpacity={0.75}
            onPress={() => navigation?.navigate('PusatBantuanMahasiswa')}>
            <View style={styles.menuIconBox}>
              <Image
                source={MENU_AKUN_ASSETS.support}
                style={styles.menuAssetIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuTitle}>Pusat Laporan & Bantuan</Text>
              <Text style={styles.menuSubtitle} numberOfLines={1}>
                Aduan internal kampus & keluhan mitra
              </Text>
            </View>
            <Image
              source={MENU_AKUN_ASSETS.chevronRight}
              style={styles.menuChevronAsset}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Tombol Keluar dari Akun */}
        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.8}
          onPress={handleLogout}>
          <Image
            source={MENU_AKUN_ASSETS.logout}
            style={styles.logoutAssetIcon}
            resizeMode="contain"
          />
          <Text style={styles.logoutText}>Keluar dari Akun</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Navbar Bawah */}
      <NavbarMahasiswa activeTab={activeTab} onSelectTab={handleTabChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 32,
  },

  // HERO PROFILE CARD
  profileCard: {
    backgroundColor: '#06263D',
    borderRadius: 18,
    padding: 17,
    marginBottom: 14,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#06263D',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 7,
    elevation: 2,
  },
  shieldWatermarkAsset: {
    position: 'absolute',
    right: -14,
    bottom: -18,
    width: 122,
    height: 122,
    tintColor: '#FFFFFF',
    opacity: 0.1,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#4B82A8',
    backgroundColor: '#CBD5E1',
  },
  verifiedGreenBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 21,
    height: 21,
    borderRadius: 10.5,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedGreenAsset: {
    width: 10.5,
    height: 10.5,
    tintColor: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: 'Inter-Bold',
    fontSize: 18.5,
    color: '#FFFFFF',
  },
  userNpm: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 2,
  },
  campusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  campusAssetIcon: {
    width: 14,
    height: 14,
    tintColor: '#94A3B8',
  },
  userCampus: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#94A3B8',
  },
  roleBadgePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    paddingHorizontal: 11,
    paddingVertical: 4.5,
    borderRadius: 20,
    gap: 6,
  },
  roleGreenDot: {
    width: 7.5,
    height: 7.5,
    borderRadius: 3.75,
    backgroundColor: '#34D399',
  },
  roleBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#34D399',
  },

  // STATS CARD
  statsCard: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    marginBottom: 18,
    minWidth: 122,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  statsLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: '#64748B',
  },
  statsValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
    marginTop: 2,
  },
  statsNumber: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  statsUnit: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  statsRating: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#2563EB',
  },
  statsStarAsset: {
    width: 11.5,
    height: 11.5,
    tintColor: '#2563EB',
  },

  // MENU GROUPS
  groupTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#64748B',
    letterSpacing: 0.6,
    marginBottom: 9,
    marginTop: 4,
  },
  menuGroupCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 15,
    gap: 13,
  },
  menuRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#06263D',
  },
  menuTextCol: {
    flex: 1,
  },
  menuTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  menuSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  menuChevronAsset: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
  },

  // LOGOUT BUTTON
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FDE8E8',
    borderRadius: 13,
    paddingVertical: 14.5,
    marginTop: 6,
    gap: 8,
  },
  logoutAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#DC2626',
  },
  logoutText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#DC2626',
  },
});