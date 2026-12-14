import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { profileApi } from '../services/profile.api';

export const INFO_PRIBADI_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  userBadge: require('../assets/Mahasiswa/user-badge.png'),
  camera: require('../assets/Mahasiswa/camera.png'),
  lock: require('../assets/Mahasiswa/lock.png'),
  tamengCeklis: require('../assets/Mahasiswa/tamengceklis.png'),
  calendar: require('../assets/Mahasiswa/calendar.png'),
  gradCap: require('../assets/Mahasiswa/grad-cap.png'),
  checkBlue: require('../assets/Mahasiswa/checkb.png'),
  checkGreen: require('../assets/Mahasiswa/checkg.png'),
  mail: require('../assets/Mahasiswa/mail.png'),
  phone: require('../assets/Mahasiswa/phone.png'),
  location: require('../assets/Mahasiswa/location.png'),
  document: require('../assets/Mahasiswa/document.png'),
  clock: require('../assets/Mahasiswa/clock.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

export default function InformasiPribadiAkademikMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [avatarUri, setAvatarUri] = useState<string | null>(
    route?.params?.avatarUri || null,
  );
  const [student, setStudent] = useState<any>(null);
  const [accountEmail, setAccountEmail] = useState<string>('');
  const [personalEmail, setPersonalEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [domicileAddress, setDomicileAddress] = useState('');

  useEffect(() => {
    let mounted = true;
    Promise.all([
      profileApi.getAccount().catch(() => null),
      profileApi.getStudentProfile().catch(() => null),
    ]).then(([accRes, stuRes]: any[]) => {
      if (!mounted) return;
      const acc = accRes?.data;
      const stu = stuRes?.data;
      if (acc?.email) setAccountEmail(acc.email);
      if (stu) {
        setStudent(stu);
        setPersonalEmail(stu.personal_email || acc?.email || '');
        setWhatsappNumber(stu.phone || acc?.phone || '');
        setDomicileAddress(stu.bio || stu.address || '');
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const studentName = student?.name || 'Mahasiswa POLAR';
  const studentNpm = student?.npm || '-';
  const studentMajor = student?.major || 'Teknologi Informasi';
  const studentProgram = student?.study_program || 'Politeknik Negeri Lampung';
  const studentInitials =
    studentName
      .split(/\s+/)
      .slice(0, 2)
      .map((w: string) => w[0] || '')
      .join('')
      .toUpperCase() || 'MH';

  const handleSaveContact = async () => {
    if (!whatsappNumber.trim() || !domicileAddress.trim()) {
      Alert.alert(
        'Validasi Data',
        'Nomor WhatsApp dan bio/alamat domisili wajib diisi.',
      );
      return;
    }
    try {
      setSaving(true);
      await profileApi.updateStudentProfile({
        phone: whatsappNumber.trim(),
        bio: domicileAddress.trim(),
      });
      setIsSaved(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Menyimpan',
        err?.message || 'Tidak dapat memperbarui profil mahasiswa.',
      );
    } finally {
      setSaving(false);
    }
  };

  if (isSaved) {
    return (
      <View style={styles.successContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#F6F9FC" />

        {/* Top Header */}
        <View style={styles.successTopBar}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.75}
            onPress={() => setIsSaved(false)}>
            <Image
              source={INFO_PRIBADI_ASSETS.backArrow}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.topHeaderTitle}>Informasi Pribadi & Akademik</Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.successScrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.successSheetCard}>
            <View style={styles.sheetHandle} />

            {/* Mint Success Circle */}
            <View style={styles.mintCircleOuter}>
              <View style={styles.darkGreenCircle}>
                <Image
                  source={INFO_PRIBADI_ASSETS.checkBlue}
                  style={styles.whiteCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* Cloud Sync Pill */}
            <View style={styles.cloudSyncPill}>
              <View style={styles.cloudSyncDot} />
              <Text style={styles.cloudSyncText}>SIAKAD POLAR Cloud Sync</Text>
            </View>

            <Text style={styles.successTitle}>
              Perubahan Kontak Berhasil{'\n'}Disimpan
            </Text>

            <Text style={styles.successSubtitle}>
              Data kontak dan alamat domisili Anda telah berhasil diperbarui dan
              disinkronkan ke sistem POLAR Politeknik Negeri Lampung.
            </Text>

            {/* Student Identity Strip */}
            <View style={styles.studentStripCard}>
              <View style={styles.rpAvatarSquare}>
                <Text style={styles.rpAvatarText}>{studentInitials}</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.stripName}>{studentName}</Text>
                <Text style={styles.stripNpm}>NPM: {studentNpm}</Text>
              </View>

              <View style={styles.activeStudentBadge}>
                <Image
                  source={INFO_PRIBADI_ASSETS.checkGreen}
                  style={styles.activeStudentAsset}
                  resizeMode="contain"
                />
                <Text style={styles.activeStudentText}>Mahasiswa Aktif</Text>
              </View>
            </View>

            {/* Summary Header */}
            <View style={styles.summaryHeaderRow}>
              <Text style={styles.summaryUpperLabel}>
                RINGKASAN DATA{'\n'}TERBARU
              </Text>

              <View style={styles.summaryTimeRow}>
                <Image
                  source={INFO_PRIBADI_ASSETS.clock}
                  style={styles.summaryClockAsset}
                  resizeMode="contain"
                />
                <Text style={styles.summaryTimeText}>
                  24 Feb 2025 • 14:32{'\n'}WIB
                </Text>
              </View>
            </View>

            {/* Email Summary Card */}
            <View style={styles.summaryItemCard}>
              <View style={styles.summaryIconSquare}>
                <Text style={styles.atSymbolText}>@</Text>
              </View>

              <View style={{ flex: 1 }}>
                <View style={styles.emailTopSplitRow}>
                  <Text style={styles.summaryFieldLabel}>
                    Email Pribadi Utama
                  </Text>
                  <View style={styles.verifiedPillMini}>
                    <Image
                      source={INFO_PRIBADI_ASSETS.checkGreen}
                      style={styles.verifiedMiniAsset}
                      resizeMode="contain"
                    />
                    <Text style={styles.verifiedMiniText}>Terverifikasi</Text>
                  </View>
                </View>

                <Text style={styles.summaryFieldValue}>{personalEmail}</Text>
              </View>
            </View>

            {/* WhatsApp Summary Card */}
            <View style={styles.summaryItemCard}>
              <View style={styles.summaryIconSquare}>
                <Image
                  source={INFO_PRIBADI_ASSETS.mail}
                  style={styles.summaryLeadAsset}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.summaryFieldLabel}>
                  Nomor WhatsApp Aktif
                </Text>
                <Text style={styles.summaryFieldValue}>{whatsappNumber}</Text>
                <View style={styles.waNotifRow}>
                  <View style={styles.waGreenDot} />
                  <Text style={styles.waGreenText}>
                    Aktif untuk notifikasi akademik & portal
                  </Text>
                </View>
              </View>
            </View>

            {/* Address Summary Card */}
            <View style={styles.summaryItemCard}>
              <View style={styles.summaryIconSquare}>
                <Image
                  source={INFO_PRIBADI_ASSETS.location}
                  style={styles.summaryLeadAsset}
                  resizeMode="contain"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.summaryFieldLabel}>
                  Alamat Domisili Kampus
                </Text>
                <Text style={styles.summaryFieldValue}>{domicileAddress}</Text>
              </View>
            </View>

            {/* Security Notice */}
            <View style={styles.securityNoticeBlueCard}>
              <Image
                source={INFO_PRIBADI_ASSETS.tamengCeklis}
                style={styles.securityNoticeAsset}
                resizeMode="contain"
              />
              <Text style={styles.securityNoticeText}>
                Pemberitahuan keamanan konfirmasi telah otomatis dikirimkan ke
                WhatsApp & email baru Anda demi perlindungan akun mahasiswa.
              </Text>
            </View>

            {/* Finish Button */}
            <TouchableOpacity
              style={styles.finishNavyBtn}
              activeOpacity={0.85}
              onPress={() => navigation?.goBack()}>
              <Text style={styles.finishNavyBtnText}>
                Selesai & Kembali ke Profil →
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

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
            source={INFO_PRIBADI_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Informasi Pribadi & Akademik</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarRingWrapper}>
            <View style={styles.avatarCircleBg}>
              {avatarUri ? (
                <Image
                  source={{ uri: avatarUri }}
                  style={styles.avatarPhotoImage}
                  resizeMode="cover"
                />
              ) : (
                <Image
                  source={INFO_PRIBADI_ASSETS.userBadge}
                  style={styles.avatarMainAsset}
                  resizeMode="contain"
                />
              )}
            </View>

            <TouchableOpacity
              style={styles.cameraBadgeCircle}
              activeOpacity={0.8}
              onPress={() =>
                Alert.alert(
                  'Ubah Foto Profil',
                  'Pilih foto profil resmi mahasiswa dari galeri atau kamera.',
                  [
                    {
                      text: 'Reset Placeholder',
                      onPress: () => setAvatarUri(null),
                    },
                    { text: 'Tutup', style: 'cancel' },
                  ],
                )
              }>
              <Image
                source={INFO_PRIBADI_ASSETS.camera}
                style={styles.cameraBadgeAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Data Diri Mahasiswa Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleWithIcon}>
              <Image
                source={INFO_PRIBADI_ASSETS.userBadge}
                style={styles.sectionHeaderAsset}
                resizeMode="contain"
              />
              <Text style={styles.sectionHeaderTitle}>Data Diri Mahasiswa</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  'Sinkronisasi SIAKAD',
                  'Perubahan data identitas utama dilakukan melalui portal BAAK SIAKAD Polinela.',
                )
              }>
              <Text style={styles.ubahMutedLink}>Ubah</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.fieldLabel}>Nama Lengkap Sesuai KTP / Ijazah</Text>
          <View style={styles.lockedInputBox}>
            <Text style={styles.lockedInputText}>{studentName}</Text>
            <Image
              source={INFO_PRIBADI_ASSETS.lock}
              style={styles.trailingMutedAsset}
              resizeMode="contain"
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
            Nomor Pokok Mahasiswa
          </Text>
          <View style={styles.lockedInputBox}>
            <Text style={styles.lockedInputText}>{studentNpm}</Text>
            <Image
              source={INFO_PRIBADI_ASSETS.tamengCeklis}
              style={styles.trailingMutedAsset}
              resizeMode="contain"
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
            Tempat, Tanggal Lahir
          </Text>
          <View style={styles.lockedInputBox}>
            <Text style={styles.lockedInputText}>
              Bandar Lampung, 14 Mei 2003
            </Text>
            <Image
              source={INFO_PRIBADI_ASSETS.calendar}
              style={styles.trailingMutedAsset}
              resizeMode="contain"
            />
          </View>

          <View style={styles.twoColRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>Jenis Kelamin</Text>
              <View style={styles.lockedInputBox}>
                <Text style={styles.lockedInputText}>Laki-laki</Text>
              </View>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>Kewarganegaraan</Text>
              <View style={styles.lockedInputBox}>
                <Text style={styles.lockedInputText}>Indonesia (WNI)</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Informasi Akademik Card */}
        <View style={styles.sectionCard}>
          <View style={[styles.sectionHeaderRow, { marginBottom: 14 }]}>
            <View style={styles.sectionTitleWithIcon}>
              <Image
                source={INFO_PRIBADI_ASSETS.gradCap}
                style={styles.sectionHeaderAsset}
                resizeMode="contain"
              />
              <Text style={styles.sectionHeaderTitle}>Informasi Akademik</Text>
            </View>
          </View>

          <Text style={styles.academicSmallLabel}>Perguruan Tinggi</Text>
          <Text style={styles.academicBoldValue}>
            Politeknik Negeri Lampung (Polinela)
          </Text>

          <Text style={[styles.academicSmallLabel, { marginTop: 13 }]}>
            Jurusan
          </Text>
          <Text style={styles.academicBoldValue}>{studentMajor}</Text>

          <Text style={[styles.academicSmallLabel, { marginTop: 13 }]}>
            Program Studi & Jenjang
          </Text>
          <Text style={styles.academicBoldValue}>
            {studentProgram}
          </Text>
          <Text style={styles.academicDegreeSub}>
            Politeknik Negeri Lampung
          </Text>
        </View>

        {/* Kontak & Domisili Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleWithIcon}>
              <Image
                source={INFO_PRIBADI_ASSETS.userBadge}
                style={styles.sectionHeaderAsset}
                resizeMode="contain"
              />
              <Text style={styles.sectionHeaderTitle}>Kontak & Domisili</Text>
            </View>

            <View style={styles.updatablePill}>
              <Text style={styles.updatablePillText}>Dapat Diperbarui</Text>
            </View>
          </View>

          <View style={styles.ssoLabelRow}>
            <Text style={styles.fieldLabel}>Email Kampus Resmi (SSO)</Text>
            <View style={styles.institutionBadgeRow}>
              <Image
                source={INFO_PRIBADI_ASSETS.checkBlue}
                style={styles.institutionCheckAsset}
                resizeMode="contain"
              />
              <Text style={styles.institutionText}>Akun Institusi</Text>
            </View>
          </View>

          <View style={styles.lockedInputBox}>
            <Text style={styles.lockedInputText}>
              {accountEmail || '-'}
            </Text>
            <Image
              source={INFO_PRIBADI_ASSETS.lock}
              style={styles.trailingMutedAsset}
              resizeMode="contain"
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
            Email Pribadi / Cadangan
          </Text>
          <View style={styles.editableInputBox}>
            <Image
              source={INFO_PRIBADI_ASSETS.mail}
              style={styles.leadingInputAsset}
              resizeMode="contain"
            />
            <TextInput
              style={styles.editableTextInput}
              value={personalEmail}
              onChangeText={setPersonalEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Masukkan email pribadi"
              placeholderTextColor="#94A3B8"
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
            Nomor WhatsApp Aktif
          </Text>
          <View style={styles.editableInputBox}>
            <Image
              source={INFO_PRIBADI_ASSETS.phone}
              style={styles.leadingInputAsset}
              resizeMode="contain"
            />
            <TextInput
              style={styles.editableTextInput}
              value={whatsappNumber}
              onChangeText={setWhatsappNumber}
              keyboardType="phone-pad"
              placeholder="Masukkan nomor WhatsApp"
              placeholderTextColor="#94A3B8"
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
            Alamat Domisili Saat Ini (Kosan / Rumah)
          </Text>
          <View style={styles.editableTextAreaBox}>
            <Image
              source={INFO_PRIBADI_ASSETS.location}
              style={[styles.leadingInputAsset, { marginTop: 2 }]}
              resizeMode="contain"
            />
            <TextInput
              style={styles.editableTextArea}
              value={domicileAddress}
              onChangeText={setDomicileAddress}
              multiline
              textAlignVertical="top"
              placeholder="Masukkan alamat domisili saat ini"
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Footer */}
      <View style={styles.bottomFooter}>
        <TouchableOpacity
          style={styles.saveContactBtn}
          activeOpacity={0.85}
          onPress={handleSaveContact}>
          <Image
            source={INFO_PRIBADI_ASSETS.document}
            style={styles.saveContactAsset}
            resizeMode="contain"
          />
          <Text style={styles.saveContactText}>Simpan Perubahan Kontak</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 13,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
    gap: 12,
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
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },

  avatarSection: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  avatarRingWrapper: {
    width: 96,
    height: 96,
    position: 'relative',
  },
  avatarCircleBg: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#DCEBF8',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarPhotoImage: {
    width: '100%',
    height: '100%',
  },
  avatarMainAsset: {
    width: 42,
    height: 42,
    tintColor: '#06263D',
  },
  cameraBadgeCircle: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E3A52',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
  },
  cameraBadgeAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },

  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 16,
    marginBottom: 16,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionHeaderAsset: {
    width: 17,
    height: 17,
    tintColor: '#0284C7',
  },
  sectionHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  ubahMutedLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748B',
  },

  fieldLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 7,
  },
  lockedInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    paddingHorizontal: 14,
    minHeight: 48,
    gap: 8,
  },
  lockedInputText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  trailingMutedAsset: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
  },
  twoColRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
  },

  academicSmallLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },
  academicBoldValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 20.5,
  },
  academicDegreeSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },

  updatablePill: {
    backgroundColor: '#E5EEF8',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 12,
  },
  updatablePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '600',
    color: '#334155',
  },
  ssoLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  institutionBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  institutionCheckAsset: {
    width: 12,
    height: 12,
    tintColor: '#1D70B8',
  },
  institutionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '600',
    color: '#1D70B8',
  },

  editableInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    paddingHorizontal: 14,
    height: 48,
    gap: 10,
  },
  leadingInputAsset: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
  },
  editableTextInput: {
    flex: 1,
    fontFamily: 'Inter-Medium',
    fontSize: 13.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
  editableTextAreaBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 74,
    gap: 10,
  },
  editableTextArea: {
    flex: 1,
    fontFamily: 'Inter-Medium',
    fontSize: 13.5,
    color: '#0F172A',
    lineHeight: 19.5,
    padding: 0,
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#EEF2F6',
  },
  saveContactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 14,
    height: 50,
    gap: 9,
  },
  saveContactAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  saveContactText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  successContainer: {
    flex: 1,
    backgroundColor: '#EFF3F7',
  },
  successTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7FAFD',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 13,
    paddingHorizontal: 16,
    gap: 12,
  },
  successScrollContent: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 30,
  },
  successSheetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EEF5',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    marginBottom: 18,
  },
  mintCircleOuter: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#A7F3D0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  darkGreenCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#065F46',
    alignItems: 'center',
    justifyContent: 'center',
  },
  whiteCheckAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  cloudSyncPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 5.5,
    borderRadius: 14,
    gap: 6,
    marginBottom: 14,
  },
  cloudSyncDot: {
    width: 6.5,
    height: 6.5,
    borderRadius: 3.25,
    backgroundColor: '#10B981',
  },
  cloudSyncText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '600',
    color: '#334155',
  },
  successTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 27,
    letterSpacing: -0.2,
    marginBottom: 9,
  },
  successSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 16,
  },

  studentStripCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 15,
    padding: 12,
    gap: 10,
    marginBottom: 18,
  },
  rpAvatarSquare: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rpAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  stripName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  stripNpm: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 1,
  },
  activeStudentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  activeStudentAsset: {
    width: 12,
    height: 12,
    tintColor: '#059669',
  },
  activeStudentText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    fontWeight: '600',
    color: '#059669',
  },

  summaryHeaderRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  summaryUpperLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#64748B',
    lineHeight: 15.5,
    letterSpacing: 0.4,
  },
  summaryTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryClockAsset: {
    width: 13,
    height: 13,
    tintColor: '#64748B',
  },
  summaryTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 15.5,
  },

  summaryItemCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FAFBFD',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEF2F6',
    padding: 13,
    gap: 11,
    marginBottom: 11,
  },
  summaryIconSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  atSymbolText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#06263D',
  },
  summaryLeadAsset: {
    width: 15,
    height: 15,
    tintColor: '#06263D',
  },
  emailTopSplitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 2,
  },
  summaryFieldLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 2,
  },
  verifiedPillMini: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  verifiedMiniAsset: {
    width: 11,
    height: 11,
    tintColor: '#059669',
  },
  verifiedMiniText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    fontWeight: '600',
    color: '#059669',
  },
  summaryFieldValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 18.5,
  },
  waNotifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },
  waGreenDot: {
    width: 5.5,
    height: 5.5,
    borderRadius: 2.75,
    backgroundColor: '#10B981',
  },
  waGreenText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    fontWeight: '600',
    color: '#059669',
  },

  securityNoticeBlueCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EEF5FC',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#DCE9F7',
    padding: 13,
    gap: 10,
    marginTop: 3,
    marginBottom: 16,
  },
  securityNoticeAsset: {
    width: 16,
    height: 16,
    tintColor: '#0284C7',
    marginTop: 2,
  },
  securityNoticeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#334155',
    lineHeight: 18,
    flex: 1,
  },

  finishNavyBtn: {
    width: '100%',
    height: 52,
    borderRadius: 15,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishNavyBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});