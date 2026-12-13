import React, { useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { offersApi } from '../services/offers.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  back: require('../assets/klien/negosiasi/iconBack.png'),
  verified: require('../assets/klien/dashboardKlien/iconVerified.png'),
  offerInitial: require('../assets/klien/negosiasi/iconMoney.png'),
  counterOffer: require('../assets/klien/negosiasi/iconHandshake.png'),
  formEdit: require('../assets/klien/negosiasi/iconFormEdit.png'),
  avatarBagus: require('../assets/kandidat/bagusPratama.png'),
};

const DUMMY_BAGUS_AVATAR =
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80';

const COLORS = {
  navyDeep: '#0B2840',
  navy: '#123447',
  blue: '#1E6495',
  blueBadgeBg: '#D8ECFC',
  blueBadgeText: '#1E6495',
  counterCardBg: '#EFF7FE',
  counterCardBorder: '#CBE3FA',
  statusTealBg: '#C7F6EE',
  statusTealDot: '#0F9D82',
  statusTealText: '#0C7B66',
  pillGrayBg: '#E2E8F0',
  pillGrayText: '#334155',
  background: '#F7FAFC',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  border: '#E2E8F0',
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      offerId?: number | string;
      conversationId?: number | string;
      orderId?: number | string;
      projectId?: string;
      code?: string;
      title?: string;
      freelancerName?: string;
      freelancerMajor?: string;
      freelancerAvatar?: any;
      initialOffer?: string;
      initialMeta?: string;
      initialTime?: string;
      counterOffer?: string;
      counterTime?: string;
      budgetInput?: string;
      negotiationNote?: string;
    };
  };
};

const resolveAsset = (
  source: any,
  localAsset: ImageSourcePropType,
  fallbackUri: string,
): ImageSourcePropType => {
  if (typeof source === 'number') return source;
  if (typeof source === 'string' && source.trim().length > 0) {
    return { uri: source };
  }
  if (localAsset) return localAsset;
  return { uri: fallbackUri };
};

