import { pick, types } from '@react-native-documents/picker';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { getApiErrorMessage } from '../api/errorHandler';
import { profileApi } from '../services/profile.api';
import { referencesApi } from '../services/references.api';

type Props = {
  navigation?: any;
  route?: any;
};

export default function InformasiPribadiAkademikMahasiswaScreen({
  navigation,
}: Props) {
  const [isSaved, setIsSaved] = useState(false);
  const [personalEmail, setPersonalEmail] = useState('');
  const [domicileAddress, setDomicileAddress] = useState('');
  const [accountEmail, setAccountEmail] = useState('');
  const [originalAccountEmail, setOriginalAccountEmail] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [major, setMajor] = useState('');
  const [saving, setSaving] = useState(false);
  const [birthInfo, setBirthInfo] = useState('');
  const [gender, setGender] = useState('');
  const [nationality, setNationality] = useState('');
  const [department, setDepartment] = useState('');
  const [savedAt, setSavedAt] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [profilePhoto, setProfilePhoto] = useState<any>(null);
  const [profilePhotoUrl, setProfilePhotoUrl] = useState('');

  useEffect(() => {
    let mounted = true;
    Promise.allSettled([profileApi.getAccount(), profileApi.getProfile()]).then(
      results => {
        if (!mounted) return;
        const accountResult = results[0];
        const profileResult = results[1];
        if (accountResult.status === 'fulfilled') {
          setAccountEmail(String(accountResult.value.data?.email || ''));
          setOriginalAccountEmail(String(accountResult.value.data?.email || ''));
          setPersonalEmail(String(accountResult.value.data?.email || ''));
        }
        if (profileResult.status === 'fulfilled') {
          const data = profileResult.value.data as Record<string, any> | null;
          setStudentName(String(data?.name || ''));
          setStudentNumber(String(data?.student_number || ''));
          setMajor(String(data?.major || data?.title || ''));
          setDomicileAddress(String(data?.address || ''));
          setBirthInfo(String(data?.birth_place && data?.birth_date ? `${data.birth_place}, ${data.birth_date}` : data?.birth_info || data?.birth_date || ''));
          setGender(String(data?.gender || ''));
          setNationality(String(data?.nationality || ''));
          setDepartment(String(data?.department || data?.faculty || ''));
          setBirthPlace(String(data?.birth_place || ''));
          setBirthDate(String(data?.birth_date || ''));
          setProfilePhotoUrl(String(data?.profile_photo || data?.avatar_url || data?.photo_url || ''));
        }
      },
    );
    return () => {
      mounted = false;
    };
  }, []);

  const handleSaveContact = async () => {
    if (!personalEmail.trim()) {
      Alert.alert('Validasi Data', 'Email akun wajib diisi.');
      return;
    }
    setSaving(true);
    try {
      if (personalEmail.trim() !== originalAccountEmail) {
        await profileApi.updateAccount({ email: personalEmail.trim() });
        setOriginalAccountEmail(personalEmail.trim());
      }
      let uploadedPhotoUrl = profilePhotoUrl;
      if (profilePhoto?.uri) {
        const photoForm = new FormData();
        photoForm.append('file', { uri: profilePhoto.uri, name: profilePhoto.name || 'profile-photo.jpg', type: profilePhoto.type || 'image/jpeg' } as any);
        const uploaded = await referencesApi.uploadFile(photoForm);
        const uploadedData = (uploaded as any)?.data;
        uploadedPhotoUrl = String(uploadedData?.file_url || uploadedData?.url || uploadedData?.publicUrl || uploadedData?.secure_url || uploadedPhotoUrl);
      }
      await profileApi.updateProfile({
        name: studentName.trim(),
        student_number: studentNumber.trim(),
        major: major.trim(),
        address: domicileAddress.trim(),
        profile_photo: uploadedPhotoUrl,
        avatar_url: uploadedPhotoUrl,
      });
      setAccountEmail(personalEmail.trim());
      setIsSaved(true);
      setSavedAt(new Date().toLocaleString('id-ID'));
    } catch (error) {
      Alert.alert(
        'Gagal',
        getApiErrorMessage(error, 'Terjadi kesalahan saat menyimpan perubahan.'),
      );
    } finally {
      setSaving(false);
    }
  };

  const pickProfilePhoto = async () => {
    try {
      const picked: any = await pick({ type: [types.images], allowMultiSelection: false, copyTo: 'cachesDirectory' });
      const selected = Array.isArray(picked) ? picked[0] : picked;
      if (!selected) return;
      if (selected.size && Number(selected.size) > 5 * 1024 * 1024) {
        Alert.alert('Ukuran Terlalu Besar', 'Foto profil maksimal 5 MB.');
        return;
      }
      setProfilePhoto(selected);
      setProfilePhotoUrl(selected.uri);
    } catch (error: any) {
      const cancelled = error?.code === 'DOCUMENT_PICKER_CANCELED' || error?.code === 'OPERATION_CANCELED' || String(error?.message || '').toLowerCase().includes('cancel');
      if (!cancelled) Alert.alert('Gagal Memilih Foto', error?.message || 'Foto profil tidak dapat dipilih.');
    }
  };

  if (isSaved) {
    return (
      <View style={styles.successContainer}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.successTopBar}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.75}
            onPress={() => setIsSaved(false)}>
            <Text style={styles.chevronBackIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.successTopTitle}>
            Informasi Pribadi & Akademik
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.successScrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.successSheetCard}>
            <View style={styles.sheetHandle} />

            <View style={styles.mintCircleOuter}>
              <View style={styles.darkGreenCircle}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.whiteCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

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

            <View style={styles.studentStripCard}>
              <View style={styles.rpAvatarSquare}>
                <Image
                  source={profilePhotoUrl ? { uri: profilePhotoUrl } : require('../assets/Mahasiswa/user-badge.png')}
                  style={{ width: '100%', height: '100%', borderRadius: 12 }}
                  resizeMode="cover"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.stripName}>{studentName || 'Nama belum diisi'}</Text>
                <Text style={styles.stripNpm}>NPM: {studentNumber}</Text>
              </View>

              <View style={styles.activeStudentBadge}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.activeStudentAsset}
                  resizeMode="contain"
                />
                <Text style={styles.activeStudentText}>Mahasiswa Aktif</Text>
              </View>
            </View>

            <View style={styles.summaryHeaderRow}>
              <Text style={styles.summaryUpperLabel}>
                RINGKASAN DATA{'\n'}TERBARU
              </Text>

              <View style={styles.summaryTimeRow}>
                <Image
                  source={require('../assets/Mahasiswa/clock.png')}
                  style={styles.summaryClockAsset}
                  resizeMode="contain"
                />
                <Text style={styles.summaryTimeText}>
                  {savedAt.split(' ')[0]} • {savedAt.split(' ')[1]}{'\n'}WIB
                </Text>
              </View>
            </View>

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
                      source={require('../assets/Mahasiswa/checkg.png')}
                      style={styles.verifiedMiniAsset}
                      resizeMode="contain"
                    />
                    <Text style={styles.verifiedMiniText}>Terverifikasi</Text>
                  </View>
                </View>

                <Text style={styles.summaryFieldValue}>{personalEmail}</Text>
              </View>
            </View>

            {false && (
              <View style={styles.summaryItemCard}>
                <View style={styles.summaryIconSquare}>
                  <Image
                    source={require('../assets/Mahasiswa/mail.png')}
                    style={styles.summaryLeadAsset}
                    resizeMode="contain"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.summaryFieldLabel}>
                    Nomor WhatsApp Aktif
                  </Text>
                  <Text style={styles.summaryFieldValue}>{/*whatsappNumber*/}</Text>
                  <View style={styles.waNotifRow}>
                    <View style={styles.waGreenDot} />
                    <Text style={styles.waGreenText}>
                      Aktif untuk notifikasi akademik & portal
                    </Text>
                  </View>
                </View>
              </View>
            )}

            <View style={styles.summaryItemCard}>
              <View style={styles.summaryIconSquare}>
                <Image
                  source={require('../assets/Mahasiswa/phone.png')}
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

            <View style={styles.securityNoticeBlueCard}>
              <Image
                source={require('../assets/Mahasiswa/tamengceklis.png')}
                style={styles.securityNoticeAsset}
                resizeMode="contain"
              />
              <Text style={styles.securityNoticeText}>
                Pemberitahuan keamanan konfirmasi telah otomatis dikirimkan ke
                WhatsApp & email baru Anda demi perlindungan akun mahasiswa.
              </Text>
            </View>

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
      <StatusBar barStyle="dark-content" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.chevronBackIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topHeaderTitle}>Informasi Pribadi & Akademik</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.avatarSection}>
          <View style={styles.avatarRingWrapper}>
            <View style={styles.avatarCircleBg}>
              <Image
                source={profilePhotoUrl ? { uri: profilePhotoUrl } : require('../assets/Mahasiswa/user-badge.png')}
                style={styles.avatarMainAsset}
                resizeMode="cover"
              />
            </View>

            <TouchableOpacity
              style={styles.cameraBadgeCircle}
              activeOpacity={0.8}
              onPress={pickProfilePhoto}>
              <Image
                source={require('../assets/Mahasiswa/camera.png')}
                style={styles.cameraBadgeAsset}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleWithIcon}>
              <Image
                source={require('../assets/Mahasiswa/user-badge.png')}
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

          <Text style={styles.fieldLabel}>Nama Mahasiswa</Text>
          <View style={styles.editableInputBox}><TextInput style={styles.editableTextInput} value={studentName} onChangeText={setStudentName} placeholder="Nama mahasiswa" /></View>

          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>Nomor Pokok Mahasiswa (NPM)</Text>
          <View style={styles.editableInputBox}><TextInput style={styles.editableTextInput} value={studentNumber} onChangeText={setStudentNumber} keyboardType="number-pad" placeholder="Nomor Pokok Mahasiswa" /></View>

          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>Program Studi / Jurusan</Text>
          <View style={styles.editableInputBox}><TextInput style={styles.editableTextInput} value={major} onChangeText={setMajor} placeholder="Contoh: D4 Rekayasa Perangkat Lunak" /></View>
        </View>

        <View style={styles.sectionCard}>
          <View style={[styles.sectionHeaderRow, { marginBottom: 14 }]}>
            <View style={styles.sectionTitleWithIcon}>
              <Image
                source={require('../assets/Mahasiswa/grad-cap.png')}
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
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleWithIcon}>
              <Image
                source={require('../assets/Mahasiswa/user-badge.png')}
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
                source={require('../assets/Mahasiswa/checkb.png')}
                style={styles.institutionCheckAsset}
                resizeMode="contain"
              />
              <Text style={styles.institutionText}>Akun Institusi</Text>
            </View>
          </View>

          <View style={styles.lockedInputBox}>
            <Text style={styles.lockedInputText}>
              {accountEmail || 'Email akun belum diisi'}
            </Text>
            <Image
              source={require('../assets/Mahasiswa/lock.png')}
              style={styles.trailingMutedAsset}
              resizeMode="contain"
            />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>
            Email Pribadi / Cadangan
          </Text>
          <View style={styles.editableInputBox}>
            <Image
              source={require('../assets/Mahasiswa/mail.png')}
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

          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>
            Alamat Domisili Saat Ini (Kosan / Rumah)
          </Text>
          <View style={styles.editableTextAreaBox}>
            <Image
              source={require('../assets/Mahasiswa/location.png')}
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

      <View style={styles.bottomFooter}>
        <TouchableOpacity
          style={[styles.saveContactBtn, saving && { opacity: 0.65 }]}
          activeOpacity={0.85}
          disabled={saving}
          onPress={handleSaveContact}>
          <Image
            source={require('../assets/Mahasiswa/document.png')}
            style={styles.saveContactAsset}
            resizeMode="contain"
          />
          <Text style={styles.saveContactText}>{saving ? 'Menyimpan...' : 'Simpan Perubahan Kontak'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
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
  chevronBackIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: '#0A2942',
    lineHeight: 24,
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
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
    width: 84,
    height: 84,
    position: 'relative',
  },
  avatarCircleBg: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarMainAsset: {
    width: 40,
    height: 40,
    tintColor: '#0A2942',
  },
  cameraBadgeCircle: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cameraBadgeAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },

  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F1F5F9',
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
    width: 16,
    height: 16,
    tintColor: '#0284C7',
  },
  sectionHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  ubahMutedLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#64748B',
  },

  fieldLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#475569',
    marginBottom: 6,
  },
  lockedInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    paddingHorizontal: 13,
    minHeight: 44,
    gap: 8,
  },
  lockedInputText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    flex: 1,
  },
  trailingMutedAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  twoColRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },

  academicSmallLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginBottom: 2,
  },
  academicBoldValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    lineHeight: 18,
  },
  academicDegreeSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },

  updatablePill: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 10,
  },
  updatablePillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#0369A1',
  },
  ssoLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  institutionBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  institutionCheckAsset: {
    width: 11,
    height: 11,
    tintColor: '#0284C7',
  },
  institutionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0284C7',
  },

  editableInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    paddingHorizontal: 13,
    height: 44,
    gap: 9,
  },
  leadingInputAsset: {
    width: 14,
    height: 14,
    tintColor: '#475569',
  },
  editableTextInput: {
    flex: 1,
    fontFamily: 'Inter-Medium',
    fontSize: 12.5,
    color: '#0F172A',
    paddingVertical: 0,
  },
  editableTextAreaBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    minHeight: 68,
    gap: 9,
  },
  editableTextArea: {
    flex: 1,
    fontFamily: 'Inter-Medium',
    fontSize: 12.5,
    color: '#0F172A',
    lineHeight: 18,
    padding: 0,
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  saveContactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 13,
    height: 48,
    gap: 8,
  },
  saveContactAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  saveContactText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },

  successContainer: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  successTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
    paddingHorizontal: 16,
    gap: 14,
  },
  successTopTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },
  successScrollContent: {
    padding: 14,
    paddingBottom: 30,
  },
  successSheetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    marginBottom: 18,
  },
  mintCircleOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#A7F3D0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  darkGreenCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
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
    paddingHorizontal: 11,
    paddingVertical: 4.5,
    borderRadius: 12,
    gap: 6,
    marginBottom: 12,
  },
  cloudSyncDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  cloudSyncText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#334155',
  },
  successTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18.5,
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 8,
  },
  successSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 17.5,
    marginBottom: 16,
  },

  studentStripCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 11,
    gap: 10,
    marginBottom: 16,
  },
  rpAvatarSquare: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rpAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#FFFFFF',
  },
  stripName: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  stripNpm: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 1,
  },
  activeStudentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  activeStudentAsset: {
    width: 11,
    height: 11,
    tintColor: '#059669',
  },
  activeStudentText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#059669',
  },

  summaryHeaderRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryUpperLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    color: '#64748B',
    lineHeight: 14,
    letterSpacing: 0.3,
  },
  summaryTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  summaryClockAsset: {
    width: 12,
    height: 12,
    tintColor: '#64748B',
  },
  summaryTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    lineHeight: 14,
  },

  summaryItemCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    padding: 12,
    gap: 10,
    marginBottom: 10,
  },
  summaryIconSquare: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  atSymbolText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0A2942',
  },
  summaryLeadAsset: {
    width: 14,
    height: 14,
    tintColor: '#0A2942',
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
    fontSize: 10.5,
    color: '#64748B',
    marginBottom: 2,
  },
  verifiedPillMini: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 3,
  },
  verifiedMiniAsset: {
    width: 10,
    height: 10,
    tintColor: '#059669',
  },
  verifiedMiniText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#059669',
  },
  summaryFieldValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    lineHeight: 17.5,
  },
  waNotifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  waGreenDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#10B981',
  },
  waGreenText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#059669',
  },

  securityNoticeBlueCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EFF6FF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 12,
    gap: 9,
    marginTop: 4,
    marginBottom: 16,
  },
  securityNoticeAsset: {
    width: 15,
    height: 15,
    tintColor: '#0284C7',
    marginTop: 2,
  },
  securityNoticeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#334155',
    lineHeight: 16.5,
    flex: 1,
  },

  finishNavyBtn: {
    width: '100%',
    height: 48,
    borderRadius: 13,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishNavyBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },
});
