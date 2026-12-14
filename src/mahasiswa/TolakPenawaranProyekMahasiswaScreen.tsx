import React, { useState } from 'react';
import {
  Alert,
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  StatusBar,
  Modal,
} from 'react-native';
import { profileApi } from '../services/profile.api';

type Props = {
  navigation?: any;
  route?: any;
};

type RejectReasonOption = {
  id: string;
  title: string;
  description: string;
};

const REJECT_REASONS: RejectReasonOption[] = [
  {
    id: 'kapasitas',
    title: 'Kapasitas waktu penuh / sedang fokus tugas akhir & kuliah',
    description:
      'Memprioritaskan SKS semester aktif dan jadwal laboratorium',
  },
  {
    id: 'ruang_lingkup',
    title: 'Ruang lingkup proyek atau durasi tidak sesuai jadwal semester',
    description:
      'Estimasi target 3 minggu bentrok dengan kalender akademik berjalan',
  },
  {
    id: 'anggaran',
    title: 'Anggaran atau kompensasi belum sesuai estimasi pengerjaan',
    description:
      'Kebutuhan fitur IoT & web melampaui alokasi dana proyek',
  },
  {
    id: 'keahlian',
    title: 'Keahlian teknis / stack teknologi di luar fokus saat ini',
    description:
      'Mencari fokus pengerjaan yang selaras dengan riset keahlian spesifik',
  },
  {
    id: 'lainnya',
    title: 'Alasan lainnya',
    description:
      'Pertimbangan lokasi, komitmen personal, atau preferensi teknis lain',
  },
];

