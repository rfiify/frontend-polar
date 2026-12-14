import React, { useState } from 'react';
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

export const MBANKING_EWALLET_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  tamengCeklis: require('../assets/Mahasiswa/tamengceklis.png'),
  bank: require('../assets/Mahasiswa/bank.png'),
  checkGreen: require('../assets/Mahasiswa/checkg.png'),
  checkBlue: require('../assets/Mahasiswa/checkb.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

export default function MBankingEWalletMahasiswaScreen({ navigation }: Props) {
  const [primaryBank, setPrimaryBank] = useState<'mandiri' | 'bca'>('mandiri');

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
            source={MBANKING_EWALLET_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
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
        {/* Hero Escrow Card */}
        <View style={styles.escrowHeroCard}>
          <View style={styles.escrowHeroRow}>
            <View style={styles.shieldSquareBox}>
              <Image
                source={MBANKING_EWALLET_ASSETS.tamengCeklis}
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
                Rekening Resmi Penerima{'\n'}Pencairan Honor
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

        {/* Section Heading */}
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

        {/* Bank Mandiri Card */}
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
                source={MBANKING_EWALLET_ASSETS.bank}
                style={styles.bankIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.bankName}>Bank Mandiri</Text>

              <View style={styles.verifiedDarkGreenPill}>
                <Image
                  source={MBANKING_EWALLET_ASSETS.checkGreen}
                  style={styles.verifiedCheckAsset}
                  resizeMode="contain"
                />
                <Text style={styles.verifiedGreenText}>
                  Verified Kampus & Dukcapil
                </Text>
              </View>

              <Text style={styles.accountNumber}>114-00-••••8291</Text>
              <Text style={styles.accountHolder}>a.n. Rayhan Pratama</Text>
            </View>

            {primaryBank === 'mandiri' ? (
              <View style={styles.radioSelectedBlue}>
                <Image
                  source={MBANKING_EWALLET_ASSETS.checkBlue}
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

        {/* Bank BCA Card */}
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
                source={MBANKING_EWALLET_ASSETS.bank}
                style={styles.bankIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.bankTitleInlineRow}>
                <Text style={styles.bankName}>Bank BCA</Text>
                <View style={styles.verifiedEmeraldPill}>
                  <Image
                    source={MBANKING_EWALLET_ASSETS.checkGreen}
                    style={styles.verifiedCheckAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.verifiedGreenText}>
                    Verified Dukcapil
                  </Text>
                </View>
              </View>

              <Text style={styles.accountNumber}>028-19-••••4102</Text>
              <Text style={styles.accountHolder}>a.n. Rayhan Pratama</Text>
            </View>

            {primaryBank === 'bca' ? (
              <View style={styles.radioSelectedBlue}>
                <Image
                  source={MBANKING_EWALLET_ASSETS.checkBlue}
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

        {/* Add Method Card */}
        <View style={styles.addMethodCard}>
          <View style={styles.addMethodTopRow}>
            <View style={styles.bankIconSquare}>
              <Image
                source={MBANKING_EWALLET_ASSETS.bank}
                style={styles.bankIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.addMethodTitle}>
                Tambah Rekening atau{'\n'}E-Wallet Baru
              </Text>
              <Text style={styles.addMethodDesc}>
                Mendukung Bank Mandiri, BCA, BNI, BRI, BSI, Bank Lampung,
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
    paddingBottom: 34,
  },

  escrowHeroCard: {
    backgroundColor: '#EFF5FB',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1ECF7',
    marginBottom: 20,
  },
  escrowHeroRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  shieldSquareBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#DCEBF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldSquareAsset: {
    width: 20,
    height: 20,
    tintColor: '#0F172A',
  },
  midtransPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 11,
    paddingVertical: 4.5,
    borderRadius: 10,
    marginBottom: 8,
  },
  midtransPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '600',
    color: '#0284C7',
  },
  escrowGreenPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#065F46',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 6,
    marginBottom: 10,
  },
  escrowGreenDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#34D399',
  },
  escrowGreenText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  escrowHeroTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 24,
    letterSpacing: -0.25,
    marginBottom: 8,
  },
  escrowHeroDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13.5,
    color: '#475569',
    lineHeight: 19.5,
  },
  escrowHeroDescBold: {
    fontFamily: 'Inter-Bold',
    fontWeight: '700',
    color: '#0F172A',
  },

  sectionHeadingBlock: {
    marginBottom: 14,
  },
  sectionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 4,
  },
  sectionUpperLabel: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.5,
  },
  blueIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1D8FE1',
  },
  sectionSubDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },

  bankCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 15,
    marginBottom: 14,
  },
  bankCardSelected: {
    borderWidth: 2,
    borderColor: '#0284C7',
  },
  bankTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  bankIconSquare: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E8F2FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankIconAsset: {
    width: 21,
    height: 21,
    tintColor: '#0F172A',
  },
  bankTitleInlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 4,
  },
  bankName: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  verifiedDarkGreenPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#065F46',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
    marginBottom: 7,
  },
  verifiedEmeraldPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#057A55',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
  },
  verifiedCheckAsset: {
    width: 11,
    height: 11,
    tintColor: '#FFFFFF',
  },
  verifiedGreenText: {
    fontFamily: 'Inter-Bold',
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  accountNumber: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  accountHolder: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
  },
  radioSelectedBlue: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#0369A1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCheckWhiteAsset: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  radioUnselected: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  bankCardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 13,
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
    backgroundColor: '#E1F0FC',
    paddingHorizontal: 12,
    paddingVertical: 5.5,
    borderRadius: 14,
    gap: 6,
  },
  primaryBlueDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#0284C7',
  },
  primaryActiveText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0369A1',
  },
  autoPayoutText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  secondaryAccountText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
  },
  setPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F8FC',
    borderWidth: 1,
    borderColor: '#DCEAF7',
    paddingHorizontal: 12,
    paddingVertical: 6.5,
    borderRadius: 12,
    gap: 7,
  },
  setPrimaryRadioOuter: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    borderWidth: 1.8,
    borderColor: '#0284C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  setPrimaryRadioInner: {
    width: 6.5,
    height: 6.5,
    borderRadius: 3.25,
    backgroundColor: '#0284C7',
  },
  setPrimaryText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    fontWeight: '700',
    color: '#0369A1',
  },

  addMethodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E4EBF2',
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
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 21,
    marginBottom: 5,
  },
  addMethodDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18.5,
    marginBottom: 13,
  },
  addMethodActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addMethodDarkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#06263D',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  addMethodPlus: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: '#FFFFFF',
  },
  addMethodBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 16,
  },
  fastVerifyHint: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16.5,
    flex: 1,
  },
});