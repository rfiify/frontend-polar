import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { gigsApi } from '../services/gigs.api';

const avatars: ImageSourcePropType[] = [
  require('../assets/kandidat/bagusPratama.png'),
  require('../assets/kandidat/nandaPutriLestari.png'),
  require('../assets/kandidat/dimasAryaSaputra.png'),
  require('../assets/kandidat/sitiRahmawati.png'),
];

const ICONS = {
  back: require('../assets/klien/klienDetailTalenta/arrow-left.png'),
  verified: require('../assets/klien/klienDetailTalenta/verified-badge.png'),
  star: require('../assets/klien/klienDetailTalenta/star.png'),
  folderStar: require('../assets/klien/klienDetailTalenta/folder-star.png'),
  externalLink: require('../assets/klien/klienDetailTalenta/external-link.png'),
  lock: require('../assets/klien/klienDetailTalenta/lock.png'),
  phone: require('../assets/klien/klienDetailTalenta/smartphone.png'),
  chat: require('../assets/klien/klienDetailTalenta/chat.png'),
  send: require('../assets/klien/klienDetailTalenta/send.png'),
};

const PORTFOLIO_IMAGES = {
  kopiKrakatau: require('../assets/klien/klienDetailTalenta/kopi-krakatau.png'),
  rekamMedis: require('../assets/klien/klienDetailTalenta/rekam-medis.png'),
  presensiRfid: require('../assets/klien/klienDetailTalenta/presensi-rfid.png'),
};

type PortfolioCardItem = {
  id: string;
  title: string;
  stackLabel: string;
  description: string;
  role: string;
  verificationLabel: string;
  badgeText: string;
  badgeVariant: 'dark' | 'light';
  badgeIcon: ImageSourcePropType;
  bannerImage: ImageSourcePropType;
};

const DEFAULT_PORTFOLIOS: PortfolioCardItem[] = [
  {
    id: '1',
    title: 'Platform E-Commerce Kopi Krakatau',
    stackLabel: 'React +\nMidtrans',
    description:
      'Membangun arsitektur frontend toko daring Tefactory Polinela dengan integrasi payment gateway dan pelacakan resi otomatis.',
    role: 'Peran: Lead Frontend',
    verificationLabel: 'Verified Mitra Polinela',
    badgeText: 'Live Demo',
    badgeVariant: 'dark',
    badgeIcon: ICONS.externalLink,
    bannerImage: PORTFOLIO_IMAGES.kopiKrakatau,
  },
  {
    id: '2',
    title: 'Rekam Medis Klinik Kampus Polinela',
    stackLabel: 'Tailwind +\nREST',
    description:
      'Digitalisasi 1.200 rekam medis mahasiswa dan staf pengajar dengan proteksi akses berjenjang dan laporan riwayat kesehatan instan.',
    role: 'Peran: UI Engineer',
    verificationLabel: 'Uji Coba Lapangan TRPL',
    badgeText: 'Sistem Internal',
    badgeVariant: 'light',
    badgeIcon: ICONS.lock,
    bannerImage: PORTFOLIO_IMAGES.rekamMedis,
  },
  {
    id: '3',
    title: 'Presensi RFID & Geofencing Kampus',
    stackLabel: 'Flutter\nMobile',
    description:
      'Aplikasi presensi praktikum presisi tinggi berbasis radius koordinat GPS dan pemindaian kartu tanda mahasiswa NFC/RFID.',
    role: 'Peran: Mobile Developer',
    verificationLabel: 'Proyek R&D Mandiri',
    badgeText: 'Flutter App',
    badgeVariant: 'dark',
    badgeIcon: ICONS.phone,
    bannerImage: PORTFOLIO_IMAGES.presensiRfid,
  },
];

