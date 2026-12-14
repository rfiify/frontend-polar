import { pick, types } from '@react-native-documents/picker';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import KlienHeader from './components/KlienHeader';
import KlienBottomNav from './components/KlienBottomNav';
import { useAuth } from '../auth/AuthContext';
import { profileApi } from '../services/profile.api';
import { ordersApi } from '../services/orders.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  avatarClient: require('../assets/klien/akun/avatarHendrawan.png'),
  verifiedBadge: require('../assets/klien/akun/iconVerifiedBadge.png'),
  cameraIcon: require('../assets/klien/akun/iconCamera.png'),
  idCardIcon: require('../assets/klien/akun/iconIdCard.png'),
  calendarIcon: require('../assets/klien/akun/iconCalendar.png'),
  walletIcon: require('../assets/klien/akun/iconWallet.png'),
  logoBca: require('../assets/klien/akun/logoBca.png'),
  logoGopay: require('../assets/klien/akun/logoGopay.png'),
  checkCircleOutline: require('../assets/klien/akun/iconCheckCircleOutline.png'),
  moreDotsVertical: require('../assets/klien/akun/iconMoreDots.png'),
  profileCardIcon: require('../assets/klien/akun/iconProfileCard.png'),
  storefrontIcon: require('../assets/klien/akun/iconStorefront.png'),
  mailIcon: require('../assets/klien/akun/iconMail.png'),
  phoneIcon: require('../assets/klien/akun/iconPhone.png'),
  locationPinIcon: require('../assets/klien/akun/iconLocationPin.png'),
  cashBillsIcon: require('../assets/klien/akun/iconCashBills.png'),
  qrBadgeIcon: require('../assets/klien/akun/iconQrBadge.png'),
  bankMiniLogo: require('../assets/klien/akun/iconBankMini.png'),
  creditCardIcon: require('../assets/klien/akun/iconCreditCard.png'),
  checkSmall: require('../assets/klien/akun/iconCheckSmall.png'),
  privacyUserIcon: require('../assets/klien/akun/iconPrivacyUser.png'),
  shieldLockIcon: require('../assets/klien/akun/iconShieldLock.png'),
  headsetSupportIcon: require('../assets/klien/akun/iconHeadsetSupport.png'),
  graduationCapIcon: require('../assets/klien/akun/iconGraduationCap.png'),
  arrowRightIcon: require('../assets/klien/akun/iconArrowRight.png'),
  logoutDoorIcon: require('../assets/klien/akun/iconLogoutDoor.png'),
};

type WithdrawalAccount = {
  id: string;
  providerId?: string;
  providerName: string;
  providerType?: string;
  accountNumber: string;
  holderName: string;
  isPrimary: boolean;
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#092A40',
  blueAccent: '#1B689B',
  blueStar: '#2B5B78',
  softBlueBg: '#EEF5FB',
  softBluePill: '#DDF0FC',
  softBlueText: '#17527A',
  amberStar: '#F5B800',
  redLogoutBg: '#FCE2E1',
  redLogoutText: '#C92A2A',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  border: '#E5ECF1',
};

type Props = {
  navigation: any;
  route?: any;
};

