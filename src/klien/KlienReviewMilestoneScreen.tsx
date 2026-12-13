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
  backArrow: require('../assets/klien/review/iconBackArrow.png'),
  stopwatch: require('../assets/klien/review/iconStopwatch.png'),
  avatarBagus: require('../assets/klien/review/avatarBagusPratama.png'),
  verifiedBadge: require('../assets/klien/review/iconVerifiedBadge.png'),
  graduationCap: require('../assets/klien/review/iconGraduationCap.png'),
  medalCert: require('../assets/klien/review/iconMedalCert.png'),
  chatBubble: require('../assets/klien/review/iconChatBubble.png'),
  folderDetail: require('../assets/klien/review/iconFolderDetail.png'),
  lockSmall: require('../assets/klien/review/iconLockSmall.png'),
  historyClock: require('../assets/klien/review/iconHistoryClock.png'),
  figmaMark: require('../assets/klien/review/iconFigmaMark.png'),
  magnifierSearch: require('../assets/klien/review/iconMagnifier.png'),
  previewCart: require('../assets/klien/review/previewCart.png'),
  previewCheckout: require('../assets/klien/review/previewCheckout.png'),
  rocketLaunch: require('../assets/klien/review/iconRocket.png'),
  downloadCloud: require('../assets/klien/review/iconDownloadCloud.png'),
  notesEdit: require('../assets/klien/review/iconNotesEdit.png'),
  revisionList: require('../assets/klien/review/iconRevisionList.png'),
  checkCircle: require('../assets/klien/review/iconCheckCircle.png'),
  headsetHelp: require('../assets/klien/review/iconHeadsetHelp.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0D2C42',
  blueAccent: '#1B689B',
  blueSoft: '#EBF4FB',
  blueCardSoft: '#E8F3FC',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  border: '#E5ECF1',
};

const INITIAL_SECONDS = 41 * 3600 + 24 * 60 + 57;

