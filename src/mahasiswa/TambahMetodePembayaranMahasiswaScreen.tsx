import React, { useEffect, useState } from 'react';
import { profileApi } from '../services/profile.api';
import { profileApi } from '../services/profile.api';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';

type Props = {
  navigation?: any;
  route?: any;
};

type BankOption = {
  id: string;
  shortName: string;
  fullName: string;
  branchShort: string;
  branch: string;
  refPrefix: string;
};

const BANK_OPTIONS: BankOption[] = [
  {
    id: 'bca',
    shortName: 'BCA',
    fullName: 'Bank BCA (PT Bank Central Asia Tbk)',
    branchShort: 'BCA - Kantor Cabang Teluk Betung',
    branch: 'KCP Teluk Betung, Bandar Lampung',
    refPrefix: 'BCA',
  },
  {
    id: 'mandiri',
    shortName: 'Mandiri',
    fullName: 'Bank Mandiri (PT Bank Mandiri Persero Tbk)',
    branchShort: 'Mandiri - Kantor Cabang Malahayati',
    branch: 'KC Bandar Lampung Malahayati',
    refPrefix: 'MDR',
  },
  {
    id: 'lampung',
    shortName: 'Bank Lampung',
    fullName: 'Bank Lampung (PT Bank Pembangunan Daerah Lampung)',
    branchShort: 'Bank Lampung - Kantor Pusat',
    branch: 'Kantor Pusat Wolter Monginsidi',
    refPrefix: 'LMP',
  },
  {
    id: 'bsi',
    shortName: 'BSI',
    fullName: 'Bank Syariah Indonesia (PT Bank Syariah Indonesia Tbk)',
    branchShort: 'BSI - Kantor Cabang Kedaton',
    branch: 'KC Bandar Lampung Kedaton',
    refPrefix: 'BSI',
  },
];

