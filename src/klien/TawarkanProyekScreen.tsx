import {
  errorCodes,
  isErrorWithCode,
  pick,
  types,
} from '@react-native-documents/picker';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Modal,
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
import { gigsApi } from '../services/gigs.api';
import { ordersApi } from '../services/orders.api';

const avatars: ImageSourcePropType[] = [
  require('../assets/kandidat/bagusPratama.png'),
  require('../assets/kandidat/nandaPutriLestari.png'),
  require('../assets/kandidat/dimasAryaSaputra.png'),
  require('../assets/kandidat/sitiRahmawati.png'),
];

const ICONS = {
  back: require('../assets/klien/tawarkanProyek/arrow-left.png'),
  verifiedDark: require('../assets/klien/tawarkanProyek/verified-dark.png'),
  star: require('../assets/klien/tawarkanProyek/star.png'),
  medal: require('../assets/klien/tawarkanProyek/medal.png'),
  code: require('../assets/klien/tawarkanProyek/code.png'),
  categoryChip: require('../assets/klien/tawarkanProyek/category-chip.png'),
  calendar: require('../assets/klien/tawarkanProyek/calendar.png'),
  pdfFile: require('../assets/klien/tawarkanProyek/pdf-file.png'),
  trash: require('../assets/klien/tawarkanProyek/trash.png'),
  clock: require('../assets/klien/tawarkanProyek/clock.png'),
  chat: require('../assets/klien/tawarkanProyek/chat.png'),
  send: require('../assets/klien/tawarkanProyek/send.png'),
};

type AttachedFile = {
  name: string;
  sizeText: string;
  typeLabel: string;
  uri?: string;
};

const formatFileSize = (bytes?: number | null): string => {
  if (!bytes || bytes <= 0) return '1.2 MB';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = Math.max(1, Math.round(bytes / 1024));
  return `${kb} KB`;
};

const getFileTypeLabel = (fileName: string): string => {
  const ext = fileName.split('.').pop()?.toUpperCase();
  if (ext === 'PDF') return 'PDF Document';
  if (ext === 'PNG' || ext === 'JPG' || ext === 'JPEG') return `${ext} Image`;
  if (ext === 'ZIP') return 'ZIP Archive';
  return 'Document';
};