function formatCountdown(totalSec: number) {
  const safe = Math.max(0, totalSec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const sec = safe % 60;
  return `${h}j ${String(m).padStart(2, '0')}m ${String(sec).padStart(2, '0')}s`;
}

export default function KlienReviewMilestoneScreen({ navigation, route }: any) {
  const [secondsLeft, setSecondsLeft] = useState<number>(INITIAL_SECONDS);
  const [reviewStatus, setReviewStatus] = useState<
    'pending' | 'approved' | 'revision'
  >('pending');

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const progressRatio = Math.max(
    0.08,
    Math.min(1, secondsLeft / INITIAL_SECONDS),
  );

  const handleBack = () => {
    if (route?.params?.onClose) {
      route.params.onClose();
      return;
    }
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('DashboardKlien');
    }
  };

  const handleOpenChat = () => {
    const freelancerName = route?.params?.freelancerName || 'Mahasiswa POLAR';
    if (navigation?.navigate) {
      navigation.navigate('KlienChat', {
        contactName: freelancerName,
        freelancerName,
        roleTitle: 'Talenta POLAR',
      });
    } else {
      Alert.alert('Chat', `Membuka ruang chat dengan ${freelancerName}.`);
    }
  };

  const handleApprove = () => {
    setReviewStatus('approved');
    const freelancerName = route?.params?.freelancerName || 'Mahasiswa POLAR';
    const projectTitle = route?.params?.milestoneTitle || route?.params?.projectTitle || 'Proyek POLAR';
    if (navigation?.navigate) {
      navigation.navigate('KlienReviewHasilAkhir', {
        orderId: route?.params?.orderId,
        projectCode: route?.params?.orderId ? `#ORD-${route.params.orderId}` : '#ORD',
        amountLabel: route?.params?.amountLabel || 'Rp 0',
        projectTitle,
        partnerLabel: `Klien × ${freelancerName}`,
        freelancerName,
        fileName: 'Deliverable_Proyek',
        deliveryNote:
          'Deliverable siap ditinjau dan disetujui.',
      });
    } else {
      Alert.alert(
        'Deliverable Disetujui',
        'Membuka halaman Review Hasil Akhir.',
      );
    }
  };

  const handleRequestRevision = async () => {
    const orderId = route?.params?.orderId;
    const numericId = Number(String(orderId || '').replace(/[^0-9]/g, ''));

    if (orderId && numericId && !Number.isNaN(numericId)) {
      try {
        await ordersApi.revision(
          numericId,
          'Mohon penyesuaian ulang sesuai catatan review klien.',
        );
      } catch {
        // Lanjut ke layar revisi agar user tetap bisa melihat status
      }
    }

    if (navigation?.navigate) {
      navigation.navigate('KlienAjukanRevisiScreen', {
        orderId,
        onSubmitted: () => setReviewStatus('revision'),
      });
    } else {
      setReviewStatus('revision');
      Alert.alert(
        'Ajukan Revisi',
        'Membuka halaman KlienAjukanRevisiScreen untuk Deliverable Milestone 2.',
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
        <Text style={s.topBarTitle}>Review</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.scrollContent}>
        {/* Countdown Review Card */}
        <View style={s.countdownCard}>
          <View style={s.countdownRow}>
            <View style={s.stopwatchCircle}>
              <Image
                source={ASSETS.stopwatch}
                style={s.stopwatchIcon}
                resizeMode="contain"
              />
            </View>

            <View style={s.countdownTextCol}>
              <Text style={s.countdownTitle}>
                Batas Tinjauan:{' '}
                <Text style={s.countdownHighlight}>
                  {formatCountdown(secondsLeft)}
                </Text>
              </Text>

              <View style={s.waitingPill}>
                <View style={s.waitingDot} />
                <Text style={s.waitingPillText}>
                  {reviewStatus === 'approved'
                    ? 'Disetujui'
                    : reviewStatus === 'revision'
                      ? 'Revisi Diajukan'
                      : 'Menunggu Review'}
                </Text>
              </View>

              <Text style={s.countdownDesc}>
                Sistem otomatis menyetujui deliverable & meneruskan dana escrow
                jika tidak ada tanggapan sebelum waktu habis.
              </Text>
            </View>
          </View>

          <View style={s.progressTrack}>
            <View
              style={[s.progressFill, { width: `${progressRatio * 100}%` }]}
            />
          </View>
        </View>

        {/* Freelancer Profile Card */}
        <View style={s.sectionCard}>
          <View style={s.freelancerTopRow}>
            <View style={s.avatarContainer}>
              <Image
                source={ASSETS.avatarBagus}
                style={s.avatarImage}
                resizeMode="cover"
              />
              <View style={s.verifiedBadgeCircle}>
                <Image
                  source={ASSETS.verifiedBadge}
                  style={s.verifiedBadgeIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={s.freelancerInfoCol}>
              <View style={s.nameNimRow}>
                <Text style={s.freelancerName}>Bagus Pratama</Text>
                <View style={s.nimPill}>
                  <Text style={s.nimPillText}>NIM 21753042</Text>
                </View>
              </View>

              <Text style={s.freelancerMajor}>
                D4 Rekayasa Perangkat Lunak • Smt 7
              </Text>

              <View style={s.dplRow}>
                <Image
                  source={ASSETS.graduationCap}
                  style={s.dplIcon}
                  resizeMode="contain"
                />
                <Text style={s.dplText}>DPL: Dr. Hendra, S.Kom., M.T.</Text>
              </View>
            </View>
          </View>

          <View style={s.certChatBar}>
            <View style={s.certLeftGroup}>
              <Image
                source={ASSETS.medalCert}
                style={s.medalIcon}
                resizeMode="contain"
              />
              <Text numberOfLines={1} style={s.certText}>
                Sertifikasi Kompetensi BNSP UI/
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleOpenChat}
              style={s.chatPillBtn}>
              <Image
                source={ASSETS.chatBubble}
                style={s.chatIcon}
                resizeMode="contain"
              />
              <Text style={s.chatBtnText}>Chat</Text>
              <View style={s.chatCountBadge}>
                <Text style={s.chatCountText}>2</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Detail Pekerjaan Card */}
        <View style={s.sectionCard}>
          <View style={s.detailHeaderRow}>
            <View style={s.detailLabelGroup}>
              <Image
                source={ASSETS.folderDetail}
                style={s.folderIcon}
                resizeMode="contain"
              />
              <Text style={s.detailEyebrow}>DETAIL PEKERJAAN</Text>
            </View>

            <View style={s.projectCodePill}>
              <Text style={s.projectCodeText}>#PLN-2024-8841</Text>
            </View>
          </View>

          <Text style={s.projectMainTitle}>
            {'Desain UI/UX Mobile App Kopi\nKrakatau'}
          </Text>

          <View style={s.statBoxesRow}>
            <View style={s.statBox}>
              <Text style={s.statBoxLabel}>Tahapan Proyek</Text>
              <Text style={s.statBoxValue}>Milestone 2 dari 3</Text>
              <Text style={s.statBoxLink}>Checkout & System</Text>
            </View>

            <View style={s.statBox}>
              <Text style={s.statBoxLabel}>Escrow Terkunci</Text>
              <Text style={s.statBoxValue}>Rp 4.500.000</Text>
              <View style={s.escrowSubRow}>
                <Image
                  source={ASSETS.lockSmall}
                  style={s.lockSmallIcon}
                  resizeMode="contain"
                />
                <Text style={s.statBoxLink}>BLU Polinela</Text>
              </View>
            </View>
          </View>

          <View style={s.submittedTimeRow}>
            <Image
              source={ASSETS.historyClock}
              style={s.historyClockIcon}
              resizeMode="contain"
            />
            <Text style={s.submittedTimeText}>
              Diajukan: Hari ini, 10:14 WIB (v2 Updated)
            </Text>
          </View>
        </View>

        {/* Berkas Deliverable Utama Card */}
        <View style={s.sectionCard}>
          <View style={s.deliverableHeaderRow}>
            <View style={s.figmaSquareBadge}>
              <Image
                source={ASSETS.figmaMark}
                style={s.figmaIcon}
                resizeMode="contain"
              />
            </View>

            <View style={s.deliverableTitleCol}>
              <Text style={s.deliverableTitle}>Berkas Deliverable Utama</Text>
              <Text style={s.deliverableFileName}>
                v2_KopiKrakatau_CheckoutFlow.fig
              </Text>
            </View>

            <View style={s.sizePill}>
              <Text style={s.sizePillText}>18.4 MB</Text>
            </View>
          </View>

          <View style={s.previewContainer}>
            <View style={s.previewTopBar}>
              <Text style={s.previewMetaText}>
                8 HD Artboards • Mobile App Preview
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  Alert.alert(
                    'Geser Layar',
                    'Geser artboard untuk melihat detail.',
                  )
                }
                style={s.geserBtn}>
                <Image
                  source={ASSETS.magnifierSearch}
                  style={s.geserIcon}
                  resizeMode="contain"
                />
                <Text style={s.geserText}>Geser Layar</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={s.artboardsRow}>
              <View style={s.artboardCard}>
                <View style={s.artboardThumbBox}>
                  <Image
                    source={ASSETS.previewCart}
                    style={s.artboardImage}
                    resizeMode="cover"
                  />
                  <View style={s.artboardTag}>
                    <Text style={s.artboardTagText}>01. Cart</Text>
                  </View>
                </View>
                <Text style={s.artboardTitle}>Keranjang Belanja</Text>
                <Text style={s.artboardSub}>Lampung Robusta Roast</Text>
                <View style={s.artboardFooterRow}>
                  <Text style={s.artboardPrice}>Rp 85.000</Text>
                  <Text style={s.artboardChevron}>{'›'}</Text>
                </View>
              </View>

              <View style={s.artboardCard}>
                <View style={s.artboardThumbBox}>
                  <Image
                    source={ASSETS.previewCheckout}
                    style={s.artboardImage}
                    resizeMode="cover"
                  />
                  <View style={s.artboardTag}>
                    <Text style={s.artboardTagText}>02. Checkout</Text>
                  </View>
                </View>
                <Text style={s.artboardTitle}>Pengiriman Kurir</Text>
                <Text style={s.artboardSub}>Lokal Bandar Lampur</Text>
                <Text style={s.artboardLink}>Kurir Instan</Text>
              </View>
            </ScrollView>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() =>
              Alert.alert(
                'Figma Cloud',
                'Membuka Live Prototype di Figma Cloud.',
              )
            }
            style={s.figmaPrimaryBtn}>
            <Image
              source={ASSETS.rocketLaunch}
              style={s.figmaPrimaryIcon}
              resizeMode="contain"
            />
            <Text style={s.figmaPrimaryText}>
              Buka di Figma Cloud (Live Prototype)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              Alert.alert(
                'Unduh Berkas',
                'Mengunduh v2_KopiKrakatau_CheckoutFlow.fig & Aset (ZIP).',
              )
            }
            style={s.downloadSoftBtn}>
            <Image
              source={ASSETS.downloadCloud}
              style={s.downloadSoftIcon}
              resizeMode="contain"
            />
            <Text style={s.downloadSoftText}>
              Unduh Berkas .fig & Aset (ZIP)
            </Text>
          </TouchableOpacity>
        </View>

        {/* Catatan Perubahan (v2.0) Card */}
        <View style={s.sectionCard}>
          <View style={s.notesHeaderRow}>
            <Image
              source={ASSETS.notesEdit}
              style={s.notesIcon}
              resizeMode="contain"
            />
            <Text style={s.notesTitle}>Catatan Perubahan (v2.0)</Text>
          </View>

          <View style={s.notesBubble}>
            <Text style={s.notesMetaLine}>
              <Text style={s.notesAuthor}>Bagus Pratama</Text>
              {'  •  10:14 WIB'}
            </Text>

            <Text style={s.notesBody}>
              “Halo Pak Hendrawan, draf Figma v2 ini sudah mengimplementasikan
              masukan dari evaluasi sebelumnya: <Text style={s.notesBold}>(1)</Text>{' '}
              Warna earthy brown lebih dominan pada tombol checkout utama,{' '}
              <Text style={s.notesBold}>(2)</Text> Menambahkan{' '}
              <Text style={s.notesItalic}>stepper</Text> rincian kurir pengiriman
              lokal Bandar Lampung, dan <Text style={s.notesBold}>(3)</Text>{' '}
              Standar sertifikasi halal dicantumkan jelas pada kartu kemasan
              pouch kopi. Mohon masukannya!”
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Bar */}
      <View style={s.bottomActionDock}>
        <View style={s.bottomBtnRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleRequestRevision}
            style={s.revisionBtn}>
            <Image
              source={ASSETS.revisionList}
              style={s.revisionIcon}
              resizeMode="contain"
            />
            <Text style={s.revisionBtnText}>Ajukan Revisi</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleApprove}
            style={s.approveBtn}>
            <Image
              source={ASSETS.checkCircle}
              style={s.approveIcon}
              resizeMode="contain"
            />
            <Text style={s.approveBtnText}>Setujui</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert(
              'Mediasi DPL Polinela',
              'Menghubungkan ke layanan pendampingan & mediasi DPL Polinela.',
            )
          }
          style={s.mediationFooterLink}>
          <Image
            source={ASSETS.headsetHelp}
            style={s.mediationIcon}
            resizeMode="contain"
          />
          <Text style={s.mediationLinkText}>
            Butuh mediasi dengan Dosen Pendamping Polinela?
          </Text>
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
    paddingBottom: 12,
    paddingHorizontal: 14,
    backgroundColor: '#F3F7FB',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.textPrimary,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 14,
  },

  countdownCard: {
    backgroundColor: COLORS.blueCardSoft,
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#D7EAF9',
  },
  countdownRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stopwatchCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#CEE6F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stopwatchIcon: {
    width: 23,
    height: 23,
    tintColor: '#1E6F9F',
  },
  countdownTextCol: {
    flex: 1,
  },
  countdownTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.navy,
  },
  countdownHighlight: {
    color: '#1E6F9F',
    fontWeight: '800',
  },
  waitingPill: {
    marginTop: 7,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  waitingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1E6F9F',
  },
  waitingPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1A6799',
  },
  countdownDesc: {
    marginTop: 8,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 19.5,
  },
  progressTrack: {
    marginTop: 14,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D5E5F2',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#1A5276',
  },

  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    shadowColor: COLORS.navy,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1.5,
  },

  freelancerTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  avatarContainer: {
    width: 58,
    height: 58,
    position: 'relative',
  },
  avatarImage: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  verifiedBadgeCircle: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#1E5F8A',
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBadgeIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },
  freelancerInfoCol: {
    flex: 1,
  },
  nameNimRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    flexWrap: 'wrap',
  },
  freelancerName: {
    fontSize: 17.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  nimPill: {
    backgroundColor: '#EBF4FB',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
  },
  nimPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
  freelancerMajor: {
    marginTop: 3,
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  dplRow: {
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dplIcon: {
    width: 14,
    height: 14,
    tintColor: '#1E6F9F',
  },
  dplText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A5B85',
  },

  certChatBar: {
    marginTop: 14,
    backgroundColor: '#F3F8FC',
    borderRadius: 13,
    paddingHorizontal: 11,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  certLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flex: 1,
  },
  medalIcon: {
    width: 16,
    height: 16,
    tintColor: '#1E6F9F',
  },
  certText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.navy,
    flex: 1,
  },
  chatPillBtn: {
    backgroundColor: '#E1EFF9',
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chatIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.navyDeep,
  },
  chatBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navyDeep,
  },
  chatCountBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatCountText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.white,
  },

  detailHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  detailLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  folderIcon: {
    width: 15,
    height: 15,
    tintColor: '#1E6F9F',
  },
  detailEyebrow: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1E6F9F',
    letterSpacing: 0.4,
  },
  projectCodePill: {
    backgroundColor: '#EBF4FB',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  projectCodeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E6F9F',
  },
  projectMainTitle: {
    marginTop: 8,
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 25,
  },

  statBoxesRow: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F3F8FC',
    borderRadius: 13,
    padding: 12,
  },
  statBoxLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  statBoxValue: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },
  statBoxLink: {
    marginTop: 3,
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E6F9F',
  },
  escrowSubRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  lockSmallIcon: {
    width: 12,
    height: 12,
    tintColor: '#1E6F9F',
  },

  submittedTimeRow: {
    marginTop: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  historyClockIcon: {
    width: 14,
    height: 14,
    tintColor: '#1E6F9F',
  },
  submittedTimeText: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },

  deliverableHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  figmaSquareBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#163A52',
    alignItems: 'center',
    justifyContent: 'center',
  },
  figmaIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.white,
  },
  deliverableTitleCol: {
    flex: 1,
  },
  deliverableTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  deliverableFileName: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  sizePill: {
    backgroundColor: '#E1EFF9',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  sizePillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1A6799',
  },

  previewContainer: {
    marginTop: 13,
    backgroundColor: '#F3F8FC',
    borderRadius: 14,
    padding: 11,
  },
  previewTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 10,
  },
  previewMetaText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    flex: 1,
  },
  geserBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  geserIcon: {
    width: 13,
    height: 13,
    tintColor: '#1E6F9F',
  },
  geserText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E6F9F',
  },

  artboardsRow: {
    gap: 10,
  },
  artboardCard: {
    width: 185,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    padding: 9,
    borderWidth: 1,
    borderColor: '#E4EEF5',
  },
  artboardThumbBox: {
    height: 135,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#EAF1F6',
    position: 'relative',
  },
  artboardImage: {
    width: '100%',
    height: '100%',
  },
  artboardTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#1B4965',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  artboardTagText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  artboardTitle: {
    marginTop: 8,
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  artboardSub: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  artboardFooterRow: {
    marginTop: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  artboardPrice: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1E6F9F',
  },
  artboardChevron: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E6F9F',
  },
  artboardLink: {
    marginTop: 7,
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E6F9F',
  },

  figmaPrimaryBtn: {
    marginTop: 14,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  figmaPrimaryIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.white,
  },
  figmaPrimaryText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
  },
  downloadSoftBtn: {
    marginTop: 9,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EBF4FB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  downloadSoftIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navyDeep,
  },
  downloadSoftText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },

  notesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  notesIcon: {
    width: 17,
    height: 17,
    tintColor: '#1E6F9F',
  },
  notesTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  notesBubble: {
    marginTop: 11,
    backgroundColor: '#F3F8FC',
    borderRadius: 13,
    padding: 13,
  },
  notesMetaLine: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  notesAuthor: {
    fontWeight: '800',
    color: '#1E6F9F',
  },
  notesBody: {
    marginTop: 7,
    fontSize: 13.5,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  notesBold: {
    fontWeight: '800',
    color: COLORS.navy,
  },
  notesItalic: {
    fontStyle: 'italic',
  },

  bottomActionDock: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 14,
    paddingTop: 11,
    paddingBottom: Platform.OS === 'ios' ? 14 : 12,
  },
  bottomBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  revisionBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EBF4FB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  revisionIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navyDeep,
  },
  revisionBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
  approveBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  approveIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.white,
  },
  approveBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
  },
  mediationFooterLink: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  mediationIcon: {
    width: 14,
    height: 14,
    tintColor: '#1E6F9F',
  },
  mediationLinkText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E6F9F',
  },
});