export default function TolakPenawaranProyekMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const offer = route?.params?.offer;

  const senderName = offer?.senderName || offer?.company_name || 'Mitra POLAR';
  const organization = offer?.subtitle || offer?.company_name || 'Perusahaan Mitra';
  const budgetText = offer?.metaPillText || 'Penawaran Proyek POLAR';
  const quoteText = offer?.messageQuote || offer?.message || 'Detail penawaran proyek.';

  const [selectedReason, setSelectedReason] = useState<string>('kapasitas');
  const [additionalNote, setAdditionalNote] = useState<string>('');
  const [blockFutureMessages, setBlockFutureMessages] =
    useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState(false);

  const handleConfirmReject = async () => {
    if (submitting) return;
    const offerId = offer?.id_offer || offer?.id;
    const orderId = offer?.id_marketplace_order;
    try {
      setSubmitting(true);
      if (offerId && !isNaN(Number(offerId))) {
        await profileApi.respondStudentOffer(offerId, 'DECLINED');
      } else if (orderId && !isNaN(Number(orderId))) {
        await profileApi.declineStudentOrder(
          orderId,
          additionalNote.trim() || selectedReason,
        );
      }
      setShowSuccessModal(true);
    } catch (err: any) {
      Alert.alert(
        'Gagal Menolak Penawaran',
        err?.message || 'Tidak dapat memproses penolakan.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseModalAndBack = () => {
    setShowSuccessModal(false);
    navigation?.goBack();
  };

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
        <Text style={styles.topHeaderTitle}>Tolak Permintaan</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.shieldBanner}>
          <View style={styles.shieldCircleIcon}>
            <Image
              source={require('../assets/Mahasiswa/tamengceklis.png')}
              style={styles.shieldWhiteAsset}
              resizeMode="contain"
            />
          </View>

          <View style={styles.shieldMetaCol}>
            <View style={styles.shieldTitleRow}>
              <Text style={styles.shieldTitle}>POLAR Career Shield</Text>
              <View style={styles.etikaPill}>
                <Text style={styles.etikaPillText}>Etika Terjaga</Text>
              </View>
            </View>
            <Text style={styles.shieldDesc}>
              Menolak permintaan ini akan membatalkan obrolan dan mengarsipkan
              percakapan. Rekruter akan menerima pemberitahuan penolakan dengan
              sopan atas nama Anda secara otomatis.
            </Text>
          </View>
        </View>

        <View style={styles.senderSummaryCard}>
          <View style={styles.senderTopRow}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircle}>
                <Image
                  source={require('../assets/Mahasiswa/user.png')}
                  style={styles.avatarAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.verifiedGreenBadge}>
                <Image
                  source={require('../assets/Mahasiswa/checkb.png')}
                  style={styles.verifiedCheckAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.senderInfoCol}>
              <View style={styles.senderNameRow}>
                <Text style={styles.senderNameText} numberOfLines={1}>
                  {senderName}
                </Text>
                <View style={styles.mitraBadge}>
                  <Text style={styles.mitraBadgeText}>
                    Mitra Terverifikasi UMKM
                  </Text>
                </View>
              </View>

              <Text style={styles.orgSubText}>{organization}</Text>

              <View style={styles.miniTagBlue}>
                <Image
                  source={require('../assets/Mahasiswa/briefcase.png')}
                  style={styles.miniTagAsset}
                  resizeMode="contain"
                />
                <Text style={styles.miniTagText}>
                  Proyek Freelance • IoT & Landing Page
                </Text>
              </View>

              <View style={styles.miniTagBlue}>
                <Image
                  source={require('../assets/Mahasiswa/wallet.png')}
                  style={styles.miniTagAsset}
                  resizeMode="contain"
                />
                <Text style={styles.miniTagText}>{budgetText}</Text>
              </View>
            </View>
          </View>

          <View style={styles.quoteBox}>
            <View style={styles.quoteLabelRow}>
              <Image
                source={require('../assets/Mahasiswa/mail.png')}
                style={styles.quoteLabelAsset}
                resizeMode="contain"
              />
              <Text style={styles.quoteLabelText}>KUTIPAN PESAN AJAKAN</Text>
            </View>
            <Text style={styles.quoteBodyText}>{quoteText}</Text>
          </View>
        </View>

        <View style={styles.reasonHeaderRow}>
          <Text style={styles.sectionTitle}>Pilih Alasan Penolakan</Text>
          <Text style={styles.requiredLabel}>Wajib diisi</Text>
        </View>
        <Text style={styles.sectionSubDesc}>
          Alasan ini digunakan untuk menyusun draf pesan penolakan yang santun
          dan menjaga relasi industri POLAR.
        </Text>

        <View style={styles.reasonsList}>
          {REJECT_REASONS.map(reason => {
            const isSelected = selectedReason === reason.id;
            return (
              <TouchableOpacity
                key={reason.id}
                style={[
                  styles.reasonCard,
                  isSelected && styles.reasonCardSelected,
                ]}
                activeOpacity={0.82}
                onPress={() => setSelectedReason(reason.id)}>
                <View
                  style={[
                    styles.radioCircle,
                    isSelected && styles.radioCircleSelected,
                  ]}
                />
                <View style={styles.reasonTextCol}>
                  <Text style={styles.reasonTitleText}>{reason.title}</Text>
                  <Text style={styles.reasonDescText}>
                    {reason.description}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.noteHeaderRow}>
          <Text style={styles.sectionTitle}>Pesan Tambahan (Opsional)</Text>
          <Text style={styles.charLimitText}>Maks. 250 karakter</Text>
        </View>

        <View style={styles.noteInputBox}>
          <TextInput
            style={styles.noteTextInput}
            value={additionalNote}
            onChangeText={setAdditionalNote}
            maxLength={250}
            multiline
            placeholder={`Tulis pesan singkat penolakan dengan sopan kepada ${senderName}...`}
            placeholderTextColor="#94A3B8"
          />
        </View>

        <TouchableOpacity
          style={styles.blockOptionCard}
          activeOpacity={0.82}
          onPress={() => setBlockFutureMessages(!blockFutureMessages)}>
          <View
            style={[
              styles.checkboxSquare,
              blockFutureMessages && styles.checkboxSquareChecked,
            ]}>
            {blockFutureMessages && (
              <Image
                source={require('../assets/Mahasiswa/checkb.png')}
                style={styles.checkboxTickAsset}
                resizeMode="contain"
              />
            )}
          </View>

          <View style={styles.blockTextCol}>
            <Text style={styles.blockTitleText}>
              Blokir pesan baru dari pengirim ini di masa depan
            </Text>
            <Text style={styles.blockSubText}>
              Hanya centang jika pesan dirasa tidak relevan, mengganggu, atau
              berindikasi spam.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.confirmRejectBtn}
          activeOpacity={0.85}
          onPress={handleConfirmReject}>
          <View style={styles.xCircleBadge}>
            <Text style={styles.xCircleText}>×</Text>
          </View>
          <Text style={styles.confirmRejectText}>
            Konfirmasi Tolak Tawaran Proyek
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBackBtn}
          activeOpacity={0.8}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.cancelBackText}>← Batal & Kembali</Text>
        </TouchableOpacity>

        <View style={styles.footerEthicsBlock}>
          <View style={styles.footerEthicsRow}>
            <Image
              source={require('../assets/Mahasiswa/tamengceklis.png')}
              style={styles.footerShieldAsset}
              resizeMode="contain"
            />
            <Text style={styles.footerEthicsBold}>
              Etika Terjaga • Kemitraan Mahasiswa POLAR
            </Text>
          </View>
          <Text style={styles.footerEthicsSub}>
            Menjaga relasi baik dengan mitra UMKM & industri serta kepatuhan
            etika profesional kampus.
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
        onRequestClose={handleCloseModalAndBack}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalRedStatusBox}>
              <Text style={styles.modalRedStatusText}>
                berhasil diperbarui!
              </Text>
            </View>

            <TouchableOpacity
              style={styles.modalRedBackBtn}
              activeOpacity={0.85}
              onPress={handleCloseModalAndBack}>
              <Image
                source={require('../assets/Mahasiswa/bkiri.png')}
                style={styles.modalBackAsset}
                resizeMode="contain"
              />
              <Text style={styles.modalRedBackText}>Kembali</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 14,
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

  scrollContent: {
    padding: 16,
    paddingBottom: 34,
  },

  shieldBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E1EEFC',
    borderRadius: 16,
    padding: 14,
    gap: 12,
    marginBottom: 16,
  },
  shieldCircleIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#025E8D',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  shieldWhiteAsset: {
    width: 17,
    height: 17,
    tintColor: '#FFFFFF',
  },
  shieldMetaCol: {
    flex: 1,
  },
  shieldTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 4,
  },
  shieldTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
  },
  etikaPill: {
    backgroundColor: '#D0E6FA',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 8,
  },
  etikaPillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#0369A1',
  },
  shieldDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#1E293B',
    lineHeight: 16.5,
  },

  senderSummaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    marginBottom: 18,
  },
  senderTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 12,
  },
  avatarWrapper: {
    width: 44,
    height: 44,
    position: 'relative',
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarAsset: {
    width: 22,
    height: 22,
    tintColor: '#0A2942',
  },
  verifiedGreenBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#065F46',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  verifiedCheckAsset: {
    width: 8,
    height: 8,
    tintColor: '#FFFFFF',
  },
  senderInfoCol: {
    flex: 1,
  },
  senderNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 2,
  },
  senderNameText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },
  mitraBadge: {
    backgroundColor: '#E8F3FC',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  mitraBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9,
    color: '#0284C7',
  },
  orgSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    marginBottom: 6,
  },
  miniTagBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EDF5FC',
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 7,
    gap: 5,
    marginBottom: 4,
  },
  miniTagAsset: {
    width: 11,
    height: 11,
    tintColor: '#0369A1',
  },
  miniTagText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 9.5,
    color: '#0369A1',
  },

  quoteBox: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 11,
  },
  quoteLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 4,
  },
  quoteLabelAsset: {
    width: 11,
    height: 11,
    tintColor: '#64748B',
  },
  quoteLabelText: {
    fontFamily: 'Inter-Bold',
    fontSize: 9,
    color: '#64748B',
    letterSpacing: 0.4,
  },
  quoteBodyText: {
    fontFamily: 'Inter-Regular',
    fontStyle: 'italic',
    fontSize: 11.5,
    color: '#1E293B',
    lineHeight: 16.5,
  },

  reasonHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0F172A',
  },
  requiredLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
  },
  sectionSubDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    lineHeight: 16,
    marginBottom: 12,
  },

  reasonsList: {
    gap: 10,
    marginBottom: 18,
  },
  reasonCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    gap: 12,
  },
  reasonCardSelected: {
    backgroundColor: '#E3EFFC',
    borderColor: '#C5DDF7',
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#E2EDF7',
    marginTop: 2,
  },
  radioCircleSelected: {
    backgroundColor: '#05263B',
  },
  reasonTextCol: {
    flex: 1,
  },
  reasonTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
    lineHeight: 17,
    marginBottom: 3,
  },
  reasonDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
    lineHeight: 15.5,
  },

  noteHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  charLimitText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
  noteInputBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    minHeight: 88,
    marginBottom: 14,
  },
  noteTextInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#0F172A',
    padding: 0,
    textAlignVertical: 'top',
  },

  blockOptionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    gap: 12,
    marginBottom: 18,
  },
  checkboxSquare: {
    width: 18,
    height: 18,
    borderRadius: 5,
    backgroundColor: '#E2EDF7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxSquareChecked: {
    backgroundColor: '#05263B',
  },
  checkboxTickAsset: {
    width: 10,
    height: 10,
    tintColor: '#FFFFFF',
  },
  blockTextCol: {
    flex: 1,
  },
  blockTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
    color: '#0F172A',
    lineHeight: 16.5,
    marginBottom: 3,
  },
  blockSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#475569',
    lineHeight: 15,
  },

  confirmRejectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#B91C1C',
    borderRadius: 13,
    height: 46,
    gap: 8,
    marginBottom: 10,
  },
  xCircleBadge: {
    width: 17,
    height: 17,
    borderRadius: 8.5,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  xCircleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#FFFFFF',
    lineHeight: 13,
  },
  confirmRejectText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#FFFFFF',
  },

  cancelBackBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DCEAF8',
    borderRadius: 13,
    height: 44,
    marginBottom: 18,
  },
  cancelBackText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#05263B',
  },

  footerEthicsBlock: {
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  footerEthicsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  footerShieldAsset: {
    width: 12,
    height: 12,
    tintColor: '#64748B',
  },
  footerEthicsBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 10,
    color: '#64748B',
  },
  footerEthicsSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 9.5,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 14,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 8,
  },
  modalRedStatusBox: {
    backgroundColor: '#B91C1C',
    borderRadius: 12,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalRedStatusText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#FFFFFF',
  },
  modalRedBackBtn: {
    flexDirection: 'row',
    backgroundColor: '#B91C1C',
    borderRadius: 12,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  modalBackAsset: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
  },
  modalRedBackText: {
    fontFamily: 'Inter-Bold',
    fontSize: 15,
    color: '#FFFFFF',
  },
});