export default function TambahMetodePembayaranMahasiswaScreen({
  navigation,
}: Props) {
  const [isSaved, setIsSaved] = useState(false);
  const [selectedBankId, setSelectedBankId] = useState('bca');
  const [showDropdown, setShowDropdown] = useState(false);
  const [accountNumber, setAccountNumber] = useState('02819284102');
  const [isAccountVerified, setIsAccountVerified] = useState(false);
  const [isPrimary, setIsPrimary] = useState(true);
  const [studentName, setStudentName] = useState('MAHASISWA POLAR');

  useEffect(() => {
    let mounted = true;
    profileApi
      .getProfile()
      .then((res: any) => {
        if (mounted && res?.data?.name) {
          setStudentName(String(res.data.name).toUpperCase());
        }
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, []);

  const selectedBank =
    BANK_OPTIONS.find(b => b.id === selectedBankId) || BANK_OPTIONS[0];

  const formatAccountDisplay = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 11) {
      return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
    }
    return digits.replace(/(\d{4})(?=\d)/g, '$1-');
  };

  const handleCheckAccount = () => {
    if (accountNumber.replace(/\D/g, '').length < 8) {
      Alert.alert(
        'Validasi Nomor Rekening',
        'Masukkan minimal 8 digit nomor rekening untuk pengecekan.',
      );
      return;
    }
    setIsAccountVerified(true);
  };

  const [isSaving, setIsSaving] = useState(false);

  const handleSaveAccount = async () => {
    if (isSaving) return;
    const digits = accountNumber.replace(/\D/g, '');
    if (digits.length < 8) {
      Alert.alert(
        'Validasi Nomor Rekening',
        'Masukkan minimal 8 digit nomor rekening yang valid.',
      );
      return;
    }
    try {
      setIsSaving(true);
      await profileApi.updateProfile({
        bank_name: selectedBank.fullName,
        bank_account_number: digits,
        is_primary_payment: isPrimary,
      });
      setIsSaved(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Menyimpan',
        err?.message || 'Tidak dapat menyimpan metode pembayaran.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isSaved) {
    const formattedNumber = formatAccountDisplay(accountNumber);
    const refCode = `REG-${selectedBank.refPrefix}-21753024-9812`;

    return (
      <View style={styles.successContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

        <View style={styles.successTopBar}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.75}
            onPress={() => setIsSaved(false)}>
            <Text style={styles.chevronBackIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.successTopTitle}>Simpan Nomor Rekenin</Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.successScrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.mintRingOuter}>
            <View style={styles.mintRingInner}>
              <View style={styles.darkGreenCircle}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.mintCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>
          </View>

          <Text style={styles.successMainHeading}>
            Rekening Berhasil Disimpan!
          </Text>
          <Text style={styles.successSubHeading}>
            Rekening Bank {selectedBank.shortName} Anda telah divalidasi.
          </Text>

          <View style={styles.receiptCard}>
            <View style={styles.receiptTopAccentBar} />

            <View style={styles.receiptBankHeader}>
              <View style={styles.bankLogoBox}>
                <Text style={styles.bankLogoMain}>
                  {selectedBank.shortName.toUpperCase()}
                </Text>
                <Text style={styles.bankLogoSub}>BANK</Text>
              </View>

              <View style={{ flex: 1 }}>
                <View style={styles.bankNameIconRow}>
                  <Text style={styles.receiptBankTitle}>
                    Bank {selectedBank.shortName}
                  </Text>
                  <Image
                    source={require('../assets/Mahasiswa/bank.png')}
                    style={styles.bankSmallBlueAsset}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.receiptBankFull}>
                  {selectedBank.fullName.replace(/^[^(]+\(|\)$/g, '')}
                </Text>
              </View>

              <View style={styles.verifiedMintBadge}>
                <Image
                  source={require('../assets/Mahasiswa/tamengceklis.png')}
                  style={styles.verifiedMintAsset}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedMintText}>Terverifikasi</Text>
              </View>
            </View>

            {isPrimary && (
              <View style={styles.defaultPrimaryPill}>
                <Text style={styles.defaultStarText}>☆</Text>
                <Text style={styles.defaultPrimaryText}>
                  Rekening Utama (Default)
                </Text>
              </View>
            )}

            <View style={styles.accountBoxGray}>
              <View style={{ flex: 1 }}>
                <Text style={styles.accountBoxLabel}>
                  NOMOR REKENING {selectedBank.shortName.toUpperCase()}
                </Text>
                <Text style={styles.accountBoxDigits}>{formattedNumber}</Text>
              </View>

              <TouchableOpacity
                style={styles.copyWhiteBtn}
                activeOpacity={0.8}
                onPress={() =>
                  Alert.alert(
                    'Nomor Disalin',
                    `${accountNumber} berhasil disalin ke clipboard.`,
                  )
                }>
                <Image
                  source={require('../assets/Mahasiswa/document.png')}
                  style={styles.copyWhiteAsset}
                  resizeMode="contain"
                />
                <Text style={styles.copyWhiteText}>Salin</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.ownerDetailRow}>
              <View style={styles.ownerLabelSide}>
                <Image
                  source={require('../assets/Mahasiswa/user-badge.png')}
                  style={styles.detailLeadAsset}
                  resizeMode="contain"
                />
                <Text style={styles.detailMutedLabel}>Pemilik Rekening</Text>
              </View>

              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.ownerNameBold}>{studentName}</Text>
                <Text style={styles.ownerNpmMuted}>NPM 21753024</Text>
              </View>
            </View>

            <View style={styles.branchGrayBox}>
              <Image
                source={require('../assets/Mahasiswa/document.png')}
                style={styles.branchBuildingAsset}
                resizeMode="contain"
              />
              <Text style={styles.branchLeftLabel}>Kantor{'\n'}Cabang</Text>
              <Text style={styles.branchRightValue}>
                {selectedBank.branch}
              </Text>
            </View>

            <View style={styles.metaLineRow}>
              <View style={styles.metaLineLeft}>
                <Image
                  source={require('../assets/Mahasiswa/clock.png')}
                  style={styles.detailLeadAsset}
                  resizeMode="contain"
                />
                <Text style={styles.detailMutedLabel}>Waktu Registrasi</Text>
              </View>
              <Text style={styles.metaTimeValue}>24 Okt 2024, 14:32 WIB</Text>
            </View>

            <View style={[styles.metaLineRow, { marginBottom: 0 }]}>
              <View style={styles.metaLineLeft}>
                <Text style={styles.hashSymbol}>#</Text>
                <Text style={styles.detailMutedLabel}>ID Referensi</Text>
              </View>
              <Text style={styles.metaRefBlue}>{refCode}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.backToBankListBtn}
            activeOpacity={0.8}
            onPress={() => navigation?.navigate('MBankingEWalletMahasiswa')}>
            <Text style={styles.backToBankListText}>
              Lihat Daftar Rekening
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backToHomePolarBtn}
            activeOpacity={0.8}
            onPress={() => navigation?.navigate('BerandaMahasiswa')}>
            <Image
              source={require('../assets/Mahasiswa/ic-beranda.png')}
              style={styles.homeBlueAsset}
              resizeMode="contain"
            />
            <Text style={styles.backToHomePolarText}>
              Kembali ke Beranda POLAR
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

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

        <View style={{ flex: 1 }}>
          <Text style={styles.topHeaderTitle}>Tambah Metode Pencairan</Text>
          <Text style={styles.topHeaderSub}>Rekening Bank</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.irisBannerCard}>
          <View style={styles.irisTopRow}>
            <View style={styles.irisShieldSquare}>
              <Image
                source={require('../assets/Mahasiswa/tamengceklis.png')}
                style={styles.irisShieldAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.irisTitleRow}>
                <Text style={styles.irisTitleText}>
                  Integrasi POLAR & Iris Gateway
                </Text>
                <View style={styles.otomatisMintPill}>
                  <Text style={styles.otomatisMintText}>Otomatis</Text>
                </View>
              </View>

              <Text style={styles.irisDescText}>
                Nama pemilik rekening atau e-wallet wajib{' '}
                <Text style={styles.irisDescBold}>identik 100%</Text> dengan
                profil SIAKAD Polinela guna otorisasi pencairan honor proyek
                industri.
              </Text>
            </View>
          </View>

          <View style={styles.studentIdentityBox}>
            <Image
              source={require('../assets/Mahasiswa/user-badge.png')}
              style={styles.studentIdAsset}
              resizeMode="contain"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.studentIdLabel}>
                Data Mahasiswa Terdaftar
              </Text>
              <Text style={styles.studentIdName}>{studentName}</Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.studentNpmLabel}>NPM</Text>
              <Text style={styles.studentNpmValue}>21753024</Text>
            </View>
          </View>
        </View>

        <View style={styles.bankTabPill}>
          <Image
            source={require('../assets/Mahasiswa/bank.png')}
            style={styles.bankTabAsset}
            resizeMode="contain"
          />
          <Text style={styles.bankTabText}>Rekening Bank</Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.labelSplitRow}>
            <Text style={styles.formLabel}>Pilih Bank Tujuan</Text>
            <Text style={styles.partnerBlueText}>Tersedia 6 Bank Mitra</Text>
          </View>

          <TouchableOpacity
            style={styles.dropdownBox}
            activeOpacity={0.8}
            onPress={() => setShowDropdown(prev => !prev)}>
            <Text style={styles.dropdownSelectedText} numberOfLines={1}>
              {selectedBank.fullName}
            </Text>
            <Text style={styles.dropdownArrow}>⌄</Text>
          </TouchableOpacity>

          {showDropdown && (
            <View style={styles.dropdownMenu}>
              {BANK_OPTIONS.map(bank => (
                <TouchableOpacity
                  key={bank.id}
                  style={styles.dropdownMenuItem}
                  activeOpacity={0.75}
                  onPress={() => {
                    setSelectedBankId(bank.id);
                    setIsAccountVerified(false);
                    setShowDropdown(false);
                  }}>
                  <Text
                    style={[
                      styles.dropdownMenuText,
                      bank.id === selectedBankId && {
                        fontFamily: 'Inter-Bold',
                        color: '#0A2942',
                      },
                    ]}>
                    {bank.fullName}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.quickBankChipsRow}>
            {BANK_OPTIONS.map(bank => {
              const isSelected = bank.id === selectedBankId;
              return (
                <TouchableOpacity
                  key={bank.id}
                  style={[
                    styles.quickBankChip,
                    isSelected && styles.quickBankChipActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => {
                    setSelectedBankId(bank.id);
                    setIsAccountVerified(false);
                  }}>
                  <Text
                    style={[
                      styles.quickBankChipText,
                      isSelected && styles.quickBankChipTextActive,
                    ]}>
                    {bank.shortName}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={[styles.labelSplitRow, { marginTop: 14 }]}>
            <Text style={styles.formLabel}>Nomor Rekening</Text>
            <Text style={styles.digitHintMuted}>Hanya digit angka</Text>
          </View>

          <View style={styles.accountInputRow}>
            <View style={styles.accountInputBox}>
              <TextInput
                style={styles.accountTextInput}
                value={accountNumber}
                onChangeText={val => {
                  setAccountNumber(val.replace(/\D/g, ''));
                  setIsAccountVerified(false);
                }}
                keyboardType="number-pad"
                placeholder="Masukkan nomor rekening"
                placeholderTextColor="#94A3B8"
              />
              {accountNumber.length > 0 && (
                <TouchableOpacity
                  style={styles.clearCircleBtn}
                  activeOpacity={0.75}
                  onPress={() => {
                    setAccountNumber('');
                    setIsAccountVerified(false);
                  }}>
                  <Text style={styles.clearXText}>✕</Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity
              style={styles.cekAccountBtn}
              activeOpacity={0.85}
              onPress={handleCheckAccount}>
              <Image
                source={require('../assets/Mahasiswa/refresh.png')}
                style={styles.cekRefreshAsset}
                resizeMode="contain"
              />
              <Text style={styles.cekAccountText}>Cek</Text>
            </TouchableOpacity>
          </View>

          {isAccountVerified && (
            <View style={styles.verifiedResultCard}>
              <View style={styles.verifiedResultTopRow}>
                <View style={styles.mintCheckCircle}>
                  <Image
                    source={require('../assets/Mahasiswa/checkb.png')}
                    style={styles.mintCheckSmallAsset}
                    resizeMode="contain"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.verifiedResultTitle}>
                    Rekening Valid Ditemukan
                  </Text>
                  <Text style={styles.verifiedResultBranch}>
                    {selectedBank.branchShort}
                  </Text>
                </View>

                <View style={styles.matchMintPill}>
                  <View style={styles.matchDarkDot} />
                  <Text style={styles.matchMintText}>100%{'\n'}Cocok</Text>
                </View>
              </View>

              <View style={styles.verifiedInnerWhiteBox}>
                <View style={styles.verifiedInnerLine}>
                  <Text style={styles.verifiedInnerLabel}>
                    Nama Pemilik di Bank:
                  </Text>
                  <Text style={styles.verifiedInnerOwner}>{studentName}</Text>
                </View>

                <View style={[styles.verifiedInnerLine, { marginBottom: 0 }]}>
                  <Text style={styles.verifiedInnerLabel}>
                    Pencocokan SIAKAD:
                  </Text>
                  <View style={styles.siakadOfficialRow}>
                    <Image
                      source={require('../assets/Mahasiswa/checkb.png')}
                      style={styles.siakadOfficialAsset}
                      resizeMode="contain"
                    />
                    <Text style={styles.siakadOfficialText}>
                      Terverifikasi Resmi
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          <View style={styles.primarySwitchRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.primarySwitchTitle}>
                Jadikan Rekening Utama
              </Text>
              <Text style={styles.primarySwitchSub}>
                Honor proyek teaching factory & magang disalurkan ke akun ini.
              </Text>
            </View>

            <Switch
              value={isPrimary}
              onValueChange={setIsPrimary}
              trackColor={{ false: '#CBD5E1', true: '#0A2942' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.securityNoticeCard}>
          <View style={styles.securityTitleRow}>
            <Image
              source={require('../assets/Mahasiswa/lock.png')}
              style={styles.securityLockAsset}
              resizeMode="contain"
            />
            <Text style={styles.securityTitleText}>
              Keamanan Standar Perbankan Kampus
            </Text>
          </View>

          <Text style={styles.securityDescText}>
            Data rekening disimpan terenkripsi 256-bit dan diawasi oleh Satuan
            Pengawas Internal (SPI) Politeknik Negeri Lampung serta tunduk
            pada ketentuan Bank Indonesia.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomFooter}>
        <TouchableOpacity
          style={styles.submitPrimaryBtn}
          activeOpacity={0.85}
          onPress={handleSaveAccount}>
          <Image
            source={require('../assets/Mahasiswa/phone.png')}
            style={styles.submitPhoneAsset}
            resizeMode="contain"
          />
          <Text style={styles.submitPrimaryText}>Tambah nomor rekening</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelTextBtn}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.cancelTextLabel}>Batal</Text>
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
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 12,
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
  topHeaderSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },

  irisBannerCard: {
    backgroundColor: '#E8F2FC',
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#D6E8F9',
    marginBottom: 14,
  },
  irisTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 13,
  },
  irisShieldSquare: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  irisShieldAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  irisTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 5,
  },
  irisTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  otomatisMintPill: {
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  otomatisMintText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    color: '#065F46',
  },
  irisDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#334155',
    lineHeight: 17,
  },
  irisDescBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },

  studentIdentityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  studentIdAsset: {
    width: 17,
    height: 17,
    tintColor: '#0284C7',
  },
  studentIdLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
  studentIdName: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
    marginTop: 1,
  },
  studentNpmLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
  studentNpmValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#026AA2',
    marginTop: 1,
  },

  bankTabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBF2FA',
    borderRadius: 13,
    paddingVertical: 11,
    gap: 8,
    marginBottom: 14,
  },
  bankTabAsset: {
    width: 15,
    height: 15,
    tintColor: '#0F172A',
  },
  bankTabText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    marginBottom: 14,
  },
  labelSplitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  formLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
  },
  partnerBlueText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0284C7',
  },
  dropdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 13,
    height: 46,
    gap: 8,
    marginBottom: 10,
  },
  dropdownSelectedText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12.5,
    color: '#0F172A',
    flex: 1,
  },
  dropdownArrow: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#475569',
    marginTop: -4,
  },
  dropdownMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 10,
    overflow: 'hidden',
  },
  dropdownMenuItem: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  dropdownMenuText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#334155',
  },

  quickBankChipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
  },
  quickBankChip: {
    backgroundColor: '#F1F5F9',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 11,
    paddingVertical: 6.5,
  },
  quickBankChipActive: {
    backgroundColor: '#DCEBF7',
    borderColor: '#93C5FD',
  },
  quickBankChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#334155',
  },
  quickBankChipTextActive: {
    color: '#0369A1',
  },

  digitHintMuted: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },
  accountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  accountInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    height: 46,
    gap: 6,
  },
  accountTextInput: {
    flex: 1,
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    color: '#0F172A',
    letterSpacing: 0.5,
    paddingVertical: 0,
  },
  clearCircleBtn: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearXText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9,
    color: '#64748B',
  },
  cekAccountBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#026AA2',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 46,
    gap: 6,
  },
  cekRefreshAsset: {
    width: 14,
    height: 14,
    tintColor: '#FFFFFF',
  },
  cekAccountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#FFFFFF',
  },

  verifiedResultCard: {
    backgroundColor: '#F4F9F7',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D1FAE5',
    padding: 12,
    marginBottom: 15,
  },
  verifiedResultTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginBottom: 10,
  },
  mintCheckCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#A7F3D0',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  mintCheckSmallAsset: {
    width: 13,
    height: 13,
    tintColor: '#065F46',
  },
  verifiedResultTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
    marginBottom: 1,
  },
  verifiedResultBranch: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#059669',
    lineHeight: 14.5,
  },
  matchMintPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  },
  matchDarkDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#064E3B',
  },
  matchMintText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9.5,
    color: '#064E3B',
    lineHeight: 12,
  },
  verifiedInnerWhiteBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  verifiedInnerLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 6,
  },
  verifiedInnerLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },
  verifiedInnerOwner: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
  },
  siakadOfficialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  siakadOfficialAsset: {
    width: 11,
    height: 11,
    tintColor: '#059669',
  },
  siakadOfficialText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    color: '#059669',
  },

  primarySwitchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  primarySwitchTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  primarySwitchSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    lineHeight: 15.5,
    marginTop: 2,
  },

  securityNoticeCard: {
    backgroundColor: '#F0F5FA',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2EDF7',
    padding: 15,
  },
  securityTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 6,
  },
  securityLockAsset: {
    width: 14,
    height: 14,
    tintColor: '#0A2942',
  },
  securityTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  securityDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 17.5,
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  submitPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 13,
    height: 48,
    gap: 8,
  },
  submitPhoneAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  submitPrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#FFFFFF',
  },
  cancelTextBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    paddingBottom: 2,
  },
  cancelTextLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#334155',
  },

  successContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  successTopBar: {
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
  chevronBackIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: '#0A2942',
    lineHeight: 24,
  },
  successTopTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0A2942',
  },
  successScrollContent: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 32,
    alignItems: 'center',
  },
  mintRingOuter: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  mintRingInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#6EE7B7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkGreenCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#064E3B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mintCheckAsset: {
    width: 18,
    height: 18,
    tintColor: '#6EE7B7',
  },
  successMainHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 5,
  },
  successSubHeading: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 20,
  },

  receiptCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    paddingHorizontal: 16,
    paddingBottom: 16,
    marginBottom: 14,
  },
  receiptTopAccentBar: {
    height: 5,
    backgroundColor: '#0A2942',
    marginHorizontal: -16,
    marginBottom: 15,
  },
  receiptBankHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  bankLogoBox: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankLogoMain: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#FFFFFF',
  },
  bankLogoSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 7.5,
    color: '#CBD5E1',
    marginTop: 1,
  },
  bankNameIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  receiptBankTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  bankSmallBlueAsset: {
    width: 13,
    height: 13,
    tintColor: '#0284C7',
  },
  receiptBankFull: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  verifiedMintBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  verifiedMintAsset: {
    width: 11,
    height: 11,
    tintColor: '#059669',
  },
  verifiedMintText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#059669',
  },

  defaultPrimaryPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A2942',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 5,
    marginBottom: 12,
  },
  defaultStarText: {
    fontSize: 11,
    color: '#FFFFFF',
  },
  defaultPrimaryText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#FFFFFF',
  },

  accountBoxGray: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 8,
    marginBottom: 14,
  },
  accountBoxLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#64748B',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  accountBoxDigits: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
    letterSpacing: 0.8,
  },
  copyWhiteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 7,
    gap: 5,
  },
  copyWhiteAsset: {
    width: 13,
    height: 13,
    tintColor: '#0A2942',
  },
  copyWhiteText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0A2942',
  },

  ownerDetailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  ownerLabelSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  detailLeadAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  detailMutedLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  ownerNameBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  ownerNpmMuted: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },

  branchGrayBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 9,
    gap: 8,
    marginBottom: 13,
  },
  branchBuildingAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  branchLeftLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    lineHeight: 15,
    width: 56,
  },
  branchRightValue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#0F172A',
    lineHeight: 16,
    flex: 1,
    textAlign: 'right',
  },

  metaLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  metaLineLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  metaTimeValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#0F172A',
  },
  hashSymbol: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#64748B',
    width: 14,
    textAlign: 'center',
  },
  metaRefBlue: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#026AA2',
  },

  backToBankListBtn: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  backToBankListText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    color: '#334155',
  },
  backToHomePolarBtn: {
    width: '100%',
    height: 46,
    borderRadius: 12,
    backgroundColor: '#E0EDF8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  homeBlueAsset: {
    width: 15,
    height: 15,
    tintColor: '#0A2942',
  },
  backToHomePolarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0A2942',
  },
});