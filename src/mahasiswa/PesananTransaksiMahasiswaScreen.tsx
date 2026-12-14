import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
} from 'react-native';
import { profileApi } from '../services/profile.api';

export const PESANAN_TRANSAKSI_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  inbox: require('../assets/Mahasiswa/inbox.png'),
  userBadge: require('../assets/Mahasiswa/user-badge.png'),
  clipboardCheck: require('../assets/Mahasiswa/clipboard-check.png'),
  office: require('../assets/Mahasiswa/office.png'),
  wallet: require('../assets/Mahasiswa/wallet.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
};

export default function PesananTransaksiMahasiswaScreen({
  navigation,
}: Props) {
  const [offers, setOffers] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getStudentOffers()
      .then((res: any) => {
        if (mounted && Array.isArray(res?.data)) setOffers(res.data);
      })
      .catch(() => {});
    profileApi
      .getStudentOrders('?per_page=20')
      .then((res: any) => {
        if (mounted && Array.isArray(res?.data)) setOrders(res.data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const pendingOffers = offers.filter(
    o => String(o.status || 'PENDING').toUpperCase() === 'PENDING',
  );
  const latestOffer = pendingOffers[0] || offers[0];
  const activeOrders = orders.filter(
    o => !['COMPLETED', 'CANCELLED', 'DECLINED'].includes(String(o.status || '').toUpperCase()),
  );
  const latestOrder = activeOrders[0] || orders[0];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={PESANAN_TRANSAKSI_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Pesanan & Transaksi</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.pageSubtitle}>
          Kelola penawaran proyek, pantau pengerjaan freelance, dan riwayat
          keuangan resmi kampus.
        </Text>

        {/* ==================== CARD 1: PENAWARAN PROYEK ==================== */}
        <View style={[styles.menuCard, styles.cardAccentBlue]}>
          <View style={styles.cardTopRow}>
            <View style={styles.cardIconBoxBlue}>
              <Image
                source={PESANAN_TRANSAKSI_ASSETS.inbox}
                style={styles.cardIconBlueAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>Penawaran Proyek</Text>
              <Text style={styles.cardSub}>Tawaran resmi dari calon klien</Text>
            </View>

            <View style={styles.badgePillBlue}>
              <Text style={styles.badgeTextBlue}>
                {pendingOffers.length} Pending
              </Text>
            </View>
          </View>

          <Text style={styles.cardDesc}>
            Tinjau spesifikasi, diskusikan lingkup tugas, lalu terima atau tolak
            sebelum escrow diterbitkan.
          </Text>

          {/* Preview Box Penawaran */}
          <View style={styles.previewBox}>
            <View style={styles.previewTopRow}>
              <View style={styles.previewClientRow}>
                <Image
                  source={PESANAN_TRANSAKSI_ASSETS.userBadge}
                  style={styles.previewUserAsset}
                  resizeMode="contain"
                />
                <Text style={styles.previewClientName} numberOfLines={1}>
                  {latestOffer?.company_name || 'Belum ada penawaran masuk'}
                </Text>
              </View>

              <View style={styles.statusSubPill}>
                <Text style={styles.statusSubPillText}>
                  {latestOffer?.status || 'Menunggu'}
                </Text>
              </View>
            </View>

            <View style={styles.previewBottomRow}>
              <Text style={styles.previewOrgBlue}>
                Koperasi Kopi Tanggamus
              </Text>
              <Text style={styles.previewBudget}>Budget: Rp 4.500.000</Text>
            </View>
          </View>

          {/* Footer Link */}
          <TouchableOpacity
            style={styles.cardFooterRow}
            activeOpacity={0.8}
            onPress={() => navigation?.navigate('PenawaranProyekMahasiswa')}>
            <Text style={styles.footerLinkBlue}>Buka Penawaran Proyek</Text>
            <View style={styles.arrowCircle}>
              <Text style={styles.arrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ==================== CARD 2: PROYEK SAYA ==================== */}
        <View style={[styles.menuCard, styles.cardAccentTeal]}>
          <View style={styles.cardTopRow}>
            <View style={styles.cardIconBoxTeal}>
              <Image
                source={PESANAN_TRANSAKSI_ASSETS.clipboardCheck}
                style={styles.cardIconTealAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>Proyek Saya</Text>
              <Text style={styles.cardSub}>
                Pengerjaan aktif & revisi tugas
              </Text>
            </View>

            <View style={styles.badgePillMint}>
              <Text style={styles.badgeTextMint}>
                {activeOrders.length} Dikerjakan
              </Text>
            </View>
          </View>

          <Text style={styles.cardDesc}>
            Pantau instruksi kerja berkala, pengiriman berkas proyek akhir, dan
            jaminan dana di POLAR Escrow.
          </Text>

          {/* Preview Box Proyek Aktif */}
          <View style={styles.previewBox}>
            <View style={styles.previewTopRow}>
              <View style={styles.previewClientRow}>
                <Image
                  source={PESANAN_TRANSAKSI_ASSETS.office}
                  style={styles.previewOfficeAsset}
                  resizeMode="contain"
                />
                <Text style={styles.previewClientName} numberOfLines={1}>
                  {latestOrder
                    ? `${latestOrder.buyer_type || 'Klien'} • ${latestOrder.order_code}`
                    : 'Belum ada proyek aktif'}
                </Text>
              </View>

              <View style={styles.sisaHariPill}>
                <Text style={styles.sisaHariText}>
                  {latestOrder?.status || 'Siap'}
                </Text>
              </View>
            </View>

            <View style={styles.previewBottomRow}>
              <Text style={styles.previewProjectTitle} numberOfLines={1}>
                {latestOrder?.service_title || 'Tidak ada pesanan berjalan'}
              </Text>
              <View style={styles.milestoneInline}>
                <View style={styles.milestoneDot} />
                <Text style={styles.milestoneText}>POLAR Escrow</Text>
              </View>
            </View>
          </View>

          {/* Footer Link */}
          <TouchableOpacity
            style={styles.cardFooterRow}
            activeOpacity={0.8}
            onPress={() => navigation?.navigate('ProyekMahasiswa')}>
            <Text style={styles.footerLinkDark}>Pantau Proyek saya</Text>
            <View style={styles.arrowCircle}>
              <Text style={styles.arrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ==================== CARD 3: KEUANGAN & MIDTRANS ==================== */}
        <View style={[styles.menuCard, { marginBottom: 0 }]}>
          <View style={styles.cardTopRow}>
            <View style={styles.cardIconBoxBlue}>
              <Image
                source={PESANAN_TRANSAKSI_ASSETS.wallet}
                style={styles.cardIconDarkAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>Keuangan & Midtrans</Text>
              <Text style={styles.cardSub}>Honorarium & pencairan bank</Text>
            </View>
          </View>

          <Text style={styles.cardDesc}>
            Catatan pencairan otomatis ke rekening pribadi terverifikasi dan
            riwayat potongan PPh mahasiswa.
          </Text>

          {/* Footer Link */}
          <TouchableOpacity
            style={styles.cardFooterRow}
            activeOpacity={0.8}
            onPress={() =>
              navigation?.navigate('RiwayatTransaksiMahasiswa')
            }>
            <Text style={styles.footerLinkBlue}>
              Lihat Riwayat & Bukti Transaksi
            </Text>
            <View style={styles.arrowCircle}>
              <Text style={styles.arrowText}>→</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // TOP BAR
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 20,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EFF6',
    gap: 14,
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#0F172A',
  },
  topBarTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
  },

  scrollContent: {
    paddingTop: 14,
    paddingHorizontal: 16,
    paddingBottom: 34,
  },

  pageSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 18,
  },

  // MENU CARD
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardAccentBlue: {
    borderLeftWidth: 4,
    borderLeftColor: '#0284C7',
  },
  cardAccentTeal: {
    borderLeftWidth: 4,
    borderLeftColor: '#0D9488',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  cardIconBoxBlue: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconBlueAsset: {
    width: 21,
    height: 21,
    tintColor: '#0284C7',
  },
  cardIconDarkAsset: {
    width: 21,
    height: 21,
    tintColor: '#06263D',
  },
  cardIconBoxTeal: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconTealAsset: {
    width: 21,
    height: 21,
    tintColor: '#0D9488',
  },
  cardTitleCol: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
  },
  cardSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },

  // BADGES
  badgePillBlue: {
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 11,
    paddingVertical: 4.5,
    borderRadius: 12,
  },
  badgeTextBlue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#1D4E6E',
  },
  badgePillMint: {
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 11,
    paddingVertical: 4.5,
    borderRadius: 12,
  },
  badgeTextMint: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#064E3B',
  },

  cardDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#475569',
    lineHeight: 19.5,
    marginBottom: 14,
  },

  // PREVIEW BOX
  previewBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    marginBottom: 14,
  },
  previewTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  previewClientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flex: 1,
  },
  previewUserAsset: {
    width: 15,
    height: 15,
    tintColor: '#1D4E6E',
  },
  previewOfficeAsset: {
    width: 15,
    height: 15,
    tintColor: '#0D9488',
  },
  previewClientName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
    flexShrink: 1,
  },
  statusSubPill: {
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 8,
  },
  statusSubPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#1D4E6E',
  },
  sisaHariPill: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 10,
    paddingVertical: 3.5,
    borderRadius: 8,
  },
  sisaHariText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#FFFFFF',
  },
  previewBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  previewOrgBlue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#286184',
  },
  previewBudget: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#475569',
  },
  previewProjectTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    flex: 1,
  },
  milestoneInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  milestoneDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#286184',
  },
  milestoneText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#334155',
  },

  // CARD FOOTER
  cardFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 2,
  },
  footerLinkBlue: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#286184',
  },
  footerLinkDark: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  arrowCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EDF5FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#06263D',
  },
});