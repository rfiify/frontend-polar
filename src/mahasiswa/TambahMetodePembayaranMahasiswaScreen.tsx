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
  Switch,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { profileApi } from '../services/profile.api';

export const TAMBAH_METODE_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  tamengCeklis: require('../assets/Mahasiswa/tamengceklis.png'),
  userBadge: require('../assets/Mahasiswa/user-badge.png'),
  bank: require('../assets/Mahasiswa/bank.png'),
  refresh: require('../assets/Mahasiswa/refresh.png'),
  checkBlue: require('../assets/Mahasiswa/checkb.png'),
  lock: require('../assets/Mahasiswa/lock.png'),
  phone: require('../assets/Mahasiswa/phone.png'),
  document: require('../assets/Mahasiswa/document.png'),
  clock: require('../assets/Mahasiswa/clock.png'),
  beranda: require('../assets/Mahasiswa/ic-beranda.png'),
} satisfies Record<string, ImageSourcePropType>;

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
    branch: 'KCP Teluk Betung, Bandar\nLampung',
    refPrefix: 'BCA',
  },
  {
    id: 'mandiri',
    shortName: 'Mandiri',
    fullName: 'Bank Mandiri (PT Bank Mandiri Persero Tbk)',
    branchShort: 'Mandiri - Kantor Cabang Malahayati',
    branch: 'KC Bandar Lampung\nMalahayati',
    refPrefix: 'MDR',
  },
  {
    id: 'lampung',
    shortName: 'Bank Lampung',
    fullName: 'Bank Lampung (PT Bank Pembangunan Daerah Lampung)',
    branchShort: 'Bank Lampung - Kantor Pusat',
    branch: 'Kantor Pusat Wolter\nMonginsidi',
    refPrefix: 'LMP',
  },
  {
    id: 'bsi',
    shortName: 'BSI',
    fullName: 'Bank Syariah Indonesia (PT Bank Syariah Indonesia Tbk)',
    branchShort: 'BSI - Kantor Cabang Kedaton',
    branch: 'KC Bandar Lampung\nKedaton',
    refPrefix: 'BSI',
  },
];

