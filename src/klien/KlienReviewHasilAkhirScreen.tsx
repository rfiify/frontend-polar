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
  badgeBg: '#EBF3FA',
  badgeText: '#1D6A97',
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
      fileName?: string;
      deliveryNote?: string;
    };
  };
};

export default function KlienReviewHasilAkhirScreen({ navigation, route }: Props) {
  const [submitting, setSubmitting] = useState(false);

  const params: any = route?.params || {};
  const projectCode = params.projectCode || '#ORD';
  const [amountLabel, setAmountLabel] = useState(
    params.amountLabel || 'Rp 0',
  );
  const [projectTitle, setProjectTitle] = useState(
    params.projectTitle || 'Proyek POLAR',
  );
  const [partnerLabel, setPartnerLabel] = useState(
    params.partnerLabel || 'Klien × Mahasiswa POLAR',
  );
  const fileName = params.fileName || 'Deliverable_Final';
  const deliveryNote =
    params.deliveryNote ||
    'Hasil pekerjaan siap ditinjau.';

  useEffect(() => {
    const numericId = Number(String(params.orderId ?? projectCode).replace(/[^0-9]/g, ''));
    if (!params.orderId || !numericId || Number.isNaN(numericId)) {
      return;
    }

    let mounted = true;
    const loadOrder = async () => {
      try {
        const res = await ordersApi.detail(numericId);
        if (!mounted || !res?.data) {
          return;
        }
        const order: any = res.data;
        if (order.gig_title || order.title) {
          setProjectTitle(String(order.gig_title || order.title));
        }
        if (order.total_price) {
          setAmountLabel(`Rp ${Number(order.total_price).toLocaleString('id-ID')}`);
        }
        if (order.student_name) {
          setPartnerLabel(`Mitra POLAR × ${order.student_name}`);
        }
      } catch {
        // Pertahankan data dari params / default
      }
    };

    loadOrder();
    return () => {
      mounted = false;
    };
  }, [params.orderId, projectCode]);

  const handleBack = () => {
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienReviewMilestone');
    }
  };

  const handlePreviewFile = () => {
    Alert.alert(
      'Berkas Hasil Akhir',
      `Membuka pratinjau ${fileName} (${projectCode}).`,
    );
  };

  const handleApproveFinal = () => {
    if (submitting) return;
    setSubmitting(true);

    if (navigation?.navigate) {
      navigation.navigate('KlienKonfirmasiPencairan', {
        orderId: params.orderId,
        projectCode,
        amountLabel,
        projectTitle,
        partnerLabel,
        recipientLabel: params.freelancerName ? `${params.freelancerName} · Mahasiswa` : 'Mahasiswa · POLAR',
        freelancerName: params.freelancerName || 'Mahasiswa POLAR',
        approvedFileName: fileName,
      });
      setSubmitting(false);
    } else {
      setSubmitting(false);
      Alert.alert(
        'Konfirmasi Pencairan',
        'Membuka halaman KlienKonfirmasiPencairan.',
      );
    }
  };

  const handleRequestRevision = () => {
    if (navigation?.navigate) {
      navigation.navigate('KlienAjukanRevisiScreen', {
        projectCode,
        projectTitle,
        fileName,
      });
    } else {
      Alert.alert(
        'Minta Revisi',
        'Membuka halaman KlienAjukanRevisiScreen.',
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
          onPress={handleBack}
          style={s.backBtn}>
          <Image
            source={ASSETS.backArrow}
            style={s.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={s.topBarTitle}>Peninjauan proyek</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}>
        {/* Status Pill */}
        <View style={s.statusPill}>
          <Text style={s.statusPillText}>MENUNGGU TINJAUAN ANDA</Text>
        </View>

        {/* Main Heading & Description */}
        <Text style={s.headingTitle}>Review hasil akhir</Text>
        <Text style={s.headingSubtitle}>
          Bagus Pratama telah mengirim hasil akhir. Periksa hasil sebelum
          menyetujui pencairan dana.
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

        {/* Deliverable Card */}
        <View style={s.card}>
          <Text style={s.sectionCardTitle}>Hasil kerja mahasiswa</Text>

          <View style={s.detailBlock}>
            <Text style={s.detailLabel}>Berkas hasil akhir</Text>
            <Text style={s.detailValueBold}>{fileName}</Text>
          </View>

          <View style={s.detailBlock}>
            <Text style={s.detailLabel}>Catatan pengiriman</Text>
            <Text style={s.detailValueBold}>{deliveryNote}</Text>
          </View>

          <View style={s.detailBlock}>
            <Text style={s.detailLabel}>Dana yang masih ditahan</Text>
            <Text style={s.detailValueBold}>{amountLabel}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handlePreviewFile}
            style={s.previewLinkBtn}>
            <Text style={s.previewLinkText}>Lihat Berkas Hasil Akhir ›</Text>
          </TouchableOpacity>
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
            Jika hasil belum sesuai, minta revisi. Dana tidak dilepas otomatis
            ketika waktu peninjauan habis.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <View style={s.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.88}
          disabled={submitting}
          onPress={handleApproveFinal}
          style={s.primaryBtn}>
          <Text style={s.primaryBtnText}>Setujui Hasil Akhir</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={submitting}
          onPress={handleRequestRevision}
          style={s.secondaryBtn}>
          <Text style={s.secondaryBtnText}>Minta Revisi</Text>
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
  previewLinkBtn: {
    marginTop: 14,
    alignSelf: 'flex-start',
  },
  previewLinkText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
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