export default function KlienDetailTalentaScreen({ navigation, route }: any) {
  const [talent, setTalent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setNotFound(false);

    gigsApi.detail(route.params?.id)
      .then(response => {
        if (!mounted) return;
        const d: any = response.data || null;
        if (d) {
          setTalent({
            ...d,
            id: d.id_service ?? d.id,
            name: d.student_name || d.title || d.name || 'Mahasiswa POLAR',
            major: d.student_major || d.category || '-',
            user_id: d.student_user_id || d.seller_student_id || d.user_id,
          });
          setNotFound(false);
        } else {
          setTalent(null);
          setNotFound(true);
        }
      })
      .catch(() => {
        if (!mounted) return;
        setTalent(null);
        setNotFound(true);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, [route.params?.id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.notFound}>Memuat detail talenta...</Text>
      </SafeAreaView>
    );
  }

  if (!talent || notFound) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.notFound}>Talenta tidak ditemukan</Text>
      </SafeAreaView>
    );
  }

  const avatarSource = talent.profile_photo
    ? { uri: talent.profile_photo }
    : avatars[0];

  const nimText = talent.student_number || '-';
  const prodiSemesterText = talent.major || talent.title || 'Program studi belum diisi';
  const reviewCount = Number(talent.total_reviews || 0);
  const onTimeText = `${talent.completed_projects || 0} proyek selesai`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBackBtn}
          activeOpacity={0.75}
          onPress={() => navigation.goBack()}>
          <Image source={ICONS.back} style={styles.headerBackIcon} resizeMode="contain" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Mahasiswa</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileCard}>
          <View style={styles.avatarBox}>
            <Image source={avatarSource} style={styles.avatarImg} resizeMode="cover" />
            <View
              style={[
                styles.onlineStatusDot,
                !(talent.gigs || []).some((gig: any) => gig.status === 'active') && styles.offlineStatusDot,
              ]}
            />
          </View>

          <View style={styles.profileInfoCol}>
            <View style={styles.nameVerifiedRow}>
              <Text style={styles.studentName} numberOfLines={1}>
                {talent.name}
              </Text>
              <View style={styles.verifiedPill}>
                <Image
                  source={ICONS.verified}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedText}>Terverifikasi</Text>
              </View>
            </View>

            <Text style={styles.academicSubText}>
              NIM {nimText} • {prodiSemesterText}
            </Text>

            <View style={styles.ratingRow}>
              <Image source={ICONS.star} style={styles.starIcon} resizeMode="contain" />
              <Text style={styles.ratingScore}>{Number(talent.average_rating || 0).toFixed(1)}</Text>
              <Text style={styles.reviewCountText}>({reviewCount} ulasan mitra)</Text>
              <Text style={styles.bulletDot}>•</Text>
            </View>

            <Text style={styles.onTimeText}>{onTimeText}</Text>
          </View>
        </View>

        <View style={styles.sectionHeaderRow}>
          <Image
            source={ICONS.folderStar}
            style={styles.sectionHeaderIcon}
            resizeMode="contain"
          />
          <Text style={styles.sectionHeaderTitle}>Portofolio Terverifikasi TEFA</Text>
        </View>

        {(talent.portfolios || []).map((item: any) => (
          <TouchableOpacity
            key={item.id}
            style={styles.portfolioCard}
            activeOpacity={0.85}
            onPress={() => {
              if (item.project_url) Linking.openURL(item.project_url);
            }}>
            <View style={styles.bannerWrapper}>
              {item.file_url ? (
                <Image source={{ uri: item.file_url }} style={styles.bannerImage} resizeMode="cover" />
              ) : (
                <View style={[styles.bannerImage, { backgroundColor: '#DCEAF5', alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={styles.stackPillText}>Portofolio Mahasiswa</Text>
                </View>
              )}
              <View style={[styles.bannerBadge, styles.bannerBadgeDark]}>
                <Text style={[styles.bannerBadgeText, styles.bannerBadgeTextLight]}>LIHAT PORTOFOLIO</Text>
              </View>
            </View>

            <View style={styles.portfolioTitleRow}>
              <Text style={styles.portfolioTitle}>{item.title}</Text>
            </View>

            <Text style={styles.portfolioDesc}>{item.description || 'Belum ada deskripsi portofolio.'}</Text>

            <View style={styles.portfolioFooterRow}>
              <Text style={styles.roleText}>Mahasiswa Terverifikasi</Text>
              {item.project_url ? <Text style={styles.mitraStatusText}>Buka tautan proyek</Text> : null}
            </View>
          </TouchableOpacity>
        ))}

        {(talent.portfolios || []).length === 0 && (
          <View style={styles.portfolioCard}><Text style={styles.portfolioDesc}>Belum ada portofolio yang dipublikasikan.</Text></View>
        )}

        <View style={{ height: 18 }} />
      </ScrollView>

      <View style={styles.bottomActionBar}>
        <TouchableOpacity
          style={styles.chatButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('KlienChat', { talentId: talent.id, recipientId: talent.user_id, freelancerName: talent.name, freelancerRole: talent.title || talent.major })}>
          <Image source={ICONS.chat} style={styles.chatIcon} resizeMode="contain" />
          <Text style={styles.chatButtonText}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.offerButton}
          activeOpacity={0.88}
          onPress={() => navigation.navigate('TawarkanProyek', { talentId: talent.id, recipientId: talent.user_id, gigId: (talent.gigs || []).find((gig: any) => gig.status === 'active')?.id })}>
          <Image source={ICONS.send} style={styles.offerIcon} resizeMode="contain" />
          <Text style={styles.offerButtonText}>Tawarkan Proyek</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },
  notFound: {
    textAlign: 'center',
    marginTop: 80,
    color: '#596771',
    fontSize: 14,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 14 : 16,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EBF2F8',
    gap: 12,
  },
  headerBackBtn: {
    padding: 4,
  },
  headerBackIcon: {
    width: 18,
    height: 18,
    tintColor: '#0A2942',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0A2942',
  },

  scrollView: {
    flex: 1,
    backgroundColor: '#FAFCFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 14,
    gap: 12,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  avatarBox: {
    width: 62,
    height: 62,
    position: 'relative',
  },
  avatarImg: {
    width: 62,
    height: 62,
    borderRadius: 12,
    backgroundColor: '#E7F0F6',
  },
  onlineStatusDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: '#5EEAD4',
    borderWidth: 2,
    borderColor: '#0A2942',
  },
  offlineStatusDot: {
    backgroundColor: '#94A3B8',
    borderColor: '#FFFFFF',
  },
  profileInfoCol: {
    flex: 1,
  },
  nameVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 3,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    flexShrink: 1,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3EFFC',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  verifiedIcon: {
    width: 11,
    height: 11,
    tintColor: '#2B6CB0',
  },
  verifiedText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },
  academicSubText: {
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  starIcon: {
    width: 12,
    height: 12,
    tintColor: '#F59E0B',
  },
  ratingScore: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
  },
  reviewCountText: {
    fontSize: 11.5,
    color: '#64748B',
  },
  bulletDot: {
    fontSize: 11,
    color: '#CBD5E1',
    marginLeft: 2,
  },
  onTimeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },

  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 18,
    marginBottom: 12,
  },
  sectionHeaderIcon: {
    width: 17,
    height: 17,
    tintColor: '#0A2942',
  },
  sectionHeaderTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },

  portfolioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 12,
    marginBottom: 14,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  bannerWrapper: {
    width: '100%',
    height: 148,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E2E8F0',
    marginBottom: 12,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  bannerBadgeDark: {
    backgroundColor: 'rgba(15, 39, 61, 0.88)',
  },
  bannerBadgeLight: {
    backgroundColor: 'rgba(219, 234, 254, 0.94)',
  },
  bannerBadgeIcon: {
    width: 11,
    height: 11,
  },
  bannerBadgeIconLight: {
    tintColor: '#FFFFFF',
  },
  bannerBadgeIconDark: {
    tintColor: '#0A2942',
  },
  bannerBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  bannerBadgeTextLight: {
    color: '#FFFFFF',
  },
  bannerBadgeTextDark: {
    color: '#0A2942',
  },

  portfolioTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },
  portfolioTitle: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 20,
  },
  stackPill: {
    backgroundColor: '#DCEBFA',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    minWidth: 82,
  },
  stackPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#0A2942',
    lineHeight: 14,
  },
  portfolioDesc: {
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 17,
    marginBottom: 12,
  },
  portfolioFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 2,
  },
  roleText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#334155',
  },
  mitraStatusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2B6CB0',
  },

  bottomActionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 10,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DCEBFA',
    height: 46,
    paddingHorizontal: 18,
    borderRadius: 12,
    gap: 7,
  },
  chatIcon: {
    width: 16,
    height: 16,
    tintColor: '#0A2942',
  },
  chatButtonText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0A2942',
  },
  offerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263E',
    height: 46,
    borderRadius: 12,
    gap: 8,
  },
  offerIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  offerButtonText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});