const KlienNegosiasiKesepakatanScreen = ({ navigation, route }: Props) => {
  const params = route?.params || {};

  const projectCode = params.code || 'ID #PRJ-2048';
  const projectTitle =
    params.title || 'Pembuatan Fitur Checkout & Integrasi Midtrans';
  const freelancerName = params.freelancerName || 'Bagus Pratama';
  const freelancerMajor =
    params.freelancerMajor || 'D4 TRPL Smt 7 • Terverifikasi';

  const initialOfferAmount = params.initialOffer || 'Rp 1.200.000';
  const initialOfferTime = params.initialTime || 'Kemarin, 14:20';
  const initialOfferMeta = params.initialMeta || '2 Fase • 14 Hari';

  const counterOfferAmount = params.counterOffer || 'Rp 4.500.000';
  const counterOfferTime = params.counterTime || 'Hari ini, 09:15';

  const [budgetText, setBudgetText] = useState(
    params.budgetInput || '4.500.000',
  );
  const [noteText, setNoteText] = useState(
    params.negotiationNote || 'Saya kasih segini gimana',
  );

  const avatarSource = resolveAsset(
    params.freelancerAvatar,
    ASSETS.avatarBagus,
    DUMMY_BAGUS_AVATAR,
  );

  const handleSendNewOffer = async () => {
    const cleanBudget = budgetText.trim() || '4.500.000';
    const numericPrice = Number(cleanBudget.replace(/[^\d]/g, ''));

    if (params.conversationId && numericPrice > 0) {
      try {
        await offersApi.create(params.conversationId, {
          title: projectTitle,
          price: numericPrice,
          description: noteText.trim() || 'Penawaran negosiasi proyek',
        });
        Alert.alert('Penawaran Terkirim', 'Penawaran baru berhasil dikirim ke mahasiswa.');
        navigation.goBack();
        return;
      } catch (err: any) {
        Alert.alert(
          'Gagal Mengirim Penawaran',
          err?.message || 'Tidak dapat mengirim penawaran baru.',
        );
        return;
      }
    }

    navigation.navigate('TawarkanProyek', {
      projectId: params.projectId,
      projectTitle,
      freelancerName,
      budget: cleanBudget,
      note: noteText.trim(),
    });
  };

  const handleAgreeAndPay = async () => {
    const cleanBudget = budgetText.trim() || '1.350.000';
    let resolvedOrderId = params.orderId;

    if (params.offerId) {
      try {
        const res = await offersApi.accept(params.offerId);
        const accepted: any = res?.data || {};
        if (accepted.order_id || accepted.id) {
          resolvedOrderId = accepted.order_id || accepted.id;
        }
      } catch (err: any) {
        Alert.alert(
          'Gagal Menyetujui Penawaran',
          err?.message || 'Tidak dapat menyetujui penawaran.',
        );
        return;
      }
    }

    navigation.navigate('KlienPembayaranEscrow', {
      orderId: resolvedOrderId,
      projectId: params.projectId,
      projectTitle,
      freelancerName: `${freelancerName} (D4 TRPL Polinela)`,
      amount: cleanBudget,
      statusLabel: 'Escrow Aktif',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Header */}
      <View style={styles.headerWrapper}>
        <View style={styles.headerBar}>
          <TouchableOpacity
            style={styles.backBtn}
            activeOpacity={0.75}
            onPress={() => navigation.goBack()}>
            <Image
              source={ASSETS.back}
              style={styles.backIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>POLAR Klien</Text>

          <View style={styles.tefaBadge}>
            <Text style={styles.tefaBadgeText}>Polinela TEFA</Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Title & Subtitle */}
        <Text style={styles.pageTitle}>Negosiasi & Kesepakatan</Text>
        <Text style={styles.pageSubtitle}>
          Tinjau penawaran dan sepakati detail proyek sebelum pembayaran.
        </Text>

        {/* Project Summary Card */}
        <View style={styles.projectCard}>
          <View style={styles.projectTopRow}>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Sedang Negosiasi</Text>
            </View>

            <Text style={styles.projectIdText}>{projectCode}</Text>
          </View>

          <Text style={styles.projectTitle}>{projectTitle}</Text>

          <View style={styles.cardDivider} />

          <View style={styles.freelancerRow}>
            <Image
              source={avatarSource}
              style={styles.avatarImage}
              resizeMode="cover"
            />

            <View style={styles.freelancerInfoCol}>
              <View style={styles.freelancerNameRow}>
                <Text style={styles.freelancerName}>{freelancerName}</Text>
                <Image
                  source={ASSETS.verified}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.freelancerMajor}>{freelancerMajor}</Text>
            </View>
          </View>
        </View>

        {/* Riwayat Penawaran */}
        <View style={styles.historyHeaderRow}>
          <Text style={styles.sectionHeading}>Riwayat Penawaran</Text>
          <Text style={styles.activityCountText}>2 Aktivitas</Text>
        </View>

        {/* Card 1: Tawaran Awal Klien */}
        <View style={styles.offerCard}>
          <View style={styles.offerTopRow}>
            <View style={styles.offerLabelGroup}>
              <Image
                source={ASSETS.offerInitial}
                style={styles.offerIcon}
                resizeMode="contain"
              />
              <Text style={styles.offerLabel}>Tawaran Awal Klien</Text>
            </View>
            <Text style={styles.offerTimeText}>{initialOfferTime}</Text>
          </View>

          <View style={styles.offerBottomRow}>
            <Text style={styles.initialAmountText}>{initialOfferAmount}</Text>
            <View style={styles.phasePill}>
              <Text style={styles.phasePillText}>{initialOfferMeta}</Text>
            </View>
          </View>
        </View>

        {/* Card 2: Counter-Offer Mahasiswa */}
        <View style={styles.counterOfferCard}>
          <View style={styles.offerTopRow}>
            <View style={styles.offerLabelGroup}>
              <Image
                source={ASSETS.counterOffer}
                style={styles.counterIcon}
                resizeMode="contain"
              />
              <Text style={styles.counterLabel}>Counter-Offer Mahasiswa</Text>
            </View>
            <Text style={styles.offerTimeText}>{counterOfferTime}</Text>
          </View>

          <View style={styles.offerBottomRow}>
            <Text style={styles.counterAmountText}>{counterOfferAmount}</Text>
            <View style={styles.latestBadge}>
              <Text style={styles.latestBadgeText}>Penawaran Terbaru</Text>
            </View>
          </View>
        </View>

        {/* Form Ajukan Penawaran / Kesepakatan */}
        <View style={styles.formCard}>
          <View style={styles.formHeaderRow}>
            <Image
              source={ASSETS.formEdit}
              style={styles.formHeaderIcon}
              resizeMode="contain"
            />
            <Text style={styles.formHeading}>
              Ajukan Penawaran / Kesepakatan
            </Text>
          </View>

          <Text style={styles.inputLabel}>Nominal Budget (IDR)</Text>
          <View style={styles.budgetInputBox}>
            <Text style={styles.currencyPrefix}>Rp</Text>
            <TextInput
              value={budgetText}
              onChangeText={setBudgetText}
              keyboardType="numeric"
              style={styles.budgetInput}
              placeholder="4.500.000"
              placeholderTextColor={COLORS.textMuted}
            />
          </View>

          <Text style={styles.inputLabel}>Catatan Negosiasi</Text>
          <View style={styles.noteInputBox}>
            <TextInput
              value={noteText}
              onChangeText={setNoteText}
              style={styles.noteInput}
              placeholder="Tulis catatan negosiasi..."
              placeholderTextColor={COLORS.textMuted}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.secondaryBtn}
          activeOpacity={0.85}
          onPress={handleSendNewOffer}>
          <Text style={styles.secondaryBtnText}>
            {'Kirim Tawaran\nBaru'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryBtn}
          activeOpacity={0.88}
          onPress={handleAgreeAndPay}>
          <Text style={styles.primaryBtnText}>Setujui & Lanjut Bayar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default KlienNegosiasiKesepakatanScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  headerWrapper: {
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 6 : 8,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerBar: {
    height: 58,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backIcon: {
    width: 22,
    height: 22,
    tintColor: COLORS.textPrimary,
  },
  headerTitle: {
    flex: 1,
    fontSize: 19.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginLeft: 4,
  },
  tefaBadge: {
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  tefaBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 26,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 5,
  },
  pageSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },

  projectCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    marginBottom: 20,
  },
  projectTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.statusTealBg,
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 6,
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.statusTealDot,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.statusTealText,
  },
  projectIdText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  projectTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 24,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#EDF2F7',
    marginVertical: 15,
  },
  freelancerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.pillGrayBg,
  },
  freelancerInfoCol: {
    flex: 1,
  },
  freelancerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
  },
  freelancerName: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  verifiedIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.blue,
  },
  freelancerMajor: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  historyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  sectionHeading: {
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  activityCountText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  offerCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 11,
  },
  counterOfferCard: {
    backgroundColor: COLORS.counterCardBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.counterCardBorder,
    padding: 15,
    marginBottom: 20,
  },
  offerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 11,
  },
  offerLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  offerIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textSecondary,
  },
  counterIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.blue,
  },
  offerLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  counterLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.blue,
  },
  offerTimeText: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  offerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  initialAmountText: {
    fontSize: 19.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  phasePill: {
    backgroundColor: COLORS.pillGrayBg,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  phasePillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.pillGrayText,
  },
  counterAmountText: {
    fontSize: 19.5,
    fontWeight: '900',
    color: COLORS.navyDeep,
  },
  latestBadge: {
    backgroundColor: '#C9E6FC',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  latestBadgeText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blue,
  },

  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
  },
  formHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 15,
  },
  formHeaderIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.textPrimary,
  },
  formHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  inputLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  budgetInputBox: {
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },
  currencyPrefix: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  budgetInput: {
    flex: 1,
    fontSize: 17.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    paddingVertical: 0,
  },
  noteInputBox: {
    minHeight: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  noteInput: {
    fontSize: 14.5,
    color: COLORS.textPrimary,
    paddingVertical: 11,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 24 : 26,
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  secondaryBtn: {
    flex: 1,
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  secondaryBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 17,
  },
  primaryBtn: {
    flex: 1.45,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
  },
});