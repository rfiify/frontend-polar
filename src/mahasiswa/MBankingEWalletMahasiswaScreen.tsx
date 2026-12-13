import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { profileApi } from '../services/profile.api';

type Props = {
  navigation?: any;
  route?: any;
};

export default function MBankingEWalletMahasiswaScreen({ navigation }: Props) {
  const [primaryBank, setPrimaryBank] = useState<'mandiri' | 'bca'>('mandiri');
  const [profile, setProfile] = useState<Record<string, any> | null>(null);

  useEffect(() => {
    let mounted = true;
    profileApi.getProfile()
      .then(result => mounted && setProfile((result.data as Record<string, any>) || null))
      .catch(() => mounted && setProfile(null));
    return () => { mounted = false; };
  }, []);

  const accountHolder = String(profile?.name || 'Nama belum diisi');
  const accountNumber = String(profile?.bank_account_number || profile?.account_number || 'Belum ditambahkan');
  const bankName = String(profile?.bank_name || profile?.primary_bank || 'Belum ditambahkan');
  const walletName = String(profile?.wallet_name || profile?.e_wallet || 'Belum ditambahkan');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={styles.topHeaderTitle}>M Banking & E Wallet</Text>
          <Text style={styles.topHeaderSub}>
            Rekening Pencairan & Pembayaran Mahasiswa
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.escrowHeroCard}>
          <View style={styles.escrowHeroRow}>
            <View style={styles.shieldSquareBox}>
              <Image
                source={require('../assets/Mahasiswa/tamengceklis.png')}
                style={styles.shieldSquareAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.midtransPill}>
                <Text style={styles.midtransPillText}>
                  Midtrans Iris • Bank Indonesia
                </Text>
              </View>

              <View style={styles.escrowGreenPill}>
                <View style={styles.escrowGreenDot} />
                <Text style={styles.escrowGreenText}>Escrow Terjamin</Text>
              </View>

              <Text style={styles.escrowHeroTitle}>
                Rekening Resmi Penerima{'\n'}Pencairan{'\n'}Honor
              </Text>

              <Text style={styles.escrowHeroDesc}>
                Seluruh dana pencairan proyek kemitraan industri & freelance
                Polinela otomatis ditransfer ke rekening utama yang berstatus{' '}
                <Text style={styles.escrowHeroDescBold}>
                  Aktif & Terverifikasi.
                </Text>
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeadingBlock}>
          <View style={styles.sectionLabelRow}>
            <Text style={styles.sectionUpperLabel}>
              PILIH REKENING BANK UTAMA
            </Text>
            <View style={styles.blueIndicatorDot} />
          </View>
          <Text style={styles.sectionSubDesc}>
            Pilih rekening tujuan pencairan honor freelance dan proyek kemitraan
            kampus.
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.bankCard,
            primaryBank === 'mandiri' && styles.bankCardSelected,
          ]}
          activeOpacity={0.85}
          onPress={() => setPrimaryBank('mandiri')}>
          <View style={styles.bankTopRow}>
            <View style={styles.bankIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/bank.png')}
                style={styles.bankIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.bankName}>{bankName}</Text>

              <View style={styles.verifiedDarkGreenPill}>
                <Image
                  source={require('../assets/Mahasiswa/checkg.png')}
                  style={styles.verifiedCheckAsset}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedGreenText}>
                  Verified Kampus & Dukcapil
                </Text>
              </View>

              <Text style={styles.accountNumber}>{accountNumber}</Text>
              <Text style={styles.accountHolder}>a.n. {accountHolder}</Text>
            </View>

            {primaryBank === 'mandiri' ? (
              <View style={styles.radioSelectedBlue}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.radioCheckWhiteAsset}
                  resizeMode="contain"
                />
              </View>
            ) : (
              <View style={styles.radioUnselected} />
            )}
          </View>

          <View style={styles.bankCardDivider} />

          <View style={styles.bankBottomRow}>
            {primaryBank === 'mandiri' ? (
              <>
                <View style={styles.primaryActivePill}>
                  <View style={styles.primaryBlueDot} />
                  <Text style={styles.primaryActiveText}>
                    Rekening Utama (Aktif)
                  </Text>
                </View>
                <Text style={styles.autoPayoutText}>Pencairan Otomatis</Text>
              </>
            ) : (
              <>
                <Text style={styles.secondaryAccountText}>
                  Rekening Sekunder
                </Text>
                <TouchableOpacity
                  style={styles.setPrimaryBtn}
                  activeOpacity={0.8}
                  onPress={() => setPrimaryBank('mandiri')}>
                  <View style={styles.setPrimaryRadioOuter}>
                    <View style={styles.setPrimaryRadioInner} />
                  </View>
                  <Text style={styles.setPrimaryText}>Jadikan Utama</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.bankCard,
            primaryBank === 'bca' && styles.bankCardSelected,
          ]}
          activeOpacity={0.85}
          onPress={() => setPrimaryBank('bca')}>
          <View style={styles.bankTopRow}>
            <View style={styles.bankIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/bank.png')}
                style={styles.bankIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.bankTitleInlineRow}>
                <Text style={styles.bankName}>{walletName}</Text>
                <View style={styles.verifiedEmeraldPill}>
                  <Image
                    source={require('../assets/Mahasiswa/checkg.png')}
                    style={styles.verifiedCheckAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.verifiedGreenText}>
                    Verified Dukcapil
                  </Text>
                </View>
              </View>

              <Text style={styles.accountNumber}>{String(profile?.wallet_account_number || 'Belum ditambahkan')}</Text>
              <Text style={styles.accountHolder}>a.n. {accountHolder}</Text>
            </View>

            {primaryBank === 'bca' ? (
              <View style={styles.radioSelectedBlue}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.radioCheckWhiteAsset}
                  resizeMode="contain"
                />
              </View>
            ) : (
              <View style={styles.radioUnselected} />
            )}
          </View>

          <View style={styles.bankCardDivider} />

          <View style={styles.bankBottomRow}>
            {primaryBank === 'bca' ? (
              <>
                <View style={styles.primaryActivePill}>
                  <View style={styles.primaryBlueDot} />
                  <Text style={styles.primaryActiveText}>
                    Rekening Utama (Aktif)
                  </Text>
                </View>
                <Text style={styles.autoPayoutText}>Pencairan Otomatis</Text>
              </>
            ) : (
              <>
                <Text style={styles.secondaryAccountText}>
                  Rekening Sekunder
                </Text>
                <TouchableOpacity
                  style={styles.setPrimaryBtn}
                  activeOpacity={0.8}
                  onPress={() => setPrimaryBank('bca')}>
                  <View style={styles.setPrimaryRadioOuter}>
                    <View style={styles.setPrimaryRadioInner} />
                  </View>
                  <Text style={styles.setPrimaryText}>Jadikan Utama</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </TouchableOpacity>

        <View style={styles.addMethodCard}>
          <View style={styles.addMethodTopRow}>
            <View style={styles.bankIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/bank.png')}
                style={styles.bankIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.addMethodTitle}>
                Tambah Rekening atau E-Wallet Baru
              </Text>
              <Text style={styles.addMethodDesc}>
                Mendukung Bank Mandiri, BCA, BNI, BRI,{'\n'}BSI, Bank Lampung,
                ShopeePay, & LinkAja.
              </Text>

              <View style={styles.addMethodActionRow}>
                <TouchableOpacity
                  style={styles.addMethodDarkBtn}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation?.navigate('TambahMetodePembayaranMahasiswa')
                  }>
                  <Text style={styles.addMethodPlus}>+</Text>
                  <Text style={styles.addMethodBtnText}>
                    Tambah{'\n'}Metode
                  </Text>
                </TouchableOpacity>

                <Text style={styles.fastVerifyHint}>
                  Verifikasi otomatis {'<'} 3{'\n'}menit
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.csHelpCard}>
          <View style={styles.csTopRow}>
            <View style={styles.csHeadsetCircle}>
              <Image
                source={require('../assets/Mahasiswa/support.png')}
                style={styles.csHeadsetAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.csTitle}>
                Kendala Rekening atau Salah Nomor?
              </Text>
              <Text style={styles.csSub}>
                Layanan Finansial Kemahasiswaan POLAR
              </Text>
            </View>
          </View>

          <View style={styles.csBottomRow}>
            <View style={styles.csOnlineRow}>
              <View style={styles.csOnlineDot} />
              <Text style={styles.csOnlineText}>
                Online (08.00 - 16.00 WIB)
              </Text>
            </View>

            <TouchableOpacity
              style={styles.csChatBtn}
              activeOpacity={0.85}
              onPress={() =>
                Alert.alert(
                  'Chat CS Keuangan',
                  'Menghubungkan ke Layanan Finansial Kemahasiswaan POLAR...',
                )
              }>
              <Image
                source={require('../assets/Mahasiswa/mail.png')}
                style={styles.csChatAsset}
                resizeMode="contain"
              />
              <Text style={styles.csChatText}>Chat CS Keuangan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: 32,
  },

  escrowHeroCard: {
    backgroundColor: '#F0F5FA',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2EDF7',
    marginBottom: 20,
  },
  escrowHeroRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  shieldSquareBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldSquareAsset: {
    width: 18,
    height: 18,
    tintColor: '#0A2942',
  },
  midtransPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCEBF7',
    paddingHorizontal: 10,
    paddingVertical: 3.5,
    borderRadius: 8,
    marginBottom: 7,
  },
  midtransPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0369A1',
  },
  escrowGreenPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#065F46',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
    marginBottom: 9,
  },
  escrowGreenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  escrowGreenText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#FFFFFF',
  },
  escrowHeroTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
    lineHeight: 21,
    marginBottom: 6,
  },
  escrowHeroDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
  },
  escrowHeroDescBold: {
    fontFamily: 'Inter-Bold',
    color: '#0F172A',
  },

  sectionHeadingBlock: {
    marginBottom: 14,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  sectionUpperLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#0F172A',
    letterSpacing: 0.4,
  },
  blueIndicatorDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#0284C7',
  },
  sectionSubDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 16.5,
  },

  bankCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    marginBottom: 14,
  },
  bankCardSelected: {
    borderWidth: 1.8,
    borderColor: '#0284C7',
  },
  bankTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  bankIconSquare: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#EBF4FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankIconAsset: {
    width: 19,
    height: 19,
    tintColor: '#0A2942',
  },
  bankTitleInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 4,
  },
  bankName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 4,
  },
  verifiedDarkGreenPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#065F46',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
    marginBottom: 6,
  },
  verifiedEmeraldPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#047857',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  verifiedCheckAsset: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  verifiedGreenText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#FFFFFF',
  },
  accountNumber: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#1E293B',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  accountHolder: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  radioSelectedBlue: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCheckWhiteAsset: {
    width: 12,
    height: 12,
    tintColor: '#FFFFFF',
  },
  radioUnselected: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  bankCardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  bankBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  primaryActivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 4.5,
    borderRadius: 12,
    gap: 6,
  },
  primaryBlueDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0284C7',
  },
  primaryActiveText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0369A1',
  },
  autoPayoutText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  secondaryAccountText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
  setPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderWidth: 1,
    borderColor: '#DCE9F5',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 6,
  },
  setPrimaryRadioOuter: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  setPrimaryRadioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0284C7',
  },
  setPrimaryText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0369A1',
  },

  addMethodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    marginBottom: 18,
  },
  addMethodTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  addMethodTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0F172A',
    lineHeight: 19,
    marginBottom: 4,
  },
  addMethodDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 16.5,
    marginBottom: 12,
  },
  addMethodActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  addMethodDarkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 9,
    gap: 9,
  },
  addMethodPlus: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  addMethodBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#FFFFFF',
    lineHeight: 15,
  },
  fastVerifyHint: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    lineHeight: 14.5,
    flex: 1,
  },

  csHelpCard: {
    backgroundColor: '#F0F5FA',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2EDF7',
    padding: 15,
  },
  csTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 13,
  },
  csHeadsetCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  csHeadsetAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  csTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0F172A',
  },
  csSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    marginTop: 1.5,
  },
  csBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  csOnlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  csOnlineDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#10B981',
  },
  csOnlineText: {
    fontFamily: 'Inter-Medium',
    fontSize: 10.5,
    color: '#475569',
  },
  csChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#026AA2',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8.5,
    gap: 6,
  },
  csChatAsset: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  csChatText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#FFFFFF',
  },
});