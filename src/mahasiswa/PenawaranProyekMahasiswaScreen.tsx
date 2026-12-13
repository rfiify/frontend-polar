import React, { useEffect, useState } from 'react';
import { ordersApi } from '../services/orders.api';
import {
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

type Props = {
  navigation?: any;
  route?: any;
};

type OfferItem = {
  id: string;
  senderName: string;
  subtitle: string;
  subtitleIsBlue?: boolean;
  timeAgo: string;
  avatarSource: ImageSourcePropType;
  badgeType: 'verified' | 'text';
  badgeLabel?: string;
  messageQuote: string;
  metaPillIcon?: ImageSourcePropType;
  metaPillText?: string;
};

const INITIAL_OFFERS: OfferItem[] = [
  {
    id: '1',
    senderName: 'Ibu Rina Marlina',
    subtitle: 'PT Astra Graphia Information Technology (A...',
    subtitleIsBlue: true,
    timeAgo: '10m lalu',
    avatarSource: require('../assets/Mahasiswa/user.png'),
    badgeType: 'verified',
    messageQuote:
      '“Halo Rayhan, kami melihat portofolio Web Portal Alumni Anda di POLAR. Apakah Anda terbuka untuk...\nwawancara posisi Frontend Mobile',
    metaPillIcon: require('../assets/Mahasiswa/link.png'),
    metaPillText: '1 Dokumen Portofolio Direferensikan',
  },
  {
    id: '2',
    senderName: 'Bpk. Fajar Setiawan',
    subtitle: 'Koperasi Kopi Tanggamus',
    subtitleIsBlue: true,
    timeAgo: '2j lalu',
    avatarSource: require('../assets/Mahasiswa/user.png'),
    badgeType: 'verified',
    messageQuote:
      '“Selamat siang Dek Rayhan, kami tertarik dengan sistem monitoring panen yang pernah Anda buat....\nBisakah bantu kami buat landing',
    metaPillIcon: require('../assets/Mahasiswa/wallet.png'),
    metaPillText: 'Budget: Rp 4.500.000 • Durasi 3 Minggu',
  },
  {
    id: '3',
    senderName: 'Daffa Ramadhan',
    subtitle: 'Teknik Informatika • Semester 6 (ITERA)',
    subtitleIsBlue: false,
    timeAgo: 'Kemarin',
    avatarSource: require('../assets/Mahasiswa/user.png'),
    badgeType: 'text',
    badgeLabel: 'S6',
    messageQuote:
      '“Halo Rayhan! Saya lihat kamu jago frontend di TRPL Polinela. Kami tim Gemastik UX & Frontend lagi cari 1...\ndeveloper untuk kategori Software',
  },
  {
    id: '4',
    senderName: 'Putri Amanda',
    subtitle: 'D4 Teknologi Rekayasa Perangkat Lunak\n(Polinela)',
    subtitleIsBlue: false,
    timeAgo: '2 hari lalu',
    avatarSource: require('../assets/Mahasiswa/user.png'),
    badgeType: 'text',
    badgeLabel: '‘22',
    messageQuote:
      '“Hai Rayhan, boleh minta waktu tanya-tanya sedikit soal implementasi JWT auth di repo capstone yang...\nkemarin kamu jelaskan di lab',
  },
];

export default function PenawaranProyekMahasiswaScreen({ navigation }: Props) {
  const [offers, setOffers] = useState<OfferItem[]>([]);

  useEffect(() => {
    let mounted = true;
    const loadOffers = async () => {
      try {
        const res = await ordersApi.list('PENDING');
        if (!mounted || !Array.isArray(res?.data)) return;
        const mapped: OfferItem[] = res.data.map((ord: any) => ({
          id: String(ord.id),
          senderName: ord.client_name || ord.company_name || 'Klien POLAR',
          subtitle: ord.gig_title || ord.title || 'Penawaran Proyek',
          subtitleIsBlue: true,
          timeAgo: ord.created_at ? String(ord.created_at).slice(0, 10) : 'Baru',
          avatarSource: require('../assets/Mahasiswa/user.png'),
          badgeType: 'verified',
          messageQuote: ord.notes || ord.title || 'Penawaran proyek baru menunggu konfirmasi.',
          metaPillIcon: require('../assets/Mahasiswa/wallet.png'),
          metaPillText: ord.total_amount
            ? `Budget: Rp ${Number(ord.total_amount).toLocaleString('id-ID')}`
            : undefined,
        }));
        setOffers(mapped);
      } catch {
        // keep current offers
      }
    };
    loadOffers();
    const unsub = navigation?.addListener?.('focus', loadOffers);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const handleReject = (item: OfferItem) => {
    navigation?.navigate('TolakPenawaranProyekMahasiswa', { offer: item });
  };

  const handleAcceptReply = (item: OfferItem) => {
    navigation?.navigate('ChatPenawaranProyekMahasiswa', { offer: item });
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
        <Text style={styles.topHeaderTitle}>Penawaran Proyek</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.filterRow}>
          <View style={styles.filterActivePill}>
            <Text style={styles.filterActiveText}>
              Semua ({offers.length})
            </Text>
          </View>
        </View>

        {offers.map(item => (
          <View key={item.id} style={styles.offerCard}>
            <View style={styles.senderTopRow}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatarCircle}>
                  <Image
                    source={item.avatarSource}
                    style={styles.avatarAsset}
                    resizeMode="contain"
                  />
                </View>

                {item.badgeType === 'verified' ? (
                  <View style={styles.verifiedGreenBadge}>
                    <Image
                      source={require('../assets/Mahasiswa/checkb.png')}
                      style={styles.verifiedCheckAsset}
                      resizeMode="contain"
                    />
                  </View>
                ) : (
                  <View style={styles.tagMiniBadge}>
                    <Text style={styles.tagMiniText}>{item.badgeLabel}</Text>
                  </View>
                )}
              </View>

              <View style={styles.senderInfoCol}>
                <View style={styles.senderNameSplitRow}>
                  <Text style={styles.senderNameText} numberOfLines={1}>
                    {item.senderName}
                  </Text>
                  <Text style={styles.timeAgoText}>{item.timeAgo}</Text>
                </View>

                <Text
                  style={[
                    styles.senderSubText,
                    item.subtitleIsBlue && styles.senderSubBlueText,
                  ]}
                  numberOfLines={2}>
                  {item.subtitle}
                </Text>
              </View>
            </View>

            <View style={styles.quoteMessageBox}>
              <Text style={styles.quoteMessageText} numberOfLines={4}>
                {item.messageQuote}
              </Text>
            </View>

            {item.metaPillText && (
              <View style={styles.metaInfoStrip}>
                {item.metaPillIcon && (
                  <Image
                    source={item.metaPillIcon}
                    style={styles.metaInfoAsset}
                    resizeMode="contain"
                  />
                )}
                <Text style={styles.metaInfoText} numberOfLines={1}>
                  {item.metaPillText}
                </Text>
              </View>
            )}

            <View style={styles.actionButtonsRow}>
              <TouchableOpacity
                style={styles.rejectBtn}
                activeOpacity={0.8}
                onPress={() => handleReject(item)}>
                <Text style={styles.rejectBtnText}>Tolak</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.acceptReplyBtn}
                activeOpacity={0.85}
                onPress={() => handleAcceptReply(item)}>
                <Image
                  source={require('../assets/Mahasiswa/mail.png')}
                  style={styles.acceptReplyAsset}
                  resizeMode="contain"
                />
                <Text style={styles.acceptReplyText}>
                  Terima &{'\n'}Balas
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {offers.length === 0 && (
          <View style={styles.emptyStateBox}>
            <Text style={styles.emptyStateTitle}>
              Belum Ada Penawaran Proyek
            </Text>
            <Text style={styles.emptyStateSub}>
              Semua penawaran masuk sudah Anda tinjau.
            </Text>
          </View>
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
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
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
    fontSize: 16.5,
    color: '#0F172A',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  filterRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  filterActivePill: {
    backgroundColor: '#0A2942',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterActiveText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#FFFFFF',
  },

  offerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 14,
  },

  senderTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 11,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    position: 'relative',
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarAsset: {
    width: 22,
    height: 22,
    tintColor: '#0A2942',
  },
  verifiedGreenBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 17,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: '#065F46',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  verifiedCheckAsset: {
    width: 9,
    height: 9,
    tintColor: '#FFFFFF',
  },
  tagMiniBadge: {
    position: 'absolute',
    right: -3,
    bottom: -2,
    paddingHorizontal: 5,
    height: 17,
    borderRadius: 8.5,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  tagMiniText: {
    fontFamily: 'Inter-Bold',
    fontSize: 8.5,
    color: '#FFFFFF',
  },

  senderInfoCol: {
    flex: 1,
  },
  senderNameSplitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 2,
  },
  senderNameText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
    flexShrink: 1,
  },
  timeAgoText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },
  senderSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    lineHeight: 15.5,
  },
  senderSubBlueText: {
    fontFamily: 'Inter-SemiBold',
    color: '#0284C7',
  },

  quoteMessageBox: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  quoteMessageText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#1E293B',
    lineHeight: 17,
  },

  metaInfoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF4FA',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 7,
    marginBottom: 11,
  },
  metaInfoAsset: {
    width: 13,
    height: 13,
    tintColor: '#0369A1',
  },
  metaInfoText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0369A1',
    flex: 1,
  },

  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rejectBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#334155',
  },
  acceptReplyBtn: {
    flex: 1.15,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0A2942',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 10,
  },
  acceptReplyAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  acceptReplyText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#FFFFFF',
    lineHeight: 14.5,
    textAlign: 'center',
  },

  emptyStateBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyStateTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 4,
  },
  emptyStateSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
});