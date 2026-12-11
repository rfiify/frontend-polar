import React, { useMemo, useState } from 'react';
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
import {
  errorCodes,
  isErrorWithCode,
  keepLocalCopy,
  pick,
  types,
} from '@react-native-documents/picker';
import { klienService } from './klienService';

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
  upload: require('../assets/klien/tawarkanProyek/upload.png'),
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
  type?: string;
};

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const formatDateDDMMYYYY = (date: Date): string => {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

const getDaysInMonth = (year: number, monthIndex: number): number => {
  return new Date(year, monthIndex + 1, 0).getDate();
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
  const talents = klienService.getTalents() || [];
  const talentId = route?.params?.talentId;
  const talent = talents.find(item => item.id === talentId) ||
    talents[0] || {
      id: '1',
      name: 'Bagus Pratama',
      major: 'D4 Teknologi Rekayasa Perangkat Lunak',
      semester: 7,
      rating: 4.9,
    };
  const talentIndex = talents.findIndex(item => item.id === talent.id);

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const defaultDeadlineDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 14);
    return d;
  }, [today]);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web & Mobile Development');
  const [deadlineDate, setDeadlineDate] = useState<Date | null>(null);
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState<AttachedFile | null>(null);

  const [calendarModalVisible, setCalendarModalVisible] = useState(false);
  const [draftDate, setDraftDate] = useState<Date>(defaultDeadlineDate);

  const reviewCount = (talent as any).reviewCount || 18;
  const semesterBadge = `Smt ${talent.semester || 7} Polinela`;

  const syncDraftDate = (nextYear: number, nextMonth: number, nextDay: number) => {
    const maxDay = getDaysInMonth(nextYear, nextMonth);
    const safeDay = Math.min(nextDay, maxDay);
    const candidate = new Date(nextYear, nextMonth, safeDay);
    setDraftDate(candidate < today ? today : candidate);
  };

  const handleOpenCalendar = async () => {
    const initial = deadlineDate || defaultDeadlineDate;
    setDraftDate(initial < today ? today : initial);

    try {
      const dtMod: any = await import('@react-native-community/datetimepicker');
      const DateTimePickerAndroid =
        dtMod?.DateTimePickerAndroid || dtMod?.default?.DateTimePickerAndroid;

      if (Platform.OS === 'android' && DateTimePickerAndroid?.open) {
        DateTimePickerAndroid.open({
          value: initial < today ? today : initial,
          mode: 'date',
          minimumDate: today,
          onChange: (event: any, selected?: Date) => {
            if (event?.type === 'set' && selected) {
              setDeadlineDate(selected);
            }
          },
        });
        return;
      }
    } catch {
      // Pakai modal kalender bawaan jika @react-native-community/datetimepicker belum terpasang
    }

    setCalendarModalVisible(true);
  };

  const handleConfirmModalDate = () => {
    setDeadlineDate(draftDate < today ? today : draftDate);
    setCalendarModalVisible(false);
  };

  const handleQuickAddDays = (days: number) => {
    const base = new Date(today);
    base.setDate(base.getDate() + days);
    setDraftDate(base);
  };

  const handlePickDocument = async () => {
    try {
      const [res] = await pick({
        type: [types.pdf, types.images, types.zip],
        allowMultiSelection: false,
        mode: 'import',
      });

      if (res) {
        if (res.size && res.size > 15 * 1024 * 1024) {
          Alert.alert('Ukuran Terlalu Besar', 'Maksimal ukuran file adalah 15MB.');
          return;
        }

        const pickedName = res.name || 'Dokumen_Lampiran.pdf';
        let finalUri = res.uri;

        if (res.uri) {
          try {
            const [copied] = await keepLocalCopy({
              files: [{ uri: res.uri, fileName: pickedName }],
              destination: 'cachesDirectory',
            });
            if (copied?.localUri) {
              finalUri = copied.localUri;
            }
          } catch {
            // Gunakan res.uri jika penyalinan lokal gagal
          }
        }

        setAttachment({
          name: pickedName,
          sizeText: formatFileSize(res.size),
          typeLabel: getFileTypeLabel(pickedName),
          uri: finalUri,
          type: res.type || undefined,
        });
      }
    } catch (err) {
      if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
        return;
      }
      Alert.alert(
        'Gagal Memilih File',
        'Pastikan izin penyimpanan aktif di emulator.',
      );
    }
  };

  const submit = () => {
    if (!title.trim() || !deadlineDate || !description.trim()) {
      Alert.alert(
        'Form belum lengkap',
        'Judul proyek, target tenggat waktu, dan deskripsi kebutuhan wajib diisi.',
      );
      return;
    }

    const formattedDeadline = formatDateDDMMYYYY(deadlineDate);
    navigation.navigate('PenawaranBerhasil', {
      talentId: talent.id,
      projectTitle: title.trim(),
      budget: 'Rp 4.500.000',
      deadline: formattedDeadline,
      deadlineIso: deadlineDate.toISOString(),
      description: description.trim(),
      attachment,
      attachmentName: attachment?.name || '',
    });
  };

  const handleToggleCategory = () => {
    setCategory(prev =>
      prev === 'Web & Mobile Development'
        ? 'Desain & UI/UX'
        : 'Web & Mobile Development',
    );
  };

  const draftYear = draftDate.getFullYear();
  const draftMonth = draftDate.getMonth();
  const draftDay = draftDate.getDate();
  const daysInDraftMonth = getDaysInMonth(draftYear, draftMonth);
  const yearOptions = [today.getFullYear(), today.getFullYear() + 1];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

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
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileCard}>
          <View style={styles.profileTopRow}>
            <View style={styles.avatarWrapper}>
              <Image
                source={avatars[talentIndex >= 0 ? talentIndex : 0]}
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
                <Text style={styles.ratingScore}>{talent.rating}</Text>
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
              <Text style={styles.achievementText}>Juara 2 KMIPN</Text>
            </View>

            <View style={styles.achievementPill}>
              <Image
                source={ICONS.code}
                style={styles.achievementIcon}
                resizeMode="contain"
              />
              <Text style={styles.achievementText}>
                Frontend & Mobile Specialist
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
              placeholder="Contoh: Pembuatan Fitur Checkout & Integrasi Midtrans..."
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

          <TouchableOpacity
            style={styles.dateInputBox}
            activeOpacity={0.8}
            onPress={handleOpenCalendar}>
            <Text
              style={[
                styles.datePickerText,
                !deadlineDate && styles.datePlaceholderText,
              ]}>
              {deadlineDate
                ? formatDateDDMMYYYY(deadlineDate)
                : 'Pilih tanggal di kalender'}
            </Text>
            <Image
              source={ICONS.calendar}
              style={styles.calendarIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.helperCaption}>
            Ketuk untuk memilih tanggal tenggat pengerjaan proyek.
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
              placeholder="Tuliskan detail kebutuhan, alur fitur, atau ekspektasi hasil..."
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
              <View style={styles.uploadIconCircle}>
                <Image
                  source={ICONS.upload}
                  style={styles.uploadIconImg}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.uploadEmptyText}>
                Ketuk untuk Unggah Lampiran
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

      {/* Modal Kalender Tanggal */}
      <Modal
        visible={calendarModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCalendarModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.calendarModalCard}>
            <Text style={styles.modalTitle}>Pilih Target Tenggat Waktu</Text>
            <Text style={styles.modalSelectedPreview}>
              {`${draftDay} ${MONTH_NAMES[draftMonth]} ${draftYear} (${formatDateDDMMYYYY(draftDate)})`}
            </Text>

            <View style={styles.quickDaysRow}>
              {[7, 14, 30].map(days => (
                <TouchableOpacity
                  key={days}
                  style={styles.quickDayChip}
                  activeOpacity={0.8}
                  onPress={() => handleQuickAddDays(days)}>
                  <Text style={styles.quickDayChipText}>+{days} Hari</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.pickerSubLabel}>Bulan</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalChipsRow}>
              {MONTH_NAMES.map((mName, idx) => {
                const active = idx === draftMonth;
                return (
                  <TouchableOpacity
                    key={mName}
                    activeOpacity={0.8}
                    onPress={() => syncDraftDate(draftYear, idx, draftDay)}
                    style={[
                      styles.choiceChip,
                      active && styles.choiceChipActive,
                    ]}>
                    <Text
                      style={[
                        styles.choiceChipText,
                        active && styles.choiceChipTextActive,
                      ]}>
                      {mName}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={styles.pickerSubLabel}>Tanggal</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalChipsRow}>
              {Array.from({ length: daysInDraftMonth }, (_, i) => i + 1).map(
                dayNum => {
                  const candidate = new Date(draftYear, draftMonth, dayNum);
                  const disabled = candidate < today;
                  const active = dayNum === draftDay;
                  return (
                    <TouchableOpacity
                      key={dayNum}
                      disabled={disabled}
                      activeOpacity={0.8}
                      onPress={() => syncDraftDate(draftYear, draftMonth, dayNum)}
                      style={[
                        styles.dayChip,
                        active && styles.choiceChipActive,
                        disabled && styles.dayChipDisabled,
                      ]}>
                      <Text
                        style={[
                          styles.choiceChipText,
                          active && styles.choiceChipTextActive,
                          disabled && styles.dayChipTextDisabled,
                        ]}>
                        {String(dayNum).padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  );
                },
              )}
            </ScrollView>

            <Text style={styles.pickerSubLabel}>Tahun</Text>
            <View style={styles.horizontalChipsRow}>
              {yearOptions.map(yr => {
                const active = yr === draftYear;
                return (
                  <TouchableOpacity
                    key={yr}
                    activeOpacity={0.8}
                    onPress={() => syncDraftDate(yr, draftMonth, draftDay)}
                    style={[
                      styles.choiceChip,
                      active && styles.choiceChipActive,
                    ]}>
                    <Text
                      style={[
                        styles.choiceChipText,
                        active && styles.choiceChipTextActive,
                      ]}>
                      {yr}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.modalActionsRow}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                activeOpacity={0.8}
                onPress={() => setCalendarModalVisible(false)}>
                <Text style={styles.modalCancelText}>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalConfirmBtn}
                activeOpacity={0.85}
                onPress={handleConfirmModalDate}>
                <Text style={styles.modalConfirmText}>Pakai Tanggal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 16 : 18,
    paddingBottom: 16,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EBF2F8',
    gap: 12,
  },
  headerBackBtn: {
    padding: 5,
  },
  headerBackIcon: {
    width: 20,
    height: 20,
    tintColor: '#0A2942',
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0A2942',
  },

  scrollView: {
    flex: 1,
    backgroundColor: '#FAFCFF',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 24,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 17,
    marginBottom: 14,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  avatarWrapper: {
    width: 62,
    height: 62,
    position: 'relative',
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#E7F0F6',
  },
  verifiedBadgeCircle: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  verifiedBadgeIcon: {
    width: 12,
    height: 12,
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
    marginBottom: 4,
  },
  talentName: {
    fontSize: 17.5,
    fontWeight: '800',
    color: '#0F172A',
    flexShrink: 1,
  },
  semesterPill: {
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 11,
  },
  semesterPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },
  talentMajor: {
    fontSize: 12.5,
    color: '#64748B',
    marginBottom: 5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  starIcon: {
    width: 14,
    height: 14,
    tintColor: '#F59E0B',
  },
  ratingScore: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  reviewCountText: {
    fontSize: 12.5,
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
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 13,
    gap: 6,
  },
  achievementIcon: {
    width: 13,
    height: 13,
    tintColor: '#2B6CB0',
  },
  achievementText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2B6CB0',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 17,
    marginBottom: 14,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  fieldLabel: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  fieldLabelNoMargin: {
    fontSize: 14.5,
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
    marginBottom: 10,
  },
  wordLimitText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },

  softInputBox: {
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    justifyContent: 'center',
  },
  singleLineInput: {
    fontSize: 13.5,
    color: '#1E293B',
    padding: 0,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  categoryLabel: {
    fontSize: 12.5,
    color: '#475569',
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 13,
    gap: 6,
  },
  categoryIcon: {
    width: 13,
    height: 13,
    tintColor: '#0A2942',
  },
  categoryPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0A2942',
  },

  dateInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
  },
  datePickerText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  datePlaceholderText: {
    fontWeight: '400',
    color: '#94A3B8',
  },
  calendarIcon: {
    width: 18,
    height: 18,
    tintColor: '#2B6CB0',
  },
  helperCaption: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 9,
  },

  softTextAreaBox: {
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    padding: 14,
    minHeight: 124,
  },
  textAreaInput: {
    fontSize: 13.5,
    color: '#1E293B',
    lineHeight: 20,
    padding: 0,
    minHeight: 96,
  },

  attachmentBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3FC',
    borderRadius: 15,
    padding: 12,
    gap: 11,
  },
  pdfSquareBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FADBD8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdfSquareIcon: {
    width: 20,
    height: 20,
    tintColor: '#B91C1C',
  },
  attachmentMetaCol: {
    flex: 1,
  },
  attachmentFileName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 2,
  },
  attachmentFileSub: {
    fontSize: 11.5,
    color: '#64748B',
  },
  replaceFileText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2B6CB0',
    paddingHorizontal: 5,
  },
  deleteFileBtn: {
    padding: 5,
  },
  trashIcon: {
    width: 17,
    height: 17,
    tintColor: '#B91C1C',
  },
  uploadEmptyBox: {
    minHeight: 84,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#93C5FD',
    backgroundColor: '#F4F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  uploadIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIconImg: {
    width: 18,
    height: 18,
    tintColor: '#2B6CB0',
  },
  uploadEmptyText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2B6CB0',
  },

  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E3EFFC',
    borderRadius: 18,
    padding: 15,
    gap: 11,
    marginTop: 2,
  },
  noticeClockIcon: {
    width: 20,
    height: 20,
    tintColor: '#2B6CB0',
    marginTop: 2,
  },
  noticeTextCol: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2B6CB0',
    marginBottom: 4,
  },
  noticeBody: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
  },

  bottomActionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 11,
  },
  chatFirstBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DCEBFA',
    height: 50,
    paddingHorizontal: 17,
    borderRadius: 14,
    gap: 7,
  },
  chatFirstIcon: {
    width: 16,
    height: 16,
    tintColor: '#0A2942',
  },
  chatFirstText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0A2942',
  },
  sendOfferBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    height: 50,
    borderRadius: 14,
    gap: 8,
  },
  sendOfferText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  sendOfferIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  calendarModalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
  },
  modalTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0A2942',
  },
  modalSelectedPreview: {
    marginTop: 4,
    fontSize: 13.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },
  quickDaysRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  quickDayChip: {
    backgroundColor: '#EAF3FC',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
  },
  quickDayChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2B6CB0',
  },
  pickerSubLabel: {
    marginTop: 12,
    marginBottom: 6,
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  horizontalChipsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  choiceChip: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 11,
  },
  dayChip: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  choiceChipActive: {
    backgroundColor: '#0A2942',
  },
  dayChipDisabled: {
    backgroundColor: '#F8FAFC',
    opacity: 0.45,
  },
  choiceChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#334155',
  },
  choiceChipTextActive: {
    color: '#FFFFFF',
  },
  dayChipTextDisabled: {
    color: '#94A3B8',
  },
  modalActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  modalCancelBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EAF3FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0A2942',
  },
  modalConfirmBtn: {
    flex: 1.4,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#0A2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalConfirmText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});