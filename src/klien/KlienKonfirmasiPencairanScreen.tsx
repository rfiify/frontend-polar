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
  TouchableOpacity,
  View,
} from 'react-native';
import { ordersApi } from '../services/orders.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/notifikasi/iconBackArrow.png'),
  infoCircle: require('../assets/klien/notifikasi/iconLock.png'),
};

const COLORS = {
  navyDeep: '#092A40',
  navyText: '#0B2B3F',
  blueAccent: '#1B689B',
  badgeBg: '#FDEED7',
  badgeText: '#B45309',
  infoBg: '#EEF5FB',
  bgPage: '#F7FAFC',
  white: '#FFFFFF',
  textPrimary: '#0F172A',
  textSecondary: '#5B6C78',
  border: '#E4ECF2',
};

type Props = {
  navigation: any;
  route?: {
    params?: {
      orderId?: number | string;
      projectCode?: string;
      projectTitle?: string;
      partnerLabel?: string;
      amountLabel?: string;
      recipientLabel?: string;
      approvedFileName?: string;
    };
  };
};

export default function KlienKonfirmasiPencairanScreen({
  navigation,
  route,
}: Props) {
  const [releasing, setReleasing] = useState(false);

  const params = route?.params || {};
  const projectCode = params.projectCode || '#PLN-2024-8841';
  const amountLabel = params.amountLabel || 'Rp 4.500.000';
  const projectTitle =
    params.projectTitle || 'Desain UI/UX Mobile App Kopi Krakatau';
  const partnerLabel =
    params.partnerLabel || 'UMKM Kopi Krakatau × Bagus Pratama';
  const recipientLabel = params.recipientLabel || 'Bagus Pratama · Mahasiswa';
  const approvedFileName =
    params.approvedFileName || 'KopiKrakatau_HasilAkhir.fig';

  const handleBackToReview = () => {
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienReviewHasilAkhir');
    }
  };

  const handleConfirmRelease = async () => {
    if (releasing) return;
    setReleasing(true);

    const rawId = params.orderId ?? projectCode;
    const numericOrderId = Number(String(rawId || '').replace(/[^0-9]/g, ''));

    try {
      if (numericOrderId && !Number.isNaN(numericOrderId)) {
        await ordersApi.approve(numericOrderId);
      }
    } catch (err: any) {
      setReleasing(false);
      Alert.alert(
        'Gagal Mencairkan Dana',
        err?.message || 'Tidak dapat memproses persetujuan pencairan dana.',
      );
      return;
    }

    if (navigation?.navigate) {
      navigation.navigate('KlienDanaDirilis', {
        orderId: params.orderId,
        projectCode,
        projectTitle,
        milestoneLabel: 'Milestone 2',
        amountLabel: 'Rp 1.500.000',
        escrowTxId: '#ESC-2024-KRAKATAU-02',
        completionTime: 'Hari ini, 14:40 WIB',
        escrowSource: 'Rekening Escrow BLU Polinela',
        recipientAccount: 'Bank Mandiri (***4920) a.n Bagus Pratama',
        freelancerName: 'Bagus Pratama',
        freelancerMajor: 'D4 TRPL Polinela • Semester 7',
        freelancerBadge: 'Talenta Vokasi Unggulan',
        freelancerRating: '4.95',
        dplName: 'Dr. Hendra, S.Kom., M.T.',
        approvedFileName: 'v2_KopiKrakatau_CheckoutFlow.fig',
        bastNumber: 'BAST/PL/2024/0841',
      });
      setReleasing(false);
    } else {
      setReleasing(false);
      Alert.alert(
        'Dana Dirilis',
        'Membuka halaman KlienDanaDirilis.',
      );
    }
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top Header */}
      <View style={s.topBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBackToReview}
          style={s.backBtn}>
          <Image
            source={ASSETS.backArrow}
            style={s.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={s.topBarTitle}>Konfirmasi pencairan</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}>
        {/* Status Pill */}
        <View style={s.statusPill}>
          <Text style={s.statusPillText}>KONFIRMASI AKHIR</Text>
        </View>

        {/* Main Heading & Description */}
        <Text style={s.headingTitle}>{'Setujui hasil &\nlepaskan dana'}</Text>
        <Text style={s.headingSubtitle}>
          Konfirmasi bahwa hasil akhir sesuai dengan penawaran. Persetujuan ini
          memulai pencairan dana proyek.
        </Text>

        {/* Project Summary Card */}
        <View style={s.card}>
          <View style={s.cardTopMetaRow}>
            <Text style={s.projectCodeText}>{projectCode}</Text>
            <Text style={s.projectAmountText}>{amountLabel}</Text>
          </View>

          <Text style={s.projectTitleText}>{projectTitle}</Text>
          <Text style={s.partnerSubText}>{partnerLabel}</Text>
        </View>

        {/* Release Details Card */}
        <View style={s.card}>
          <Text style={s.sectionCardTitle}>Rincian pelepasan dana</Text>

          <View style={s.detailBlock}>
            <Text style={s.detailLabel}>Penerima</Text>
            <Text style={s.detailValueBold}>{recipientLabel}</Text>
          </View>

          <View style={s.detailBlock}>
            <Text style={s.detailLabel}>Total dana proyek</Text>
            <Text style={s.detailValueBold}>{amountLabel}</Text>
          </View>

          <View style={s.detailBlock}>
            <Text style={s.detailLabel}>Berkas yang disetujui</Text>
            <Text style={s.detailValueBold}>{approvedFileName}</Text>
          </View>
        </View>

        {/* Info Banner */}
        <View style={s.infoBanner}>
          <View style={s.infoIconCircle}>
            <Image
              source={ASSETS.infoCircle}
              style={s.infoIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={s.infoBannerText}>
            Dana diteruskan satu kali untuk seluruh proyek. Jangan lanjutkan
            jika hasil masih perlu direvisi.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={s.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.88}
          disabled={releasing}
          onPress={handleConfirmRelease}
          style={s.primaryBtn}>
          <Text style={s.primaryBtnText}>Konfirmasi Pelepasan Dana</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={releasing}
          onPress={handleBackToReview}
          style={s.secondaryBtn}>
          <Text style={s.secondaryBtnText}>Kembali ke Review</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  topBar: {
    paddingTop: Platform.OS === 'android' ? 42 : 12,
    paddingBottom: 14,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textPrimary,
  },
  topBarTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },

  statusPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.badgeBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.badgeText,
    letterSpacing: 0.4,
  },

  headingTitle: {
    marginTop: 14,
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.navyText,
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  headingSubtitle: {
    marginTop: 8,
    fontSize: 14.5,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },

  card: {
    marginTop: 18,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },
  cardTopMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  projectCodeText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  projectAmountText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navyText,
  },
  projectTitleText: {
    marginTop: 8,
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.navyText,
    lineHeight: 22,
  },
  partnerSubText: {
    marginTop: 5,
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },

  sectionCardTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.navyText,
    marginBottom: 4,
  },
  detailBlock: {
    marginTop: 12,
  },
  detailLabel: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    marginBottom: 3,
  },
  detailValueBold: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navyText,
    lineHeight: 20,
  },

  infoBanner: {
    marginTop: 16,
    backgroundColor: COLORS.infoBg,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  infoIconCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: COLORS.blueAccent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  infoIcon: {
    width: 10,
    height: 10,
    tintColor: COLORS.blueAccent,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18.5,
    color: COLORS.textSecondary,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'android' ? 18 : 14,
    gap: 10,
  },
  primaryBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  secondaryBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
});