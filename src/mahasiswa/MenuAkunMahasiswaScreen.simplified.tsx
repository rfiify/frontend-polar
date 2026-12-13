import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../auth/AuthContext';
import { profileApi } from '../services/profile.api';
import HeaderMahasiswa from './HeaderMahasiswa';
import NavbarMahasiswa, { NavTabKey } from './NavbarMahasiswa';

export default function MenuAkunMahasiswaScreen({ navigation }: { navigation?: any }) {
  const { logout } = useAuth();
  const [profile, setProfile] = useState<Record<string, any> | null>(null);
  const [gigCount, setGigCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<NavTabKey>('Menu/Akun');

  useEffect(() => {
    let mounted = true;
    Promise.all([profileApi.getAccount(), profileApi.getProfile(), profileApi.getMyGigs()])
      .then(([account, profileResult, gigs]) => {
        if (!mounted) return;
        const data = profileResult.data as Record<string, any> | null;
        setProfile(data ? { ...data, email: account.data?.email } : null);
        setGigCount(Array.isArray(gigs.data) ? gigs.data.length : 0);
      })
      .catch(() => mounted && (setProfile(null), setGigCount(0)))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  const logoutAccount = () => {
    Alert.alert('Keluar dari Akun', 'Yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar', style: 'destructive', onPress: async () => {
          await logout();
          navigation?.reset({ index: 0, routes: [{ name: 'LoginMahasiswa' }] });
        }
      },
    ]);
  };

  const handleTab = (tab: NavTabKey) => {
    setActiveTab(tab);
    const routes: Partial<Record<NavTabKey, string>> = {
      Beranda: 'BerandaMahasiswa', Lowongan: 'LowonganMahasiswa',
      Proyek: 'ProyekMahasiswa', Pesan: 'PesanMahasiswa', 'Menu/Akun': 'MenuAkunMahasiswa',
    };
    if (routes[tab]) navigation?.navigate(routes[tab]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <HeaderMahasiswa navigation={navigation} subtitle="Menu & Akun" />
      {loading ? (
        <View style={styles.center}><ActivityIndicator size="large" color="#0E6B91" /></View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.profileCard}>
            <Image
              source={profile?.profile_photo ? { uri: String(profile.profile_photo) } : require('../assets/Mahasiswa/user-badge.png')}
              style={styles.avatar}
            />
            <Text style={styles.name}>{profile?.name || 'Nama belum diisi'}</Text>
            <Text style={styles.detail}>NPM: {profile?.student_number || '-'}</Text>
            <Text style={styles.detail}>{profile?.major || profile?.address || 'Data akademik belum diisi'}</Text>
            {profile?.email ? <Text style={styles.detail}>{String(profile.email)}</Text> : null}
          </View>

          <View style={styles.statsCard}><Text style={styles.statsLabel}>Gig Saya</Text><Text style={styles.statsValue}>{gigCount}</Text></View>

          <TouchableOpacity style={styles.menuRow} onPress={() => navigation?.navigate('InformasiPribadiAkademikMahasiswa')}>
            <Text style={styles.menuTitle}>Data Diri & Akademik</Text><Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuRow} onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
            <Text style={styles.menuTitle}>Portofolio & Karya Saya</Text><Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuRow} onPress={() => navigation?.navigate('PesananTransaksiMahasiswa')}>
            <Text style={styles.menuTitle}>Pesanan & Transaksi</Text><Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuRow} onPress={() => navigation?.navigate('PusatBantuanMahasiswa')}>
            <Text style={styles.menuTitle}>Pusat Bantuan</Text><Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logout} onPress={logoutAccount}><Text style={styles.logoutText}>Keluar dari Akun</Text></TouchableOpacity>
        </ScrollView>
      )}
      <NavbarMahasiswa activeTab={activeTab} onSelectTab={handleTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' }, center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, paddingBottom: 32 }, profileCard: { backgroundColor: '#FFFFFF', borderRadius: 14, alignItems: 'center', padding: 18, borderWidth: 1, borderColor: '#E8EEF3' },
  avatar: { width: 82, height: 82, borderRadius: 41, marginBottom: 10 }, name: { fontSize: 18, fontWeight: '700', color: '#0F2942' }, detail: { marginTop: 4, color: '#64748B', textAlign: 'center' },
  statsCard: { marginTop: 12, borderRadius: 12, backgroundColor: '#EAF4FA', padding: 14 }, statsLabel: { color: '#64748B' }, statsValue: { marginTop: 4, fontSize: 24, fontWeight: '800', color: '#0E6B91' },
  menuRow: { marginTop: 12, height: 58, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8EEF3', alignItems: 'center', flexDirection: 'row', paddingHorizontal: 16 }, menuTitle: { flex: 1, color: '#0F2942', fontWeight: '600' }, chevron: { fontSize: 24, color: '#94A3B8' },
  logout: { marginTop: 18, height: 48, borderRadius: 12, backgroundColor: '#FEE2E2', alignItems: 'center', justifyContent: 'center' }, logoutText: { color: '#B91C1C', fontWeight: '700' },
});
