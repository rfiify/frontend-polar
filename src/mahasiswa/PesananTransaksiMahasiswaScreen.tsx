import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
} from 'react-native';

type Props = {
  navigation?: any;
};

export default function PesananTransaksiMahasiswaScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header Brand POLAR */}
        <View style={styles.brandHeader}>
          <View style={styles.brandLogoBox}>
            <Image
              source={require('../assets/Mahasiswa/chevron-right.png')}
              style={styles.brandLogoAsset}
              resizeMode="contain"
            />
          </View>
          <View>
            <Text style={styles.brandTitle}>POLAR</Text>
            <Text style={styles.brandSub}>Politeknik Negeri Lampung</Text>
          </View>
        </View>

        {/* Judul Halaman */}
        <Text style={styles.pageTitle}>Pesanan & Transaksi</Text>
        <Text style={styles.pageSubtitle}>
          Kelola penawaran proyek, pantau pengerjaan freelance, dan riwayat
          keuangan resmi kampus.
        </Text>

        {/* ==================== CARD 1: PENAWARAN PROYEK ==================== */}
        <View style={[styles.menuCard, styles.cardAccentBlue]}>
          <View style={styles.cardTopRow}>
            <View style={styles.cardIconBoxBlue}>
              <Image
                source={require('../assets/Mahasiswa/inbox.png')}
                style={styles.cardIconBlueAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.cardTitleCol}>
              <Text style={styles.cardTitle}>Penawaran Proyek</Text>
              <Text style={styles.cardSub}>Tawaran resmi dari calon klien</Text>
            </View>

            <View style={styles.badgePillBlue}>
              <Text style={styles.badgeTextBlue}>4 Pending</Text>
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
                  source={require('../assets/Mahasiswa/user-badge.png')}
                  style={styles.previewUserAsset}
                  resizeMode="contain"
                />
                <Text style={styles.previewClientName} numberOfLines={1}>
                  Bpk. Fajar Setiawan
                </Text>
              </View>

              <View style={styles.statusSubPill}>
                <Text style={styles.statusSubPillText}>Menunggu Respon</Text>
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
                source={require('../assets/Mahasiswa/clipboard-check.png')}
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
              <Text style={styles.badgeTextMint}>1 Dikerjakan</Text>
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
                  source={require('../assets/Mahasiswa/office.png')}
                  style={styles.previewOfficeAsset}
                  resizeMode="contain"
                />
                <Text style={styles.previewClientName} numberOfLines={1}>
                  PT Agro Digital Solusindo
                </Text>
              </View>

              <View style={styles.sisaHariPill}>
                <Text style={styles.sisaHariText}>Sisa 5 Hari</Text>
              </View>
            </View>

            <View style={styles.previewBottomRow}>
              <Text style={styles.previewProjectTitle} numberOfLines={1}>
                Dashboard IoT Monitoring Tani
              </Text>
              <View style={styles.milestoneInline}>
                <View style={styles.milestoneDot} />
                <Text style={styles.milestoneText}>Milestone 2/3</Text>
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
        <View style={styles.menuCard}>
          <View style={styles.cardTopRow}>
            <View style={styles.cardIconBoxBlue}>
              <Image
                source={require('../assets/Mahasiswa/wallet.png')}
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
  scrollContent: {
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 14 : 18,
    paddingHorizontal: 18,
    paddingBottom: 32,
  },

  // BRAND HEADER
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  brandLogoBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandLogoAsset: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  brandTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0A2942',
    lineHeight: 19,
  },
  brandSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    marginTop: 1,
  },

  // PAGE HEADING
  pageTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0A2942',
    marginBottom: 6,
  },
  pageSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18.5,
    marginBottom: 20,
  },

  // MENU CARD
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardAccentBlue: {
    borderLeftWidth: 3.5,
    borderLeftColor: '#0284C7',
  },
  cardAccentTeal: {
    borderLeftWidth: 3.5,
    borderLeftColor: '#064E3B',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  cardIconBoxBlue: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconBlueAsset: {
    width: 20,
    height: 20,
    tintColor: '#0284C7',
  },
  cardIconDarkAsset: {
    width: 20,
    height: 20,
    tintColor: '#0A2942',
  },
  cardIconBoxTeal: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconTealAsset: {
    width: 20,
    height: 20,
    tintColor: '#0D9488',
  },
  cardTitleCol: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  cardSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 1,
  },

  // BADGES
  badgePillBlue: {
    backgroundColor: '#E2EDF7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeTextBlue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#1D4E6E',
  },
  badgePillMint: {
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeTextMint: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#064E3B',
  },

  cardDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 14,
  },

  // PREVIEW BOX
  previewBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    padding: 12,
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
    gap: 6,
    flex: 1,
  },
  previewUserAsset: {
    width: 14,
    height: 14,
    tintColor: '#1D4E6E',
  },
  previewOfficeAsset: {
    width: 14,
    height: 14,
    tintColor: '#0D9488',
  },
  previewClientName: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    flexShrink: 1,
  },
  statusSubPill: {
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusSubPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#1D4E6E',
  },
  sisaHariPill: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  sisaHariText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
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
    fontSize: 11.5,
    color: '#286184',
  },
  previewBudget: {
    fontFamily: 'Inter-Medium',
    fontSize: 11,
    color: '#475569',
  },
  previewProjectTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    flex: 1,
  },
  milestoneInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  milestoneDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#286184',
  },
  milestoneText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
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
    fontSize: 13,
    color: '#286184',
  },
  footerLinkDark: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EDF5FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0A2942',
  },
});