export default function TawarkanProyekScreen({ navigation, route }: any) {
  const talentId = route?.params?.talentId;
  const gigId = route?.params?.gigId;
  const [talent, setTalent] = useState<any>({
    id: talentId,
    name: 'Memuat mahasiswa...',
    major: 'Memuat profil...',
    average_rating: 0,
  });
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web & Mobile Development');
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState<AttachedFile | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const formatYmd = (daysFromNow: number) => {
    const d = new Date(Date.now() + daysFromNow * 86400000);
    return d.toISOString().slice(0, 10);
  };

  const normalizeDeadlineForApi = (raw: string): string => {
    const trimmed = raw.trim();
    const dmy = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed);
    if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
    return trimmed;
  };

  useEffect(() => {
    const serviceLookupId = gigId || talentId;
    if (!serviceLookupId) return;
    gigsApi.detail(serviceLookupId)
      .then((response: any) => {
        const d = response?.data ?? response;
        if (d) {
          setTalent({
            ...d,
            id: d.id_service ?? d.id ?? serviceLookupId,
            name: d.student_name || d.title || d.name || 'Mahasiswa POLAR',
            major: d.student_major || d.category || 'Jasa Mahasiswa POLAR',
            average_rating: Number(d.average_rating || 0),
            total_reviews: Number(d.total_reviews || 0),
          });
          if (d.title) setTitle(String(d.title));
          if (d.category) setCategory(String(d.category));
        }
      })
      .catch(() => {
        setTalent((prev: any) => ({
          ...prev,
          name: 'Talenta POLAR',
          major: 'Layanan Mahasiswa',
        }));
      });
  }, [talentId, gigId]);

  const reviewCount = Number(talent.total_reviews || 0);
  const semesterBadge = talent.major || talent.title || 'Profil mahasiswa belum lengkap';

  const handlePickDocument = async () => {
    try {
      const [res] = await pick({
        type: [types.pdf, types.images, types.zip],
      });

      if (res) {
        if (res.size && res.size > 15 * 1024 * 1024) {
          Alert.alert('Ukuran Terlalu Besar', 'Maksimal ukuran file adalah 15MB.');
          return;
        }

        const pickedName = res.name || 'Dokumen_Lampiran.pdf';
        setAttachment({
          name: pickedName,
          sizeText: formatFileSize(res.size),
          typeLabel: getFileTypeLabel(pickedName),
          uri: res.uri,
        });
      }
    } catch (err) {
      if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
        return;
      }
      Alert.alert('Gagal Memilih File', 'Pastikan izin penyimpanan aktif di emulator.');
    }
  };

  const submit = async () => {
    if (!title.trim() || !deadline.trim() || !description.trim()) {
      Alert.alert(
        'Form belum lengkap',
        'Judul proyek, target tenggat waktu, dan deskripsi kebutuhan wajib diisi.',
      );
      return;
    }

    const firstGig = (talent.gigs || []).find((gig: any) => String(gig.status || 'active').toLowerCase() === 'active') || (talent.gigs || [])[0];
    const selectedGigId = Number(gigId || firstGig?.id_service || firstGig?.id || talentId);
    if (!selectedGigId) {
      Alert.alert('Jasa Belum Tersedia', 'Mahasiswa ini belum memiliki jasa aktif untuk ditawarkan pesanan.');
      return;
    }

    try {
      const normalizedDeadline = normalizeDeadlineForApi(deadline);
      const briefText = `${title.trim()}\nKategori: ${category}\nTenggat: ${normalizedDeadline}\n\n${description.trim()}`;
      const response: any = await ordersApi.create({
        service_id: selectedGigId,
        gig_id: selectedGigId,
        brief: briefText,
        requirements: briefText,
        deadline: normalizedDeadline,
      });
      const orderData = response?.data ?? response;
      const budget = orderData?.amount || orderData?.total_price || firstGig?.price;
      navigation.navigate('PenawaranBerhasil', {
        talentId: talent.id ?? talentId,
        gigId: selectedGigId,
        talentName: talent.name,
        talentMajor: talent.major,
        rating: talent.average_rating,
        completedProjects: talent.total_reviews,
        projectTitle: title.trim(),
        budget: budget ? `Rp ${Number(budget).toLocaleString('id-ID')}` : '-',
        deadline: deadline.trim(),
        attachmentName: attachment?.name || '',
        orderId: orderData?.id_marketplace_order ?? orderData?.id,
      });
    } catch (error: any) {
      Alert.alert('Gagal Membuat Pesanan', error?.message || 'Tidak dapat terhubung ke backend.');
    }
  };

  const handleToggleCategory = () => {
    setCategory(prev =>
      prev === 'Web & Mobile Development'
        ? 'Desain & UI/UX'
        : 'Web & Mobile Development',
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBackBtn}
          activeOpacity={0.75}
          onPress={() => navigation.goBack()}>
          <Image
            source={ICONS.back}
            style={styles.headerBackIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tawari Proyek</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileCard}>
          <View style={styles.profileTopRow}>
            <View style={styles.avatarWrapper}>
              <Image
                source={talent.profile_photo ? { uri: talent.profile_photo } : avatars[0]}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.verifiedBadgeCircle}>
                <Image
                  source={ICONS.verifiedDark}
                  style={styles.verifiedBadgeIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.profileInfoCol}>
              <View style={styles.nameBadgeRow}>
                <Text style={styles.talentName} numberOfLines={1}>
                  {talent.name}
                </Text>
                <View style={styles.semesterPill}>
                  <Text style={styles.semesterPillText}>{semesterBadge}</Text>
                </View>
              </View>

              <Text style={styles.talentMajor} numberOfLines={1}>
                {talent.major || 'D4 Teknologi Rekayasa Perangkat Lunak'}
              </Text>

              <View style={styles.ratingRow}>
                <Image
                  source={ICONS.star}
                  style={styles.starIcon}
                  resizeMode="contain"
                />
                <Text style={styles.ratingScore}>{Number(talent.average_rating || 0).toFixed(1)}</Text>
                <Text style={styles.reviewCountText}>
                  ({reviewCount} ulasan terverifikasi)
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.achievementRow}>
            <View style={styles.achievementPill}>
              <Image
                source={ICONS.medal}
                style={styles.achievementIcon}
                resizeMode="contain"
              />
              <Text style={styles.achievementText}>
                {talent.category || 'Jasa Digital'}
              </Text>
            </View>

            <View style={styles.achievementPill}>
              <Image
                source={ICONS.code}
                style={styles.achievementIcon}
                resizeMode="contain"
              />
              <Text style={styles.achievementText}>
                {talent.price
                  ? `Rp ${Number(talent.price).toLocaleString('id-ID')}`
                  : 'Terverifikasi POLAR'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.fieldLabel}>
            Judul Proyek / Fitur Target <Text style={styles.requiredStar}>*</Text>
          </Text>

          <View style={styles.softInputBox}>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Masukkan judul proyek..."
              placeholderTextColor="#94A3B8"
              style={styles.singleLineInput}
            />
          </View>

          <View style={styles.categoryRow}>
            <Text style={styles.categoryLabel}>Kategori:</Text>
            <TouchableOpacity
              style={styles.categoryPill}
              activeOpacity={0.8}
              onPress={handleToggleCategory}>
              <Image
                source={ICONS.categoryChip}
                style={styles.categoryIcon}
                resizeMode="contain"
              />
              <Text style={styles.categoryPillText}>{category}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.fieldLabel}>
            Target Tenggat Waktu (Deadline){' '}
            <Text style={styles.requiredStar}>*</Text>
          </Text>

          <View style={styles.dateInputBox}>
            <TextInput
              value={deadline}
              onChangeText={setDeadline}
              placeholder="YYYY-MM-DD (atau klik kalender)"
              placeholderTextColor="#94A3B8"
              style={styles.dateTextInput}
            />
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setShowDatePicker(true)}
              style={{ padding: 4 }}>
              <Image
                source={ICONS.calendar}
                style={styles.calendarIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          <Modal
            visible={showDatePicker}
            transparent
            animationType="fade"
            onRequestClose={() => setShowDatePicker(false)}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setShowDatePicker(false)}
              style={{
                flex: 1,
                backgroundColor: 'rgba(10,41,66,0.45)',
                justifyContent: 'center',
                padding: 24,
              }}>
              <View
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 16,
                  padding: 18,
                  gap: 10,
                }}>
                <Text style={{ fontSize: 16, fontWeight: '800', color: '#0A2942' }}>
                  Pilih Tenggat Waktu
                </Text>
                {[
                  { label: '3 Hari dari sekarang', days: 3 },
                  { label: '7 Hari (1 Minggu)', days: 7 },
                  { label: '14 Hari (2 Minggu)', days: 14 },
                  { label: '30 Hari (1 Bulan)', days: 30 },
                ].map(opt => {
                  const val = formatYmd(opt.days);
                  return (
                    <TouchableOpacity
                      key={opt.days}
                      onPress={() => {
                        setDeadline(val);
                        setShowDatePicker(false);
                      }}
                      style={{
                        paddingVertical: 12,
                        paddingHorizontal: 14,
                        borderRadius: 10,
                        backgroundColor: '#EEF5FB',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <Text style={{ color: '#0A2942', fontWeight: '700' }}>
                        {opt.label}
                      </Text>
                      <Text style={{ color: '#1E6E9E', fontWeight: '700' }}>
                        {val}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
                <TouchableOpacity
                  onPress={() => setShowDatePicker(false)}
                  style={{ alignItems: 'center', paddingTop: 6 }}>
                  <Text style={{ color: '#64748B', fontWeight: '600' }}>Tutup</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </Modal>

          <Text style={styles.helperCaption}>
            Estimasi durasi: ~2 minggu kerja aktif.
          </Text>
        </View>

        <View style={styles.formCard}>
          <View style={styles.labelHeaderRow}>
            <Text style={styles.fieldLabelNoMargin}>
              Deskripsi Kebutuhan & Brief{' '}
              <Text style={styles.requiredStar}>*</Text>
            </Text>
            <Text style={styles.wordLimitText}>Maks. 1.000 kata</Text>
          </View>

          <View style={styles.softTextAreaBox}>
            <TextInput
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
              placeholder="Tuliskan deskripsi kebutuhan & brief proyek..."
              placeholderTextColor="#94A3B8"
              style={styles.textAreaInput}
            />
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.fieldLabel}>Lampiran Tambahan</Text>

          {attachment ? (
            <View style={styles.attachmentBox}>
              <View style={styles.pdfSquareBadge}>
                <Image
                  source={ICONS.pdfFile}
                  style={styles.pdfSquareIcon}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.attachmentMetaCol}>
                <Text style={styles.attachmentFileName} numberOfLines={1}>
                  {attachment.name}
                </Text>
                <Text style={styles.attachmentFileSub}>
                  {attachment.sizeText} • {attachment.typeLabel}
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handlePickDocument}>
                <Text style={styles.replaceFileText}>Ganti</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteFileBtn}
                activeOpacity={0.75}
                onPress={() => setAttachment(null)}>
                <Image
                  source={ICONS.trash}
                  style={styles.trashIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uploadEmptyBox}
              activeOpacity={0.8}
              onPress={handlePickDocument}>
              <Text style={styles.uploadEmptyText}>
                + Unggah Dokumen Lampiran
              </Text>
            </TouchableOpacity>
          )}

          <Text style={styles.helperCaption}>
            Mendukung format PDF, PNG, JPG, ZIP hingga 15MB.
          </Text>
        </View>

        <View style={styles.noticeBanner}>
          <Image
            source={ICONS.clock}
            style={styles.noticeClockIcon}
            resizeMode="contain"
          />
          <View style={styles.noticeTextCol}>
            <Text style={styles.noticeTitle}>Batas Waktu Respons: 48 Jam</Text>
            <Text style={styles.noticeBody}>
              {talent.name} memiliki waktu 48 jam untuk menerima penawaran ini
              atau mengajukan penyesuaian milestone sebelum penawaran kadaluwarsa
              secara otomatis.
            </Text>
          </View>
        </View>

        <View style={{ height: 18 }} />
      </ScrollView>

      <View style={styles.bottomActionBar}>
        <TouchableOpacity
          style={styles.chatFirstBtn}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate('KlienChat', { talentId: talent.id })
          }>
          <Image
            source={ICONS.chat}
            style={styles.chatFirstIcon}
            resizeMode="contain"
          />
          <Text style={styles.chatFirstText}>Chat Dulu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.sendOfferBtn}
          activeOpacity={0.88}
          onPress={submit}>
          <Text style={styles.sendOfferText}>Kirim Penawaran Resmi</Text>
          <Image
            source={ICONS.send}
            style={styles.sendOfferIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F8FC',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 14 : 16,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EBF2F8',
    gap: 12,
  },
  headerBackBtn: {
    padding: 4,
  },
  headerBackIcon: {
    width: 18,
    height: 18,
    tintColor: '#0A2942',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0A2942',
  },

  scrollView: {
    flex: 1,
    backgroundColor: '#FAFCFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 20,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 14,
    marginBottom: 12,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  avatarWrapper: {
    width: 56,
    height: 56,
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E7F0F6',
  },
  verifiedBadgeCircle: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  verifiedBadgeIcon: {
    width: 11,
    height: 11,
    tintColor: '#FFFFFF',
  },
  profileInfoCol: {
    flex: 1,
  },
  nameBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 3,
  },
  talentName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    flexShrink: 1,
  },
  semesterPill: {
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 10,
  },
  semesterPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },
  talentMajor: {
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  starIcon: {
    width: 12,
    height: 12,
    tintColor: '#F59E0B',
  },
  ratingScore: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0F172A',
  },
  reviewCountText: {
    fontSize: 11.5,
    color: '#64748B',
  },

  achievementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  achievementPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F2FC',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 5,
  },
  achievementIcon: {
    width: 12,
    height: 12,
    tintColor: '#2B6CB0',
  },
  achievementText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 14,
    marginBottom: 12,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 9,
  },
  fieldLabelNoMargin: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },
  requiredStar: {
    color: '#DC2626',
  },
  labelHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  wordLimitText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#475569',
  },

  softInputBox: {
    backgroundColor: '#EAF3FC',
    borderRadius: 12,
    paddingHorizontal: 13,
    height: 46,
    justifyContent: 'center',
  },
  singleLineInput: {
    fontSize: 12.5,
    color: '#1E293B',
    padding: 0,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 11,
  },
  categoryLabel: {
    fontSize: 11.5,
    color: '#475569',
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 6,
  },
  categoryIcon: {
    width: 12,
    height: 12,
    tintColor: '#0A2942',
  },
  categoryPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0A2942',
  },

  dateInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EAF3FC',
    borderRadius: 12,
    paddingHorizontal: 13,
    height: 46,
  },
  dateTextInput: {
    flex: 1,
    fontSize: 13,
    color: '#1E293B',
    padding: 0,
  },
  calendarIcon: {
    width: 16,
    height: 16,
    tintColor: '#2B6CB0',
  },
  helperCaption: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 8,
  },

  softTextAreaBox: {
    backgroundColor: '#EAF3FC',
    borderRadius: 12,
    padding: 13,
    minHeight: 110,
  },
  textAreaInput: {
    fontSize: 12.5,
    color: '#1E293B',
    lineHeight: 18,
    padding: 0,
    minHeight: 84,
  },

  attachmentBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    padding: 10,
    gap: 10,
  },
  pdfSquareBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FADBD8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdfSquareIcon: {
    width: 18,
    height: 18,
    tintColor: '#B91C1C',
  },
  attachmentMetaCol: {
    flex: 1,
  },
  attachmentFileName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  attachmentFileSub: {
    fontSize: 10.5,
    color: '#64748B',
  },
  replaceFileText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2B6CB0',
    paddingHorizontal: 4,
  },
  deleteFileBtn: {
    padding: 4,
  },
  trashIcon: {
    width: 16,
    height: 16,
    tintColor: '#B91C1C',
  },
  uploadEmptyBox: {
    height: 54,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#93C5FD',
    backgroundColor: '#F4F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadEmptyText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2B6CB0',
  },

  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E3EFFC',
    borderRadius: 14,
    padding: 13,
    gap: 10,
    marginTop: 2,
  },
  noticeClockIcon: {
    width: 18,
    height: 18,
    tintColor: '#2B6CB0',
    marginTop: 2,
  },
  noticeTextCol: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#2B6CB0',
    marginBottom: 3,
  },
  noticeBody: {
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16.5,
  },

  bottomActionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 10,
  },
  chatFirstBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DCEBFA',
    height: 46,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 7,
  },
  chatFirstIcon: {
    width: 15,
    height: 15,
    tintColor: '#0A2942',
  },
  chatFirstText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0A2942',
  },
  sendOfferBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    height: 46,
    borderRadius: 12,
    gap: 8,
  },
  sendOfferText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  sendOfferIcon: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
});