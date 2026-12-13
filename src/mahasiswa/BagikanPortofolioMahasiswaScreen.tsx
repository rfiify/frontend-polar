import React, { useEffect, useState } from 'react';
import { profileApi } from '../services/profile.api';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Platform,
  StatusBar,
  Alert,
  Share,
} from 'react-native';

type Props = {
  navigation?: any;
  route?: any;
};

export default function BagikanPortofolioMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [isPublicVisible, setIsPublicVisible] = useState(true);
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then(res => {
        if (mounted && res?.data) setStudent(res.data);
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, []);

  const studentName = student?.name || 'Mahasiswa POLAR';
  const portfolioSlug = student?.id
    ? `mahasiswa-${student.id}`
    : studentName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const portfolioUrl = `polar.polinela.ac.id/p/${portfolioSlug}`;

  const handleNativeShare = async () => {
    try {
      await Share.share({
        message: `Lihat portofolio karya saya di POLAR Polinela: https://${portfolioUrl}`,
        url: `https://${portfolioUrl}`,
      });
    } catch {
      Alert.alert('Gagal Membagikan', 'Tidak dapat membuka menu berbagi sistem.');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Bagikan Portofolio</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.sheetContainer}>
          <View style={styles.sheetHandle} />

          <View style={styles.sheetHeaderRow}>
            <View style={styles.shareLeadCircle}>
              <Image
                source={require('../assets/Mahasiswa/share.png')}
                style={styles.shareLeadAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.sheetMainTitle}>Bagikan Portofolio</Text>
              <Text style={styles.sheetSubTitle}>
                POLAR • Talenta Vokasi Polinela
              </Text>
            </View>

            <TouchableOpacity
              style={styles.closeCircleBtn}
              activeOpacity={0.75}
              onPress={() => navigation?.goBack()}>
              <Text style={styles.closeXText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.profileCard}>
            <View style={styles.avatarWrapper}>
              <Image
                source={require('../assets/Mahasiswa/user-badge.png')}
                style={styles.avatarAsset}
                resizeMode="contain"
              />
              <View style={styles.onlineGreenDot} />
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.nameVerifiedRow}>
                <Text style={styles.profileName}>{studentName}</Text>
                <Image
                  source={require('../assets/Mahasiswa/shield-check.png')}
                  style={styles.verifiedBadgeAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.profileMajor}>
                D4 Manajemen Informatika • Polinela
              </Text>
            </View>

            <TouchableOpacity
              style={styles.qrCodeSquareBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Kode QR Portofolio',
                  'Tampilkan QR Code untuk ' + portfolioUrl,
                )
              }>
              <View style={styles.qrMiniGrid}>
                <View style={styles.qrCornerBox} />
                <View style={styles.qrCornerBox} />
                <View style={styles.qrCornerBox} />
                <View style={styles.qrDotMini} />
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.groupSectionLabel}>TAUTAN & OPSI BERBAGI</Text>

          <View style={styles.groupedListCard}>
            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Tautan Disalin',
                  `https://${portfolioUrl} berhasil disalin ke clipboard.`,
                )
              }>
              <View style={[styles.iconSquare, { backgroundColor: '#DCEBF7' }]}>
                <Image
                  source={require('../assets/Mahasiswa/link.png')}
                  style={[styles.itemLeadAsset, { tintColor: '#0A2942' }]}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>Salin Tautan Portofolio</Text>
                <Text style={styles.itemSub} numberOfLines={1}>
                  {portfolioUrl}
                </Text>
              </View>

              <Image
                source={require('../assets/Mahasiswa/document.png')}
                style={styles.trailingCopyAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <View style={styles.rowSeparator} />

            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Bagikan ke WhatsApp',
                  `Mengirim tautan https://${portfolioUrl} via WhatsApp...`,
                )
              }>
              <View style={[styles.iconSquare, { backgroundColor: '#DCFCE7' }]}>
                <Image
                  source={require('../assets/Mahasiswa/mail.png')}
                  style={[styles.itemLeadAsset, { tintColor: '#15803D' }]}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>WhatsApp</Text>
                <Text style={styles.itemSub}>
                  Kirim ke Dosen Pembimbing atau Klien
                </Text>
              </View>

              <Text style={styles.chevronRight}>›</Text>
            </TouchableOpacity>

            <View style={styles.rowSeparator} />

            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Bagikan ke LinkedIn',
                  `Membagikan https://${portfolioUrl} ke jaringan profesional LinkedIn...`,
                )
              }>
              <View style={[styles.iconSquare, { backgroundColor: '#E0F2FE' }]}>
                <Image
                  source={require('../assets/Mahasiswa/briefcase.png')}
                  style={[styles.itemLeadAsset, { tintColor: '#0369A1' }]}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>LinkedIn</Text>
                <Text style={styles.itemSub}>
                  Bagikan ke jaringan profesional & rekruter
                </Text>
              </View>

              <Text style={styles.chevronRight}>›</Text>
            </TouchableOpacity>

            <View style={styles.rowSeparator} />

            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Bagikan ke Telegram',
                  `Mengirim tautan https://${portfolioUrl} ke grup proyek & tim...`,
                )
              }>
              <View style={[styles.iconSquare, { backgroundColor: '#E0F2FE' }]}>
                <Image
                  source={require('../assets/Mahasiswa/share.png')}
                  style={[styles.itemLeadAsset, { tintColor: '#0284C7' }]}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>Telegram</Text>
                <Text style={styles.itemSub}>
                  Kirim ke grup proyek vokasi & tim
                </Text>
              </View>

              <Text style={styles.chevronRight}>›</Text>
            </TouchableOpacity>

            <View style={styles.rowSeparator} />

            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={handleNativeShare}>
              <View style={[styles.iconSquare, { backgroundColor: '#EBF4FA' }]}>
                <Image
                  source={require('../assets/Mahasiswa/external-link.png')}
                  style={[styles.itemLeadAsset, { tintColor: '#0A2942' }]}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>Opsi Lainnya</Text>
                <Text style={styles.itemSub}>
                  Buka menu berbagi bawaan sistem HP
                </Text>
              </View>

              <Text style={styles.chevronRight}>›</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.groupSectionLabel, { marginTop: 18 }]}>
            DOKUMEN & AKADEMIK
          </Text>

          <View style={styles.groupedListCard}>
            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Unduh Ringkasan CV',
                  'Mengunduh CV_Rayhan_Pratama_ATS_Polinela.pdf...',
                )
              }>
              <View style={[styles.iconSquare, { backgroundColor: '#EBF4FA' }]}>
                <Image
                  source={require('../assets/Mahasiswa/document.png')}
                  style={[styles.itemLeadAsset, { tintColor: '#0A2942' }]}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>Unduh Ringkasan CV (PDF)</Text>
                <Text style={styles.itemSub}>
                  Format ATS Polinela • Siap Lamaran
                </Text>
              </View>

              <Image
                source={require('../assets/Mahasiswa/download.png')}
                style={styles.trailingDownloadAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>

            <View style={styles.rowSeparator} />

            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Sematkan ke SIAKAD Polinela',
                  'Kode embed SKPI & Magang Industri telah disalin.',
                )
              }>
              <View style={[styles.iconSquare, { backgroundColor: '#EBF4FA' }]}>
                <Image
                  source={require('../assets/Mahasiswa/grad-cap.png')}
                  style={[styles.itemLeadAsset, { tintColor: '#0A2942' }]}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>
                  Sematkan ke SIAKAD Polinela
                </Text>
                <Text style={styles.itemSub}>
                  Verifikasi SKPI & Magang Industri
                </Text>
              </View>

              <Text style={styles.codeBracketsIcon}>{'< >'}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.visibilityCard}>
            <View style={[styles.iconSquare, { backgroundColor: '#DCEBF7' }]}>
              <Image
                source={require('../assets/Mahasiswa/lock.png')}
                style={[styles.itemLeadAsset, { tintColor: '#0A2942' }]}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>Visibilitas Publik Aktif</Text>
              <Text style={styles.itemSub}>
                Dapat diakses rekruter tanpa login SSO
              </Text>
            </View>

            <Switch
              value={isPublicVisible}
              onValueChange={setIsPublicVisible}
              trackColor={{ false: '#CBD5E1', true: '#0A2942' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <TouchableOpacity
            style={styles.closeBottomTextBtn}
            activeOpacity={0.75}
            onPress={() => navigation?.goBack()}>
            <Text style={styles.closeBottomText}>Tutup Menu Berbagi</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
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
    paddingTop: 4,
    paddingBottom: 24,
  },
  sheetContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 26,
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    marginBottom: 14,
  },

  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 14,
  },
  shareLeadCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareLeadAsset: {
    width: 17,
    height: 17,
    tintColor: '#0A2942',
  },
  sheetMainTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0F172A',
  },
  sheetSubTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  closeCircleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeXText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#334155',
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE9F5',
    padding: 12,
    gap: 11,
    marginBottom: 18,
  },
  avatarWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarAsset: {
    width: 22,
    height: 22,
    tintColor: '#FFFFFF',
  },
  onlineGreenDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  nameVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  profileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },
  verifiedBadgeAsset: {
    width: 14,
    height: 14,
    tintColor: '#0284C7',
  },
  profileMajor: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  qrCodeSquareBtn: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#E2EFF9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrMiniGrid: {
    width: 16,
    height: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  qrCornerBox: {
    width: 7,
    height: 7,
    borderWidth: 1.5,
    borderColor: '#0A2942',
    borderRadius: 1,
  },
  qrDotMini: {
    width: 7,
    height: 7,
    backgroundColor: '#0A2942',
    borderRadius: 1,
  },

  groupSectionLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    color: '#64748B',
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  groupedListCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  listItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 12,
    gap: 11,
  },
  iconSquare: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemLeadAsset: {
    width: 17,
    height: 17,
  },
  itemTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  itemSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1.5,
  },
  rowSeparator: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 62,
  },
  trailingCopyAsset: {
    width: 16,
    height: 16,
    tintColor: '#94A3B8',
  },
  trailingDownloadAsset: {
    width: 16,
    height: 16,
    tintColor: '#94A3B8',
  },
  chevronRight: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    color: '#94A3B8',
  },
  codeBracketsIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#94A3B8',
  },

  visibilityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE9F5',
    padding: 13,
    gap: 11,
    marginTop: 16,
    marginBottom: 18,
  },

  closeBottomTextBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  closeBottomText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#334155',
  },
});