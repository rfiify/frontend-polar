import React, { useEffect, useState } from 'react';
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
import Clipboard from '@react-native-clipboard/clipboard';
import { profileApi } from '../services/profile.api';

type Props = {
  navigation?: any;
  route?: any;
};

export default function BagikanPortofolioMahasiswaScreen({
  navigation,
}: Props) {
  const [isPublicVisible, setIsPublicVisible] = useState(true);
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    profileApi
      .getStudentProfile()
      .then((res: any) => {
        if (mounted && res?.data) setStudent(res.data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const studentName = student?.name || 'Mahasiswa POLAR';
  const studentMajor = student?.study_program || student?.major || 'Polinela';
  const slug = student?.npm || student?.id_student || 'mahasiswa';
  const portfolioUrl = `polar-polinela.web.id/portfolio/${slug}`;
  const cvFilename = student?.cv_url
    ? String(student.cv_url).split('/').pop()
    : 'CV_Mahasiswa_POLAR.pdf';

  const handleNativeShare = async () => {
    try {
      await Share.share({
        message: `Lihat portofolio karya saya di POLAR Polinela: https://${portfolioUrl}`,
        url: `https://${portfolioUrl}`,
      });
    } catch {
      Alert.alert(
        'Gagal Membagikan',
        'Tidak dapat membuka menu berbagi sistem.',
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F9FC" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={require('../assets/Mahasiswa/ic-back.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Bagikan Portofolio</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.sheetContainer}>
          <View style={styles.sheetHandle} />

          {/* Sheet Header */}
          <View style={styles.sheetHeaderRow}>
            <View style={styles.shareLeadCircle}>
              <Image
                source={require('../assets/Mahasiswa/share.png')}
                style={styles.shareLeadAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.sheetHeaderTextCol}>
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

          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatarWrapper}>
              <Image
                source={require('../assets/Mahasiswa/user-badge.png')}
                style={styles.avatarAsset}
                resizeMode="contain"
              />
              <View style={styles.onlineGreenDot} />
            </View>

            <View style={styles.profileInfoCol}>
              <View style={styles.nameVerifiedRow}>
                <Text style={styles.profileName}>{studentName}</Text>
                <Image
                  source={require('../assets/Mahasiswa/shield-check.png')}
                  style={styles.verifiedBadgeAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.profileMajor}>
                {studentMajor} • Polinela
              </Text>
            </View>

            <TouchableOpacity
              style={styles.qrCodeSquareBtn}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Kode QR Portofolio',
                  `Tampilkan QR Code untuk ${portfolioUrl}`,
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

          {/* Tautan & Opsi Berbagi */}
          <Text style={styles.groupSectionLabel}>TAUTAN & OPSI BERBAGI</Text>

          <View style={styles.groupedListCard}>
            <TouchableOpacity
              style={styles.listItemRow}
              activeOpacity={0.75}
              onPress={() => {
                Clipboard.setString(`https://${portfolioUrl}`);
                Alert.alert(
                  'Tautan Disalin',
                  `https://${portfolioUrl} berhasil disalin ke clipboard.`,
                );
              }}>
              <View style={[styles.iconSquare, styles.iconSquareLink]}>
                <Image
                  source={require('../assets/Mahasiswa/link.png')}
                  style={[styles.itemLeadAsset, styles.tintNavy]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.listItemTextCol}>
                <Text style={styles.itemTitle}>Salin Tautan Portofolio</Text>
                <Text style={styles.itemSub} numberOfLines={1}>
                  {portfolioUrl}
                </Text>
              </View>

              <Image
                source={require('../assets/Mahasiswa/copy.png')}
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
              <View style={[styles.iconSquare, styles.iconSquareWa]}>
                <Image
                  source={require('../assets/Mahasiswa/mail.png')}
                  style={[styles.itemLeadAsset, styles.tintGreen]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.listItemTextCol}>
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
              <View style={[styles.iconSquare, styles.iconSquareBlueSoft]}>
                <Image
                  source={require('../assets/Mahasiswa/briefcase.png')}
                  style={[styles.itemLeadAsset, styles.tintBlue]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.listItemTextCol}>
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
              <View style={[styles.iconSquare, styles.iconSquareBlueSoft]}>
                <Image
                  source={require('../assets/Mahasiswa/share.png')}
                  style={[styles.itemLeadAsset, styles.tintSky]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.listItemTextCol}>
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
              <View style={[styles.iconSquare, styles.iconSquareNavySoft]}>
                <Image
                  source={require('../assets/Mahasiswa/upload.png')}
                  style={[styles.itemLeadAsset, styles.tintNavy]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.listItemTextCol}>
                <Text style={styles.itemTitle}>Opsi Lainnya</Text>
                <Text style={styles.itemSub}>
                  Buka menu berbagi bawaan sistem HP
                </Text>
              </View>

              <Text style={styles.chevronRight}>›</Text>
            </TouchableOpacity>
          </View>

          {/* Dokumen & Akademik */}
          <Text style={[styles.groupSectionLabel, styles.groupSectionSpaced]}>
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
              <View style={[styles.iconSquare, styles.iconSquareNavySoft]}>
                <Image
                  source={require('../assets/Mahasiswa/document.png')}
                  style={[styles.itemLeadAsset, styles.tintNavy]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.listItemTextCol}>
                <Text style={styles.itemTitle}>Unduh Ringkasan CV (PDF)</Text>
                <Text style={styles.itemSub}>
                  Format ATS Polinela • Siap Lamaran
                </Text>
              </View>

              <Image
                source={require('../assets/Mahasiswa/upload.png')}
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
              <View style={[styles.iconSquare, styles.iconSquareNavySoft]}>
                <Image
                  source={require('../assets/Mahasiswa/grad-cap.png')}
                  style={[styles.itemLeadAsset, styles.tintNavy]}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.listItemTextCol}>
                <Text style={styles.itemTitle}>
                  Sematkan ke SIAKAD Polinela
                </Text>
                <Text style={styles.itemSub}>
                  Verifikasi SKPI & Magang Industri
                </Text>
              </View>

              <Text style={styles.codeBracketsIcon}>{'<>'}</Text>
            </TouchableOpacity>
          </View>

          {/* Visibilitas Publik */}
          <View style={styles.visibilityCard}>
            <View style={[styles.iconSquare, styles.iconSquareLink]}>
              <Image
                source={require('../assets/Mahasiswa/lock.png')}
                style={[styles.itemLeadAsset, styles.tintNavy]}
                resizeMode="contain"
              />
            </View>

            <View style={styles.listItemTextCol}>
              <Text style={styles.itemTitle}>Visibilitas Publik Aktif</Text>
              <Text style={styles.itemSub}>
                Dapat diakses rekruter tanpa login SSO
              </Text>
            </View>

            <Switch
              value={isPublicVisible}
              onValueChange={setIsPublicVisible}
              trackColor={{ false: '#CBD5E1', true: '#06263D' }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* Tutup Menu Berbagi */}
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
    backgroundColor: '#F6F9FC',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 13,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 21,
    height: 21,
    tintColor: '#0F172A',
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 8,
    paddingBottom: 28,
  },
  sheetContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 16,
    paddingTop: 11,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: '#E4EBF2',
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 44,
    height: 4.5,
    borderRadius: 2.5,
    backgroundColor: '#CBD5E1',
    marginBottom: 16,
  },

  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  shareLeadCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#EBF2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareLeadAsset: {
    width: 18,
    height: 18,
    tintColor: '#06263D',
  },
  sheetHeaderTextCol: {
    flex: 1,
  },
  sheetMainTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.15,
  },
  sheetSubTitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  closeCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3F7FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeXText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#334155',
  },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 18,
    padding: 13,
    gap: 12,
    marginBottom: 20,
  },
  avatarWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#06263D',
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
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileInfoCol: {
    flex: 1,
  },
  nameVerifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  profileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  verifiedBadgeAsset: {
    width: 15,
    height: 15,
    tintColor: '#0284C7',
  },
  profileMajor: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  qrCodeSquareBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrMiniGrid: {
    width: 17,
    height: 17,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  qrCornerBox: {
    width: 7.5,
    height: 7.5,
    borderWidth: 1.6,
    borderColor: '#06263D',
    borderRadius: 1.5,
  },
  qrDotMini: {
    width: 7.5,
    height: 7.5,
    backgroundColor: '#06263D',
    borderRadius: 1.5,
  },

  groupSectionLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.45,
    marginBottom: 9,
  },
  groupSectionSpaced: {
    marginTop: 20,
  },
  groupedListCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    overflow: 'hidden',
  },
  listItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  listItemTextCol: {
    flex: 1,
  },
  iconSquare: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSquareLink: {
    backgroundColor: '#DCEBFA',
  },
  iconSquareWa: {
    backgroundColor: '#DCFCE7',
  },
  iconSquareBlueSoft: {
    backgroundColor: '#E0F2FE',
  },
  iconSquareNavySoft: {
    backgroundColor: '#EBF2FA',
  },
  itemLeadAsset: {
    width: 18,
    height: 18,
  },
  tintNavy: {
    tintColor: '#06263D',
  },
  tintGreen: {
    tintColor: '#15803D',
  },
  tintBlue: {
    tintColor: '#0369A1',
  },
  tintSky: {
    tintColor: '#0284C7',
  },
  itemTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  itemSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  rowSeparator: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 68,
  },
  trailingCopyAsset: {
    width: 17,
    height: 17,
    tintColor: '#94A3B8',
  },
  trailingDownloadAsset: {
    width: 17,
    height: 17,
    tintColor: '#94A3B8',
  },
  chevronRight: {
    fontFamily: 'Inter-Bold',
    fontSize: 21,
    color: '#94A3B8',
  },
  codeBracketsIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '800',
    color: '#94A3B8',
  },

  visibilityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 18,
    padding: 14,
    gap: 12,
    marginTop: 18,
    marginBottom: 20,
  },

  closeBottomTextBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  closeBottomText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
  },
});