export default function TambahMetodePembayaranMahasiswaScreen({
  navigation,
}: Props) {
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedBankId, setSelectedBankId] = useState('bca');
  const [showDropdown, setShowDropdown] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');
  const [isAccountVerified, setIsAccountVerified] = useState(false);
  const [isPrimary, setIsPrimary] = useState(true);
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
  const studentNpm = student?.npm || '-';

  const selectedBank =
    BANK_OPTIONS.find(b => b.id === selectedBankId) || BANK_OPTIONS[0];

  const formatAccountDisplay = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 11) {
      return `${digits.slice(0, 3)} - ${digits.slice(3, 7)} - ${digits.slice(7)}`;
    }
    return digits.replace(/(\d{4})(?=\d)/g, '$1 - ');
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

  const handleSaveAccount = async () => {
    const cleanDigits = accountNumber.replace(/\D/g, '');
    if (cleanDigits.length < 8) {
      Alert.alert(
        'Validasi Nomor Rekening',
        'Masukkan minimal 8 digit nomor rekening yang valid.',
      );
      return;
    }
    if (saving) return;
    try {
      setSaving(true);
      await profileApi.createStudentPayoutAccount({
        account_type: 'BANK',
        provider_name: selectedBank.shortName,
        account_holder: studentName,
        account_number: cleanDigits,
        is_primary: isPrimary,
      });
      setIsSaved(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Menyimpan Rekening',
        err?.message || 'Tidak dapat menyimpan metode pembayaran.',
      );
    } finally {
      setSaving(false);
    }
  };

  if (isSaved) {
    const formattedNumber = formatAccountDisplay(accountNumber);
    const refCode = `REG-${selectedBank.refPrefix}-21753024-9812`;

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
              source={TAMBAH_METODE_ASSETS.backArrow}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.successTopTitle}>Simpan Nomor Rekening</Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.successScrollContent}
          showsVerticalScrollIndicator={false}>
          {/* Success Check Badge */}
          <View style={styles.mintRingOuter}>
            <View style={styles.mintRingInner}>
              <View style={styles.darkGreenCircle}>
                <Image
                  source={TAMBAH_METODE_ASSETS.checkBlue}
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

          {/* Receipt Detail Card */}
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
                    source={TAMBAH_METODE_ASSETS.bank}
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
                  source={TAMBAH_METODE_ASSETS.tamengCeklis}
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
                onPress={() => {
                  Clipboard.setString(accountNumber);
                  Alert.alert(
                    'Nomor Disalin',
                    `${accountNumber} berhasil disalin ke clipboard.`,
                  );
                }}>
                <Image
                  source={TAMBAH_METODE_ASSETS.document}
                  style={styles.copyWhiteAsset}
                  resizeMode="contain"
                />
                <Text style={styles.copyWhiteText}>Salin</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.ownerDetailRow}>
              <View style={styles.ownerLabelSide}>
                <Image
                  source={TAMBAH_METODE_ASSETS.userBadge}
                  style={styles.detailLeadAsset}
                  resizeMode="contain"
                />
                <Text style={styles.detailMutedLabel}>Pemilik Rekening</Text>
              </View>

              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.ownerNameBold}>{studentName.toUpperCase()}</Text>
                <Text style={styles.ownerNpmMuted}>NPM {studentNpm}</Text>
              </View>
            </View>

            <View style={styles.branchGrayBox}>
              <Image
                source={TAMBAH_METODE_ASSETS.bank}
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
                  source={TAMBAH_METODE_ASSETS.clock}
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

          {/* Secondary Pill */}
          <TouchableOpacity
            style={styles.secondaryPlaceholderPill}
            activeOpacity={0.8}
            onPress={() => navigation?.navigate('MBankingEWalletMahasiswa')}>
            <Text style={styles.secondaryPlaceholderText}>
              Lihat Daftar Rekening
            </Text>
          </TouchableOpacity>

          {/* Primary Home Button */}
          <TouchableOpacity
            style={styles.backToHomePolarBtn}
            activeOpacity={0.85}
            onPress={() => navigation?.navigate('BerandaMahasiswa')}>
            <Image
              source={TAMBAH_METODE_ASSETS.beranda}
              style={styles.homeDarkAsset}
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
      <StatusBar barStyle="dark-content" backgroundColor="#F6F9FC" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={TAMBAH_METODE_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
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
        {/* Integrasi Banner Card */}
        <View style={styles.irisBannerCard}>
          <View style={styles.irisTopRow}>
            <View style={styles.irisShieldSquare}>
              <Image
                source={TAMBAH_METODE_ASSETS.tamengCeklis}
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
              source={TAMBAH_METODE_ASSETS.userBadge}
              style={styles.studentIdAsset}
              resizeMode="contain"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.studentIdLabel}>
                Data Mahasiswa Terdaftar
              </Text>
              <Text style={styles.studentIdName}>RAYHAN PRATAMA</Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.studentNpmLabel}>NPM</Text>
              <Text style={styles.studentNpmValue}>21753024</Text>
            </View>
          </View>
        </View>

        {/* Rekening Bank Pill */}
        <View style={styles.bankTabPill}>
          <Image
            source={TAMBAH_METODE_ASSETS.bank}
            style={styles.bankTabAsset}
            resizeMode="contain"
          />
          <Text style={styles.bankTabText}>Rekening Bank</Text>
        </View>

        {/* Form Card */}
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
                        color: '#06263D',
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

          <View style={[styles.labelSplitRow, { marginTop: 16 }]}>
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
                source={TAMBAH_METODE_ASSETS.refresh}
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
                    source={TAMBAH_METODE_ASSETS.checkBlue}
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
                  <Text style={styles.verifiedInnerOwner}>RAYHAN PRATAMA</Text>
                </View>

                <View style={[styles.verifiedInnerLine, { marginBottom: 0 }]}>
                  <Text style={styles.verifiedInnerLabel}>
                    Pencocokan SIAKAD:
                  </Text>
                  <View style={styles.siakadOfficialRow}>
                    <Image
                      source={TAMBAH_METODE_ASSETS.checkBlue}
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
              trackColor={{ false: '#CBD5E1', true: '#06263D' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Security Notice Card */}
        <View style={styles.securityNoticeCard}>
          <View style={styles.securityTitleRow}>
            <Image
              source={TAMBAH_METODE_ASSETS.lock}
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

      {/* Bottom Footer */}
      <View style={styles.bottomFooter}>
        <TouchableOpacity
          style={styles.submitPrimaryBtn}
          activeOpacity={0.85}
          onPress={handleSaveAccount}>
          <Image
            source={TAMBAH_METODE_ASSETS.phone}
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
  topHeaderSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },

  irisBannerCard: {
    backgroundColor: '#EAF3FC',
    borderRadius: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#D6E8F9',
    marginBottom: 14,
  },
  irisTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 13,
  },
  irisShieldSquare: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  irisShieldAsset: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  irisTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 5,
  },
  irisTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  otomatisMintPill: {
    backgroundColor: '#6EE7B7',
    paddingHorizontal: 9,
    paddingVertical: 2.5,
    borderRadius: 10,
  },
  otomatisMintText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#065F46',
  },
  irisDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#334155',
    lineHeight: 18.5,
  },
  irisDescBold: {
    fontFamily: 'Inter-Bold',
    fontWeight: '700',
    color: '#0F172A',
  },

  studentIdentityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 11,
  },
  studentIdAsset: {
    width: 19,
    height: 19,
    tintColor: '#0284C7',
  },
  studentIdLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  studentIdName: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 1,
  },
  studentNpmLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  studentNpmValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#026AA2',
    marginTop: 1,
  },

  bankTabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBF2FA',
    borderRadius: 14,
    paddingVertical: 12,
    gap: 8,
    marginBottom: 14,
  },
  bankTabAsset: {
    width: 16,
    height: 16,
    tintColor: '#0F172A',
  },
  bankTabText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F172A',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 16,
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
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  partnerBlueText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0284C7',
  },
  dropdownBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    paddingHorizontal: 14,
    height: 48,
    gap: 8,
    marginBottom: 11,
  },
  dropdownSelectedText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    color: '#0F172A',
    flex: 1,
  },
  dropdownArrow: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#475569',
    marginTop: -4,
  },
  dropdownMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 11,
    overflow: 'hidden',
  },
  dropdownMenuItem: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  dropdownMenuText: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#334155',
  },

  quickBankChipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickBankChip: {
    backgroundColor: '#F3F7FB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  quickBankChipActive: {
    backgroundColor: '#DCEBF8',
    borderColor: '#93C5FD',
  },
  quickBankChipText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  quickBankChipTextActive: {
    color: '#0369A1',
    fontFamily: 'Inter-Bold',
  },

  digitHintMuted: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  accountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 16,
  },
  accountInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    paddingHorizontal: 13,
    height: 48,
    gap: 8,
  },
  accountTextInput: {
    flex: 1,
    fontFamily: 'Inter-SemiBold',
    fontSize: 14.5,
    color: '#0F172A',
    letterSpacing: 0.4,
    paddingVertical: 0,
  },
  clearCircleBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearXText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#FFFFFF',
  },
  cekAccountBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#026AA2',
    borderRadius: 13,
    paddingHorizontal: 16,
    height: 48,
    gap: 7,
  },
  cekRefreshAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  cekAccountText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  verifiedResultCard: {
    backgroundColor: '#EAF1FB',
    borderRadius: 16,
    padding: 13,
    marginBottom: 16,
  },
  verifiedResultTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  mintCheckCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#A7F3D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mintCheckSmallAsset: {
    width: 16,
    height: 16,
    tintColor: '#065F46',
  },
  verifiedResultTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 2,
  },
  verifiedResultBranch: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '600',
    color: '#1D70B8',
    lineHeight: 16,
  },
  matchMintPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#86F3C4',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 6,
  },
  matchDarkDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#064E3B',
  },
  matchMintText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: '#064E3B',
    lineHeight: 13.5,
  },
  verifiedInnerWhiteBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  verifiedInnerLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  verifiedInnerLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
  },
  verifiedInnerOwner: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#06263D',
  },
  siakadOfficialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  siakadOfficialAsset: {
    width: 13,
    height: 13,
    tintColor: '#059669',
  },
  siakadOfficialText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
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
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  primarySwitchSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    lineHeight: 17.5,
    marginTop: 2,
  },

  securityNoticeCard: {
    backgroundColor: '#EFF5FB',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E1ECF7',
    padding: 15,
  },
  securityTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  securityLockAsset: {
    width: 15,
    height: 15,
    tintColor: '#0F172A',
  },
  securityTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  securityDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18.5,
  },

  bottomFooter: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#EEF2F6',
  },
  submitPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 14,
    height: 50,
    gap: 9,
  },
  submitPhoneAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  submitPrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cancelTextBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 13,
    paddingBottom: 2,
  },
  cancelTextLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13.5,
    color: '#334155',
  },

  successContainer: {
    flex: 1,
    backgroundColor: '#F7FAFD',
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
  successTopTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18.5,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  successScrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 34,
    alignItems: 'center',
  },
  mintRingOuter: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#E5F8EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  mintRingInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#86F3C4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkGreenCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mintCheckAsset: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  successMainHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  successSubHeading: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 18,
  },
  receiptCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8EEF5',
    overflow: 'hidden',
    padding: 16,
    marginBottom: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  receiptTopAccentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 5,
    backgroundColor: '#06263D',
  },
  receiptBankHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  bankLogoBox: {
    backgroundColor: '#EAF2FC',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankLogoMain: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    fontWeight: '800',
    color: '#06263D',
  },
  bankLogoSub: {
    fontFamily: 'Inter-Bold',
    fontSize: 8.5,
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 0.5,
  },
  bankNameIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  receiptBankTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  bankSmallBlueAsset: {
    width: 14,
    height: 14,
    tintColor: '#0284C7',
  },
  receiptBankFull: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 1,
  },
  verifiedMintBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F8EE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 4,
  },
  verifiedMintAsset: {
    width: 12,
    height: 12,
    tintColor: '#059669',
  },
  verifiedMintText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    fontWeight: '700',
    color: '#059669',
  },
  defaultPrimaryPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E3A52',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 6,
    marginBottom: 13,
  },
  defaultStarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#FFFFFF',
  },
  defaultPrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  accountBoxGray: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    padding: 13,
    gap: 10,
    marginBottom: 14,
  },
  accountBoxLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  accountBoxDigits: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  copyWhiteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 6,
  },
  copyWhiteAsset: {
    width: 14,
    height: 14,
    tintColor: '#0F172A',
  },
  copyWhiteText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0F172A',
  },
  ownerDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  ownerLabelSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailLeadAsset: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
  },
  detailMutedLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
  },
  ownerNameBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  ownerNpmMuted: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    marginTop: 1,
  },
  branchGrayBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F7FB',
    borderRadius: 13,
    padding: 12,
    gap: 9,
    marginBottom: 13,
  },
  branchBuildingAsset: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
  },
  branchLeftLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16,
  },
  branchRightValue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    flex: 1,
    textAlign: 'right',
    lineHeight: 18,
  },
  metaLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
    gap: 8,
  },
  metaLineLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  hashSymbol: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#64748B',
  },
  metaTimeValue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0F172A',
  },
  metaRefBlue: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D70B8',
  },
  secondaryPlaceholderPill: {
    width: '100%',
    height: 50,
    backgroundColor: '#EAF0F6',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  secondaryPlaceholderText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  backToHomePolarBtn: {
    width: '100%',
    height: 52,
    flexDirection: 'row',
    backgroundColor: '#DCEBFA',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  homeDarkAsset: {
    width: 17,
    height: 17,
    tintColor: '#0F172A',
  },
  backToHomePolarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0F172A',
  },
});