export default function KlienProfilScreen({ navigation, route }: Props) {
  const { logout } = useAuth();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(true);
  const [accounts, setAccounts] = useState<WithdrawalAccount[]>([]);
  const [accountData, setAccountData] = useState<any>(null);
  const [profileData, setProfileData] = useState<any>(null);
  const [completedCount, setCompletedCount] = useState<number>(0);
  const [activeCount, setActiveCount] = useState<number>(0);

  useEffect(() => {
    let mounted = true;
    const load = () => {
      Promise.all([
        profileApi.getAccount().catch(() => null),
        ordersApi.list().catch(() => null),
      ]).then(([accRes, ordRes]: any) => {
        if (!mounted) return;
        const acc = accRes?.data || null;
        if (acc) setAccountData(acc);
        const prof = acc?.profile || null;
        if (prof) {
          setProfileData(prof);
          if (prof.bank_account_number) {
            setAccounts([
              {
                id: 'primary-bank',
                providerId: String(prof.bank_name || 'bank').toLowerCase(),
                providerName: String(prof.bank_name || 'Bank'),
                providerType: 'Bank',
                accountNumber: String(prof.bank_account_number),
                holderName: String(prof.bank_account_holder || prof.client_name || prof.name || acc?.full_name || 'Pemilik Rekening'),
                isPrimary: true,
              },
            ]);
          }
        }
        const orders = Array.isArray(ordRes?.data) ? ordRes.data : [];
        setCompletedCount(orders.filter((o: any) => String(o.status).toUpperCase() === 'COMPLETED').length);
        setActiveCount(
          orders.filter((o: any) => !['COMPLETED', 'CANCELLED', 'DECLINED'].includes(String(o.status).toUpperCase())).length,
        );
      });
    };
    load();
    const unsub = navigation?.addListener?.('focus', load);
    return () => {
      mounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [navigation]);

  const clientName = profileData?.client_name || profileData?.name || accountData?.full_name || accountData?.name || 'Klien POLAR';
  const businessName = profileData?.business_name || profileData?.company_name || 'Mitra Klien POLAR';
  const clientEmail = accountData?.email || '-';
  const clientPhone = profileData?.phone || accountData?.phone || '-';
  const clientAddress = profileData?.address || 'Belum diisi';
  const rawUserId = accountData?.id_user ?? accountData?.id;
  const clientIdText = rawUserId ? `#KLN-${rawUserId}` : '#KLN';

  const upsertAccount = (incoming: WithdrawalAccount) => {
    if (!incoming?.accountNumber) return;

    setAccounts(prev => {
      const exists = prev.some(item => item.id === incoming.id);
      if (exists) return prev;

      const updatedBase = incoming.isPrimary
        ? prev.map(item => ({ ...item, isPrimary: false }))
        : prev;

      return incoming.isPrimary
        ? [incoming, ...updatedBase]
        : [...updatedBase, incoming];
    });
  };

  useEffect(() => {
    const addedAccount = route?.params?.addedAccount as
      | WithdrawalAccount
      | undefined;
    if (addedAccount) {
      upsertAccount(addedAccount);
      navigation?.setParams?.({ addedAccount: undefined });
    }
  }, [route?.params?.addedAccount, navigation]);

  const getAccountLogo = (account: WithdrawalAccount): ImageSourcePropType => {
    const key = (account.providerId || account.providerName).toLowerCase();
    if (key.includes('gopay')) return ASSETS.logoGopay;
    if (key.includes('bca')) return ASSETS.logoBca;
    return ASSETS.walletIcon;
  };

  const handleChangePhoto = async () => {
    try {
      const results = await pick({
        type: [types.images],
        allowMultiSelection: false,
        mode: 'import',
      });
      const file = Array.isArray(results) ? results[0] : results;
      if (!file?.uri) return;
      const form = new FormData();
      form.append('avatar', {
        uri: file.uri,
        type: file.type || 'image/jpeg',
        name: file.name || 'avatar.jpg',
      } as any);
      await profileApi.uploadAvatar(form);
      Alert.alert('Berhasil', 'Foto profil berhasil diperbarui.');
    } catch (err: any) {
      if (!String(err?.message || '').toLowerCase().includes('cancel')) {
        Alert.alert('Gagal', err?.message || 'Tidak dapat mengunggah foto profil.');
      }
    }
  };

  const handleAddWithdrawalAccount = () => {
    navigation?.navigate?.('KlienTambahRekening', {
      defaultHolderName: clientName,
      onSaved: (newAccount: WithdrawalAccount) => {
        upsertAccount(newAccount);
      },
    });
  };

  const handleMoreAccount = (account: WithdrawalAccount) => {
    Alert.alert(
      `Opsi ${account.providerName}`,
      `${account.accountNumber} • Jadikan metode utama atau hapus.`,
    );
  };

  const handleEditProfileInfo = () => {
    navigation?.navigate?.('KlienEditInformasi', {
      initialData: {
        fullName: clientName,
        businessName,
        email: clientEmail === '-' ? '' : clientEmail,
        whatsapp: clientPhone === '-' ? '' : clientPhone,
        address: clientAddress === 'Belum diisi' ? '' : clientAddress,
      },
    });
  };

  const handleOpenHelpdesk = () => {
    if (navigation?.navigate) {
      navigation.navigate('KlienChat', {
        contactName: 'Helpdesk Supervisi Polinela',
        roleTitle: 'Tim Fasilitator & Mediasi Kampus',
        initialDraft:
          'Halo Tim Supervisi Polinela, saya ingin berdiskusi terkait kontrak / milestone proyek.',
      });
    } else {
      Alert.alert(
        'Helpdesk Polinela',
        'Menghubungi layanan mediasi & bantuan Polinela.',
      );
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Keluar dari Akun Klien',
      'Apakah Anda yakin ingin keluar dari sesi akun Klien?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch {
              // ignore logout network errors
            }
            if (navigation?.reset) {
              navigation.reset({
                index: 0,
                routes: [{ name: 'RoleSelection' }],
              });
            } else if (navigation?.navigate) {
              navigation.navigate('LoginKlien');
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={s.headerWrapper}>
        <KlienHeader navigation={navigation} title="Akun" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}>
        {/* Profile & Stats Card */}
        <View style={s.card}>
          <View style={s.profileTopRow}>
            <View style={s.avatarWrapper}>
              <Image
                source={ASSETS.avatarClient}
                style={s.avatarImg}
                resizeMode="cover"
              />
              <View style={s.avatarVerifiedDot}>
                <Image
                  source={ASSETS.verifiedBadge}
                  style={s.avatarVerifiedIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={s.profileIdentityCol}>
              <Text style={s.clientName}>{clientName}</Text>
              <Text style={s.clientRole}>{businessName}</Text>
              <View style={s.mitraBadge}>
                <Image
                  source={ASSETS.verifiedBadge}
                  style={s.mitraBadgeIcon}
                  resizeMode="contain"
                />
                <Text style={s.mitraBadgeText}>
                  Mitra Industri Terverifikasi
                </Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.78}
              onPress={handleChangePhoto}
              style={s.cameraBtn}>
              <Image
                source={ASSETS.cameraIcon}
                style={s.cameraIconImg}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* ID & Member Since Pill */}
          <View style={s.memberMetaPill}>
            <View style={s.memberMetaItem}>
              <Image
                source={ASSETS.idCardIcon}
                style={s.metaSmallIcon}
                resizeMode="contain"
              />
              <Text style={s.memberMetaText}>
                ID: <Text style={s.memberMetaBold}>{clientIdText}</Text>
              </Text>
            </View>

            <Text style={s.metaBullet}>•</Text>

            <View style={s.memberMetaItem}>
              <Image
                source={ASSETS.calendarIcon}
                style={s.metaSmallIcon}
                resizeMode="contain"
              />
              <Text style={s.memberMetaText}>Anggota sejak Jan 2024</Text>
            </View>
          </View>

          {/* Stats Grid */}
          <View style={s.statsRow}>
            <View style={s.statBox}>
              <Text style={s.statNum}>{completedCount}</Text>
              <Text style={s.statLabel}>Selesai</Text>
            </View>

            <View style={s.statBox}>
              <Text style={s.statNum}>{activeCount}</Text>
              <Text style={s.statLabel}>Berjalan</Text>
            </View>

            <View style={s.statBox}>
              <View style={s.ratingRow}>
                <Text style={s.statNum}>5.0</Text>
                <Text style={s.goldStar}>★</Text>
              </View>
              <Text style={s.statLabel}>Reputasi</Text>
            </View>
          </View>
        </View>

        {/* Rekening & E-Wallet Penarikan */}
        <View style={s.card}>
          <View style={s.sectionHeaderBetween}>
            <View style={s.sectionTitleLeft}>
              <Image
                source={ASSETS.walletIcon}
                style={s.sectionHeaderIcon}
                resizeMode="contain"
              />
              <Text style={s.sectionTitle}>Rekening & E-Wallet Penarikan</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleAddWithdrawalAccount}>
              <Text style={s.addActionText}>+ Tambah</Text>
            </TouchableOpacity>
          </View>

          {accounts.map(account => {
            const isBcaMain = account.id === 'bca-main';
            const subtitle = isBcaMain
              ? `${account.accountNumber} • a.n ${account.holderName}`
              : account.accountNumber;

            return (
              <View key={account.id} style={s.accountTile}>
                <View style={s.bankLogoBox}>
                  <Image
                    source={getAccountLogo(account)}
                    style={s.bankLogoImg}
                    resizeMode="contain"
                  />
                </View>

                <View style={s.accountInfoCol}>
                  <View style={s.bankTitleRow}>
                    <Text style={s.accountName}>{account.providerName}</Text>
                    {account.isPrimary && (
                      <View style={s.utamaPill}>
                        <Text style={s.utamaPillText}>Utama</Text>
                      </View>
                    )}
                  </View>
                  <Text style={s.accountSub}>{subtitle}</Text>
                </View>

                {account.isPrimary ? (
                  <Image
                    source={ASSETS.checkCircleOutline}
                    style={s.checkOutlineIcon}
                    resizeMode="contain"
                  />
                ) : (
                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => handleMoreAccount(account)}
                    style={s.moreDotsBtn}>
                    <Image
                      source={ASSETS.moreDotsVertical}
                      style={s.moreDotsIcon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>

        {/* Informasi Pribadi & Kontak UMKM */}
        <View style={s.card}>
          <View style={s.sectionHeaderBetween}>
            <View style={s.sectionTitleLeft}>
              <Image
                source={ASSETS.profileCardIcon}
                style={s.sectionHeaderIcon}
                resizeMode="contain"
              />
              <Text style={s.sectionTitle}>
                Informasi Pribadi & Kontak UMKM
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleEditProfileInfo}>
              <Text style={s.addActionText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={s.infoRowStrip}>
            <View style={s.infoLeftInline}>
              <Image
                source={ASSETS.idCardIcon}
                style={s.infoStripIcon}
                resizeMode="contain"
              />
              <Text style={s.infoLabel}>Nama Lengkap</Text>
            </View>
            <Text style={s.infoValueRight}>{clientName}</Text>
          </View>

          <View style={s.infoRowStrip}>
            <View style={s.infoLeftInline}>
              <Image
                source={ASSETS.storefrontIcon}
                style={s.infoStripIcon}
                resizeMode="contain"
              />
              <Text style={s.infoLabel}>Nama Usaha</Text>
            </View>
            <Text style={s.infoValueRight}>{businessName}</Text>
          </View>

          <View style={s.infoRowStrip}>
            <View style={s.infoLeftInline}>
              <Image
                source={ASSETS.mailIcon}
                style={s.infoStripIcon}
                resizeMode="contain"
              />
              <Text style={s.infoLabel}>Email Bisnis</Text>
            </View>
            <Text style={s.infoValueRight}>{clientEmail}</Text>
          </View>

          <View style={s.infoRowStrip}>
            <View style={s.infoLeftInline}>
              <Image
                source={ASSETS.phoneIcon}
                style={s.infoStripIcon}
                resizeMode="contain"
              />
              <Text style={s.infoLabel}>WhatsApp Aktif</Text>
            </View>
            <Text style={s.infoValueRight}>{clientPhone}</Text>
          </View>

          <View style={s.addressStrip}>
            <View style={s.infoLeftInline}>
              <Image
                source={ASSETS.locationPinIcon}
                style={s.infoStripIcon}
                resizeMode="contain"
              />
              <Text style={s.infoLabel}>
                Alamat Operasional & Pengiriman Dokumen
              </Text>
            </View>
            <Text style={s.addressValue}>
              {clientAddress}
            </Text>
          </View>
        </View>

        {/* Metode Pembayaran Proyek */}
        <View style={s.card}>
          <View style={s.sectionTitleLeft}>
            <Image
              source={ASSETS.cashBillsIcon}
              style={s.sectionHeaderIcon}
              resizeMode="contain"
            />
            <Text style={s.sectionTitle}>Metode Pembayaran Proyek</Text>
          </View>

          <View style={s.paymentGrid}>
            {/* QRIS Instan */}
            <View style={s.paymentTile}>
              <View style={s.paymentTileTop}>
                <View style={s.paymentMiniBadge}>
                  <Image
                    source={ASSETS.qrBadgeIcon}
                    style={s.paymentMiniIcon}
                    resizeMode="contain"
                  />
                </View>
                <Image
                  source={ASSETS.checkSmall}
                  style={s.paymentCheckIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={s.paymentTitle}>QRIS Instan</Text>
              <Text style={s.paymentSub}>Auto-konfirmasi 24/7</Text>
            </View>

            {/* Virtual Account */}
            <View style={s.paymentTile}>
              <View style={s.paymentTileTop}>
                <View style={s.paymentMiniBadge}>
                  <Image
                    source={ASSETS.bankMiniLogo}
                    style={s.paymentMiniIcon}
                    resizeMode="contain"
                  />
                </View>
                <Image
                  source={ASSETS.checkSmall}
                  style={s.paymentCheckIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={s.paymentTitle}>Virtual Account</Text>
              <Text style={s.paymentSub}>BCA, Mandiri, BRI, BNI</Text>
            </View>

            {/* Kartu Kredit/Debit */}
            <View style={s.paymentTile}>
              <View style={s.paymentTileTop}>
                <View style={s.paymentMiniBadge}>
                  <Image
                    source={ASSETS.creditCardIcon}
                    style={s.paymentMiniIcon}
                    resizeMode="contain"
                  />
                </View>
                <Image
                  source={ASSETS.checkSmall}
                  style={s.paymentCheckIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={s.paymentTitle}>Kartu Kredit/Debit</Text>
              <Text style={s.paymentSub}>Visa, Mastercard, JCB</Text>
            </View>
          </View>
        </View>

        {/* Pengaturan Akun & Privasi */}
        <View style={s.card}>
          <View style={s.sectionTitleLeft}>
            <Image
              source={ASSETS.privacyUserIcon}
              style={s.sectionHeaderIcon}
              resizeMode="contain"
            />
            <Text style={s.sectionTitle}>Pengaturan Akun & Privasi</Text>
          </View>

          <View style={s.twoFactorRow}>
            <View style={s.shieldIconBox}>
              <Image
                source={ASSETS.shieldLockIcon}
                style={s.shieldIconImg}
                resizeMode="contain"
              />
            </View>

            <View style={s.twoFactorTextCol}>
              <Text style={s.twoFactorTitle}>Verifikasi 2-Langkah (2FA)</Text>
              <Text style={s.twoFactorSub}>Kirim OTP ke WhatsApp aktif</Text>
            </View>

            <Switch
              value={twoFactorEnabled}
              onValueChange={setTwoFactorEnabled}
              trackColor={{ false: '#CBD5E1', true: COLORS.navyDeep }}
              thumbColor={COLORS.white}
            />
          </View>
        </View>

        {/* Pusat Mediasi & Bantuan */}
        <View style={s.card}>
          <View style={s.sectionTitleLeft}>
            <Image
              source={ASSETS.headsetSupportIcon}
              style={s.sectionHeaderIcon}
              resizeMode="contain"
            />
            <Text style={s.sectionTitle}>Pusat Mediasi & Bantuan</Text>
          </View>

          <View style={s.supervisionBox}>
            <View style={s.supervisionTopRow}>
              <Image
                source={ASSETS.graduationCapIcon}
                style={s.supervisionCapIcon}
                resizeMode="contain"
              />
              <Text style={s.supervisionTitle}>Layanan Supervisi Polinela</Text>
            </View>

            <Text style={s.supervisionDesc}>
              Perlu diskusi kontrak kerja sama mahasiswa atau penyesuaian
              milestone? Tim fasilitator kampus siap memediasi.
            </Text>

            <TouchableOpacity
              activeOpacity={0.78}
              onPress={handleOpenHelpdesk}
              style={s.helpdeskLinkRow}>
              <Text style={s.helpdeskLinkText}>Hubungi Helpdesk Polinela</Text>
              <Image
                source={ASSETS.arrowRightIcon}
                style={s.helpdeskArrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button & Version Footer */}
        <View style={s.logoutSection}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleLogout}
            style={s.logoutBtn}>
            <Image
              source={ASSETS.logoutDoorIcon}
              style={s.logoutIconImg}
              resizeMode="contain"
            />
            <Text style={s.logoutBtnText}>Keluar dari Akun Klien</Text>
          </TouchableOpacity>

          <Text style={s.versionFooterText}>
            POLAR Client v2.4.0 • Politeknik Negeri Lampung
          </Text>
        </View>
      </ScrollView>

      <KlienBottomNav active="KlienProfil" navigation={navigation} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },

  headerWrapper: {
    paddingTop: Platform.OS === 'android' ? 0 : 16,
    paddingBottom: 4,
    backgroundColor: '#F7F9FC',
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 14,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 12,
  },

  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  avatarWrapper: {
    width: 64,
    height: 64,
    position: 'relative',
  },
  avatarImg: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarVerifiedDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.blueStar,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarVerifiedIcon: {
    width: 11,
    height: 11,
    tintColor: COLORS.white,
  },
  profileIdentityCol: {
    flex: 1,
  },
  clientName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
  },
  clientRole: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  mitraBadge: {
    marginTop: 7,
    alignSelf: 'flex-start',
    backgroundColor: '#C9E6FC',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  mitraBadgeIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.softBlueText,
  },
  mitraBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.softBlueText,
  },
  cameraBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIconImg: {
    width: 18,
    height: 18,
    tintColor: COLORS.navy,
  },

  memberMetaPill: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 7,
  },
  memberMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaSmallIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  memberMetaText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  memberMetaBold: {
    fontWeight: '800',
    color: COLORS.navy,
  },
  metaBullet: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNum: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.navy,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  goldStar: {
    fontSize: 17,
    color: COLORS.amberStar,
  },

  sectionHeaderBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  sectionHeaderIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navyDeep,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    flex: 1,
  },
  addActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },

  accountTile: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bankLogoBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bankLogoImg: {
    width: 38,
    height: 24,
  },
  accountInfoCol: {
    flex: 1,
  },
  bankTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  accountName: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },
  utamaPill: {
    backgroundColor: '#C9E6FC',
    borderRadius: 9,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  utamaPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.softBlueText,
  },
  accountSub: {
    marginTop: 3,
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  checkOutlineIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.blueAccent,
  },
  moreDotsBtn: {
    padding: 4,
  },
  moreDotsIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navy,
  },

  infoRowStrip: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  infoLeftInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoStripIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.textSecondary,
  },
  infoLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  infoValueRight: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'right',
    flexShrink: 1,
  },
  addressStrip: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 12,
    padding: 13,
    gap: 6,
  },
  addressValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 20,
  },

  paymentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  paymentTile: {
    width: '48.3%',
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 14,
    padding: 13,
    gap: 6,
  },
  paymentTileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paymentMiniBadge: {
    width: 34,
    height: 24,
    borderRadius: 6,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  paymentMiniIcon: {
    width: 28,
    height: 18,
  },
  paymentCheckIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.blueAccent,
  },
  paymentTitle: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },
  paymentSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  twoFactorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  shieldIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.softBlueBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldIconImg: {
    width: 19,
    height: 19,
    tintColor: COLORS.navy,
  },
  twoFactorTextCol: {
    flex: 1,
  },
  twoFactorTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  twoFactorSub: {
    marginTop: 2,
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },

  supervisionBox: {
    backgroundColor: COLORS.softBlueBg,
    borderRadius: 14,
    padding: 14,
    gap: 8,
  },
  supervisionTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  supervisionCapIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.navy,
  },
  supervisionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  supervisionDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  helpdeskLinkRow: {
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  helpdeskLinkText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  helpdeskArrowIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.navy,
  },

  logoutSection: {
    marginTop: 2,
    gap: 12,
    alignItems: 'center',
  },
  logoutBtn: {
    width: '100%',
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.redLogoutBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  logoutIconImg: {
    width: 18,
    height: 18,
    tintColor: COLORS.redLogoutText,
  },
  logoutBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.redLogoutText,
  },
  versionFooterText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
});