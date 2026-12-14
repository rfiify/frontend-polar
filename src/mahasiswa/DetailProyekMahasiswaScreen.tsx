import React, { useState, useEffect } from 'react';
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
  Alert,
} from 'react-native';

import { profileApi } from '../services/profile.api';

export const DETAIL_PROYEK_ASSETS = {
  backArrow: require('../assets/Mahasiswa/ic-back.png'),
  clientAvatar: require('../assets/kandidat/profile-rayhan.png'),
  checkbox: require('../assets/Mahasiswa/checkbox.png'),
  chat: require('../assets/Mahasiswa/chat.png'),
  clock: require('../assets/Mahasiswa/clock.png'),
  pdf: require('../assets/Mahasiswa/pdf.png'),
  folder: require('../assets/Mahasiswa/folder.png'),
  download: require('../assets/Mahasiswa/download.png'),
  upload: require('../assets/Mahasiswa/upload.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

export default function DetailProyekMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const [hasSubmittedWork, setHasSubmittedWork] = useState(false);
  const [orderDetail, setOrderDetail] = useState<any>(
    route?.params?.order || null,
  );
  const orderId =
    route?.params?.orderId ||
    route?.params?.order?.id_marketplace_order ||
    route?.params?.project?.id;

  useEffect(() => {
    if (route?.params?.hasSubmittedWork) {
      setHasSubmittedWork(true);
    }
  }, [route?.params?.hasSubmittedWork]);

  useEffect(() => {
    if (!orderId || isNaN(Number(orderId))) return;
    let mounted = true;
    profileApi
      .getStudentOrderDetail(orderId)
      .then((res: any) => {
        if (mounted && res?.data?.order) {
          setOrderDetail(res.data.order);
          if (
            String(res.data.order.status || '').toUpperCase() === 'DELIVERED' ||
            (Array.isArray(res.data.deliveries) && res.data.deliveries.length > 0)
          ) {
            setHasSubmittedWork(true);
          }
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [orderId]);

  const project = {
    status:
      orderDetail?.status ||
      route?.params?.project?.status ||
      'Sedang Berjalan',
    title:
      orderDetail?.service_title ||
      route?.params?.project?.title ||
      'Proyek Mahasiswa POLAR',
    category: orderDetail?.buyer_type || route?.params?.project?.category || 'Marketplace',
    clientName:
      route?.params?.project?.clientName ||
      route?.params?.project?.client ||
      orderDetail?.order_code ||
      'Klien POLAR',
    clientOrg:
      route?.params?.project?.clientOrg ||
      orderDetail?.buyer_type ||
      'Klien POLAR',
    deadline: orderDetail?.deadline
      ? new Date(String(orderDetail.deadline)).toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : route?.params?.project?.deadline || '-',
    remainingText: orderDetail?.order_code || 'Proyek Aktif',
  };

  const handleOpenChat = () => {
    navigation?.navigate('ChatProyekMahasiswa', {
      clientName: project.clientName,
      clientOrg: project.clientOrg,
      orderCode: orderDetail?.order_code,
    });
  };

  const handleUpload = () => {
    navigation?.navigate('KirimHasilKerjaMahasiswa', {
      orderId,
      order: orderDetail,
      isRevision: hasSubmittedWork,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.navigate('ProyekMahasiswa')}>
          <Image
            source={DETAIL_PROYEK_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Detail Proyek</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* ==================== HERO CARD PROYEK ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.statusPill}>
            <View style={styles.statusDot} />
            <Text style={styles.statusPillText}>{project.status}</Text>
          </View>

          <Text style={styles.projectTitle}>{project.title}</Text>

          <View style={styles.categoryPill}>
            <Text style={styles.categoryPillText}>{project.category}</Text>
          </View>

          <View style={styles.clientBox}>
            <Image
              source={DETAIL_PROYEK_ASSETS.clientAvatar}
              style={styles.clientAvatar}
              resizeMode="cover"
            />
            <View style={styles.clientInfo}>
              <View style={styles.clientNameRow}>
                <Text style={styles.clientName}>{project.clientName}</Text>
                <View style={styles.verifiedBadge}>
                  <Image
                    source={DETAIL_PROYEK_ASSETS.checkbox}
                    style={styles.verifiedAssetIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>
              <Text style={styles.clientOrg}>{project.clientOrg}</Text>
            </View>

            <TouchableOpacity
              style={styles.clientChatCircle}
              activeOpacity={0.8}
              onPress={handleOpenChat}>
              <Image
                source={DETAIL_PROYEK_ASSETS.chat}
                style={styles.clientChatAssetIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* ==================== KARTU TENGGAT WAKTU ==================== */}
        <View style={styles.deadlineCard}>
          <View style={styles.deadlineHeaderRow}>
            <Image
              source={DETAIL_PROYEK_ASSETS.clock}
              style={styles.deadlineClockAsset}
              resizeMode="contain"
            />
            <Text style={styles.deadlineHeader}>TENGGAT WAKTU</Text>
          </View>
          <Text style={styles.deadlineDate}>{project.deadline}</Text>
          <Text style={styles.deadlineRemaining}>{project.remainingText}</Text>
        </View>

        {/* ==================== PROGRES MILESTONE ==================== */}
        <View style={styles.cardSection}>
          <Text style={styles.sectionTitle}>Progres Milestone</Text>
          <Text style={styles.sectionSubtitle}>2 dari 3 tahap pengerjaan</Text>

          {/* Step 1: Dikerjakan */}
          <View style={styles.milestoneRow}>
            <View style={styles.timelineCol}>
              <View style={styles.stepCircleDone}>
                <Image
                  source={DETAIL_PROYEK_ASSETS.checkbox}
                  style={styles.stepCheckAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.timelineLineDone} />
            </View>

            <View style={styles.stepContent}>
              <View style={styles.stepTopRow}>
                <Text style={styles.stepTitle}>1. Dikerjakan</Text>
                <Text style={styles.stepDate}>12 Okt</Text>
              </View>
              <View style={styles.stepApprovedRow}>
                <Image
                  source={DETAIL_PROYEK_ASSETS.checkbox}
                  style={styles.stepApprovedAsset}
                  resizeMode="contain"
                />
                <Text style={styles.stepApproved}>Disetujui Klien</Text>
              </View>
            </View>
          </View>

          {/* Step 2: Revisi */}
          <View style={styles.milestoneRow}>
            <View style={styles.timelineCol}>
              <View style={styles.stepCircleDone}>
                <Image
                  source={DETAIL_PROYEK_ASSETS.checkbox}
                  style={styles.stepCheckAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.timelineLinePending} />
            </View>

            <View style={styles.stepContent}>
              <View style={styles.stepTopRow}>
                <Text style={styles.stepTitle}>2. Revisi</Text>
                <Text style={styles.stepDate}>19 Okt</Text>
              </View>
              <View style={styles.stepApprovedRow}>
                <Image
                  source={DETAIL_PROYEK_ASSETS.checkbox}
                  style={styles.stepApprovedAsset}
                  resizeMode="contain"
                />
                <Text style={styles.stepApproved}>Disetujui Klien</Text>
              </View>
            </View>
          </View>

          {/* Step 3: Selesai (Active) */}
          <View style={[styles.milestoneRow, { marginBottom: 0 }]}>
            <View style={styles.timelineCol}>
              <View style={styles.stepCircleActiveOuter}>
                <View style={styles.stepCircleActiveInner} />
              </View>
            </View>

            <View style={styles.activeStepBox}>
              <Text style={styles.activeStepTitle}>3. Selesai</Text>
              <View style={styles.activeDeadlineRow}>
                <Image
                  source={DETAIL_PROYEK_ASSETS.clock}
                  style={styles.activeDeadlineClockAsset}
                  resizeMode="contain"
                />
                <Text style={styles.activeStepDeadline}>
                  Batas submit: 28 Okt, 23:59 WIB
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* ==================== DOKUMEN TERLAMPIR ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.docHeaderRow}>
            <Text style={styles.sectionTitle}>Dokumen Terlampir</Text>
            <Text style={styles.docCountText}>3 Berkas</Text>
          </View>

          <TouchableOpacity
            style={styles.fileRowBox}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert('Unduh Berkas', 'Mengunduh Brief_Wisata_Pahawang_v2.pdf')
            }>
            <View style={styles.fileIconPdf}>
              <Image
                source={DETAIL_PROYEK_ASSETS.pdf}
                style={styles.fileAssetPdf}
                resizeMode="contain"
              />
            </View>
            <View style={styles.fileMeta}>
              <Text style={styles.fileName} numberOfLines={1}>
                Brief_Wisata_Pahawang_v2.pdf
              </Text>
              <Text style={styles.fileDetail}>
                1.8 MB • Dispar Pesawaran
              </Text>
            </View>
            <Image
              source={DETAIL_PROYEK_ASSETS.download}
              style={styles.downloadAssetIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.fileRowBox}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Unduh Berkas',
                'Mengunduh Asset_Foto_Pahawang_Official.zip',
              )
            }>
            <View style={styles.fileIconZip}>
              <Image
                source={DETAIL_PROYEK_ASSETS.folder}
                style={styles.fileAssetZip}
                resizeMode="contain"
              />
            </View>
            <View style={styles.fileMeta}>
              <Text style={styles.fileName} numberOfLines={1}>
                Asset_Foto_Pahawang_Official.zip
              </Text>
              <Text style={styles.fileDetail}>24.0 MB • High-res Photos</Text>
            </View>
            <Image
              source={DETAIL_PROYEK_ASSETS.download}
              style={styles.downloadAssetIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.fileRowBox, { marginBottom: 0 }]}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert(
                'Unduh Berkas',
                'Mengunduh Brand_Guidelines_Pesawaran.pdf',
              )
            }>
            <View style={styles.fileIconPdf}>
              <Image
                source={DETAIL_PROYEK_ASSETS.pdf}
                style={styles.fileAssetPdf}
                resizeMode="contain"
              />
            </View>
            <View style={styles.fileMeta}>
              <Text style={styles.fileName} numberOfLines={1}>
                Brand_Guidelines_Pesawaran.pdf
              </Text>
              <Text style={styles.fileDetail}>
                3.2 MB • Logo & Warna Resmi
              </Text>
            </View>
            <Image
              source={DETAIL_PROYEK_ASSETS.download}
              style={styles.downloadAssetIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* ==================== CATATAN KLIEN TERKINI ==================== */}
        <View style={styles.cardSection}>
          <View style={styles.noteHeaderRow}>
            <Text style={styles.sectionTitle}>Catatan Klien Terkini</Text>
            <Text style={styles.noteTimeText}>Kemarin, 14:20 WIB</Text>
          </View>

          <View style={styles.noteQuoteBox}>
            <View style={styles.noteClientRow}>
              <Text style={styles.noteClientName}>Bpk. Hendra S.</Text>
              <View style={styles.klienBadge}>
                <Text style={styles.klienBadgeText}>Klien</Text>
              </View>
            </View>

            <Text style={styles.noteQuoteText}>
              “Fokuskan visual hero banner pada keindahan bawah air Pahawang dan
              kemudahan alur booking boat bagi wisatawan lokal yang baru pertama
              kali berkunjung.”
            </Text>
          </View>

          <TouchableOpacity
            style={styles.chatRoomButton}
            activeOpacity={0.8}
            onPress={handleOpenChat}>
            <Image
              source={DETAIL_PROYEK_ASSETS.chat}
              style={styles.chatRoomAssetIcon}
              resizeMode="contain"
            />
            <Text style={styles.chatRoomText}>Buka Ruang Obrolan Proyek</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ==================== BOTTOM ACTION BAR ==================== */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.bottomChatButton}
          activeOpacity={0.8}
          onPress={handleOpenChat}>
          <Image
            source={DETAIL_PROYEK_ASSETS.chat}
            style={styles.bottomChatAssetIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.uploadButton}
          activeOpacity={0.85}
          onPress={handleUpload}>
          <Image
            source={DETAIL_PROYEK_ASSETS.upload}
            style={styles.uploadAssetIcon}
            resizeMode="contain"
          />
          <Text style={styles.uploadText}>
            {hasSubmittedWork ? 'Upload Revisi' : 'Upload'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 20,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8EFF6',
    gap: 14,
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
  topBarTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  cardSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F4F1',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
    marginBottom: 12,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#0D9488',
  },
  statusPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#0F766E',
  },
  projectTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 21,
    color: '#0F172A',
    lineHeight: 28,
    marginBottom: 12,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDF5FC',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9,
    marginBottom: 16,
  },
  categoryPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#1D4E6E',
  },
  clientBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    gap: 11,
  },
  clientAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#CBD5E1',
  },
  clientInfo: {
    flex: 1,
  },
  clientNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  clientName: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0F172A',
  },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#286184',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedAssetIcon: {
    width: 9,
    height: 9,
    tintColor: '#FFFFFF',
  },
  clientOrg: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  clientChatCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clientChatAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#06263D',
  },
  deadlineCard: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 15,
    minWidth: '56%',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  deadlineHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 5,
  },
  deadlineClockAsset: {
    width: 13,
    height: 13,
    tintColor: '#DC2626',
  },
  deadlineHeader: {
    fontFamily: 'Inter-Bold',
    fontSize: 11.5,
    color: '#DC2626',
    letterSpacing: 0.5,
  },
  deadlineDate: {
    fontFamily: 'Inter-Bold',
    fontSize: 17,
    color: '#0F172A',
  },
  deadlineRemaining: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#DC2626',
    marginTop: 3,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },
  sectionSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 16,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
    gap: 12,
  },
  timelineCol: {
    alignItems: 'center',
    width: 30,
  },
  stepCircleDone: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCheckAsset: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  timelineLineDone: {
    width: 2.5,
    height: 36,
    backgroundColor: '#06263D',
    marginVertical: 2,
  },
  timelineLinePending: {
    width: 2.5,
    height: 36,
    backgroundColor: '#CBD5E1',
    marginVertical: 2,
  },
  stepCircleActiveOuter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#DCEBF7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  stepCircleActiveInner: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#06263D',
  },
  stepContent: {
    flex: 1,
    paddingTop: 2,
  },
  stepTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  stepDate: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
  },
  stepApprovedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  stepApprovedAsset: {
    width: 12,
    height: 12,
    tintColor: '#286184',
  },
  stepApproved: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#286184',
  },
  activeStepBox: {
    flex: 1,
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: '#DCE9F5',
  },
  activeStepTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#0F172A',
  },
  activeDeadlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 5,
  },
  activeDeadlineClockAsset: {
    width: 12,
    height: 12,
    tintColor: '#DC2626',
  },
  activeStepDeadline: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#DC2626',
  },
  docHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  docCountText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    color: '#64748B',
  },
  fileRowBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    borderRadius: 13,
    padding: 13,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#E8EFF6',
    gap: 12,
  },
  fileIconPdf: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileAssetPdf: {
    width: 20,
    height: 20,
    tintColor: '#DC2626',
  },
  fileIconZip: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileAssetZip: {
    width: 20,
    height: 20,
    tintColor: '#1D4ED8',
  },
  fileMeta: {
    flex: 1,
  },
  fileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  fileDetail: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 2,
  },
  downloadAssetIcon: {
    width: 18,
    height: 18,
    tintColor: '#286184',
  },
  noteHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  noteTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#64748B',
  },
  noteQuoteBox: {
    backgroundColor: '#F4F8FC',
    borderRadius: 14,
    padding: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E8EFF6',
  },
  noteClientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  noteClientName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },
  klienBadge: {
    backgroundColor: '#DCE9F5',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
  },
  klienBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#1D4E6E',
  },
  noteQuoteText: {
    fontFamily: 'Inter-Regular',
    fontStyle: 'italic',
    fontSize: 14,
    color: '#334155',
    lineHeight: 21,
  },
  chatRoomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDF5FC',
    borderRadius: 13,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: '#D6E6F4',
    gap: 8,
  },
  chatRoomAssetIcon: {
    width: 17,
    height: 17,
    tintColor: '#06263D',
  },
  chatRoomText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#06263D',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: '#E8EFF6',
    gap: 12,
  },
  bottomChatButton: {
    width: 50,
    height: 50,
    borderRadius: 13,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomChatAssetIcon: {
    width: 20,
    height: 20,
    tintColor: '#06263D',
  },
  uploadButton: {
    flex: 1,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 13,
    gap: 9,
  },
  uploadAssetIcon: {
    width: 19,
    height: 19,
    tintColor: '#FFFFFF',
  },
  uploadText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 15.5,
    color: '#FFFFFF',
  },
});