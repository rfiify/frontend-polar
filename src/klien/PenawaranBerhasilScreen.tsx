import React, { useEffect, useState } from 'react';
import {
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
import { gigsApi } from '../services/gigs.api';

const avatars: ImageSourcePropType[] = [
  require('../assets/kandidat/bagusPratama.png'),
  require('../assets/kandidat/nandaPutriLestari.png'),
  require('../assets/kandidat/dimasAryaSaputra.png'),
  require('../assets/kandidat/sitiRahmawati.png'),
];

const ICONS = {
  back: require('../assets/klien/penawaranBerhasil/arrow-left.png'),
  checkStar: require('../assets/klien/penawaranBerhasil/check-star.png'),
  shield: require('../assets/klien/penawaranBerhasil/shield.png'),
  verifiedBlue: require('../assets/klien/penawaranBerhasil/verified-blue.png'),
  starOutline: require('../assets/klien/penawaranBerhasil/star-outline.png'),
  agreementDoc: require('../assets/klien/penawaranBerhasil/agreement-doc.png'),
  calendar: require('../assets/klien/penawaranBerhasil/calendar.png'),
  paperclip: require('../assets/klien/penawaranBerhasil/paperclip.png'),
  fileDoc: require('../assets/klien/penawaranBerhasil/file-doc.png'),
  shieldCheck: require('../assets/klien/penawaranBerhasil/shield-check.png'),
  escrowMoney: require('../assets/klien/penawaranBerhasil/escrow-money.png'),
  hourglass: require('../assets/klien/penawaranBerhasil/hourglass.png'),
};

export default function PenawaranBerhasilScreen({ navigation, route }: any) {
  const talentId = route?.params?.talentId || route?.params?.gigId;
  const [talent, setTalent] = useState<any>({
    id: String(talentId || '1'),
    name: route?.params?.talentName || route?.params?.freelancerName || 'Mahasiswa POLAR',
    major: route?.params?.talentMajor || 'Talenta POLAR',
    semester: route?.params?.semester || '-',
    rating: Number(route?.params?.rating || 0),
    completedProjects: Number(route?.params?.completedProjects || 0),
  });
  const talentIndex = 0;

  useEffect(() => {
    let mounted = true;
    if (!talentId) return;
    gigsApi
      .detail(talentId)
      .then((res: any) => {
        if (!mounted) return;
        const item = res?.data ?? res;
        if (!item) return;
        setTalent((prev: any) => ({
          ...prev,
          id: String(item.id_service ?? item.id ?? prev.id),
          name: item.student_name || item.title || prev.name,
          major: item.student_major || item.category || prev.major,
          rating: Number(item.average_rating ?? prev.rating),
          completedProjects: Number(item.total_reviews ?? prev.completedProjects),
        }));
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, [talentId]);

  const projectTitle = route?.params?.projectTitle || 'Penawaran Proyek Baru';
  const deadlineText = route?.params?.deadline || 'Sesuai kesepakatan';
  const durationText = route?.params?.duration || 'Menunggu konfirmasi';
  const sentTimeText = route?.params?.sentTime || 'Baru saja';
  const specDocumentName = route?.params?.attachmentName || 'Brief Proyek';
  const shortAcademicText =
    (talent as any).shortAcademic || `${talent.major || 'Polinela'}`;
  const projectCountText = `${talent.completedProjects || 0} Proyek`;
  const tefaLevelText = (talent as any).tefaLevel || 'Terverifikasi POLAR';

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
        <Text style={styles.headerTitle}>Penawaran</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroCard}>
          <View style={styles.decoCircleLarge} />
          <View style={styles.decoCircleSmall} />

          <View style={styles.heroTopRow}>
            <View style={styles.heroBadgeGroup}>
              <View style={styles.heroBlueCircle}>
                <Image
                  source={ICONS.checkStar}
                  style={styles.heroCheckStarIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.heroNavyShieldBadge}>
                <Image
                  source={ICONS.shield}
                  style={styles.heroShieldIcon}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusPillText}>
                Terkirim • Menunggu Respons
              </Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>
            Penawaran Proyek{'\n'}Berhasil Dikirim!
          </Text>

          <Text style={styles.heroDesc}>
            Rincian penawaran pengerjaan untuk proyek Anda telah diteruskan ke{' '}
            <Text style={styles.heroDescBold}>{talent.name}</Text> dan tercatat
            pada sistem kemitraan vokasi Polinela.
          </Text>

          <View style={styles.timeInfoBox}>
            <Text style={styles.timeInfoLabel}>Waktu Pengiriman</Text>
            <Text style={styles.timeInfoValue}>{sentTimeText}</Text>
          </View>
        </View>

        <View style={styles.talentCard}>
          <Image
            source={avatars[talentIndex >= 0 ? talentIndex : 0]}
            style={styles.talentAvatar}
            resizeMode="cover"
          />

          <View style={styles.talentMetaCol}>
            <View style={styles.talentNameRow}>
              <Text style={styles.talentName} numberOfLines={1}>
                {talent.name}
              </Text>
              <Image
                source={ICONS.verifiedBlue}
                style={styles.verifiedBlueIcon}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.talentSubLine} numberOfLines={1}>
              {shortAcademicText} • Verified Talent
            </Text>

            <View style={styles.talentStatsRow}>
              <Image
                source={ICONS.starOutline}
                style={styles.starOutlineIcon}
                resizeMode="contain"
              />
              <Text style={styles.ratingBlueText}>
                {talent.rating} ({projectCountText})
              </Text>
              <Text style={styles.statsDot}>•</Text>
              <Text style={styles.tefaLevelText}>{tefaLevelText}</Text>
            </View>
          </View>
        </View>

        <View style={styles.agreementCard}>
          <View style={styles.agreementHeader}>
            <Image
              source={ICONS.agreementDoc}
              style={styles.agreementHeaderIcon}
              resizeMode="contain"
            />
            <Text style={styles.agreementHeaderTitle}>
              Rincian Kesepakatan Proyek
            </Text>
          </View>

          <Text style={styles.agreementFieldLabel}>Judul Proyek</Text>
          <Text style={styles.agreementProjectTitle}>{projectTitle}</Text>

          <View style={styles.targetDeadlineBox}>
            <Text style={styles.targetDeadlineLabel}>Target Selesai</Text>
            <Text style={styles.targetDeadlineDate}>{deadlineText}</Text>
            <View style={styles.durationRow}>
              <Image
                source={ICONS.calendar}
                style={styles.durationCalendarIcon}
                resizeMode="contain"
              />
              <Text style={styles.durationText}>{durationText}</Text>
            </View>
          </View>

          <View style={styles.specRow}>
            <View style={styles.specLeftGroup}>
              <Image
                source={ICONS.paperclip}
                style={styles.paperclipIcon}
                resizeMode="contain"
              />
              <Text style={styles.specLabelText}>
                Dokumen{'\n'}Spesifikasi
              </Text>
            </View>

            <View style={styles.specFilePill}>
              <Image
                source={ICONS.fileDoc}
                style={styles.fileDocIcon}
                resizeMode="contain"
              />
              <Text style={styles.specFileName} numberOfLines={1}>
                {specDocumentName}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.guaranteeCard}>
          <View style={styles.guaranteeHeader}>
            <Image
              source={ICONS.shieldCheck}
              style={styles.guaranteeHeaderIcon}
              resizeMode="contain"
            />
            <Text style={styles.guaranteeHeaderTitle}>
              Tahapan & Garansi Sistem POLAR
            </Text>
          </View>

          <View style={styles.guaranteeItemRow}>
            <View style={styles.guaranteeIconCircle}>
              <Image
                source={ICONS.escrowMoney}
                style={styles.guaranteeItemIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.guaranteeTextCol}>
              <Text style={styles.guaranteeItemTitle}>
                Proteksi Escrow Aman Polinela
              </Text>
              <Text style={styles.guaranteeItemDesc}>
                Dana Anda disimpan di rekening penampung resmi Polinela dan baru
                dicairkan setelah deliverable pengerjaan disetujui.
              </Text>
            </View>
          </View>

          <View style={styles.guaranteeItemRow}>
            <View style={styles.guaranteeIconCircle}>
              <Image
                source={ICONS.hourglass}
                style={styles.guaranteeItemIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.guaranteeTextCol}>
              <Text style={styles.guaranteeItemTitle}>
                Batas Waktu Respons: 48 Jam
              </Text>
              <Text style={styles.guaranteeItemDesc}>
                {talent.name} memiliki waktu maksimal 48 jam untuk menyetujui
                atau mengajukan penyesuaian milestone sebelum penawaran
                kadaluwarsa otomatis.
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.dashboardButton}
          activeOpacity={0.88}
          onPress={() => navigation.navigate('DashboardKlien')}>
          <Text style={styles.dashboardButtonText}>Kembali Ke Dashboard</Text>
        </TouchableOpacity>

        <View style={{ height: 16 }} />
      </ScrollView>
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
    paddingBottom: 24,
  },

  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 16,
    marginBottom: 12,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  decoCircleLarge: {
    position: 'absolute',
    right: -36,
    top: -28,
    width: 148,
    height: 148,
    borderRadius: 74,
    backgroundColor: '#EBF4FC',
  },
  decoCircleSmall: {
    position: 'absolute',
    right: 6,
    top: 66,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#EFF6FC',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 14,
  },
  heroBadgeGroup: {
    width: 68,
    height: 58,
    position: 'relative',
  },
  heroBlueCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCheckStarIcon: {
    width: 24,
    height: 24,
    tintColor: '#0A2942',
  },
  heroNavyShieldBadge: {
    position: 'absolute',
    right: 2,
    bottom: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#06263E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  heroShieldIcon: {
    width: 12,
    height: 12,
    tintColor: '#FFFFFF',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#2B6CB0',
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0A2942',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#06263E',
    lineHeight: 28,
    marginBottom: 10,
  },
  heroDesc: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 19,
    marginBottom: 14,
  },
  heroDescBold: {
    fontWeight: '800',
    color: '#0A2942',
  },
  timeInfoBox: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEF5FC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  timeInfoLabel: {
    fontSize: 10.5,
    color: '#64748B',
    marginBottom: 2,
  },
  timeInfoValue: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E293B',
  },

  talentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 13,
    gap: 12,
    marginBottom: 12,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  talentAvatar: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#E7F0F6',
  },
  talentMetaCol: {
    flex: 1,
  },
  talentNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  talentName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#06263E',
    flexShrink: 1,
  },
  verifiedBlueIcon: {
    width: 14,
    height: 14,
    tintColor: '#2B6CB0',
  },
  talentSubLine: {
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 4,
  },
  talentStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  starOutlineIcon: {
    width: 12,
    height: 12,
    tintColor: '#2B6CB0',
  },
  ratingBlueText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },
  statsDot: {
    fontSize: 11,
    color: '#CBD5E1',
  },
  tefaLevelText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#334155',
  },

  agreementCard: {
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
  agreementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF5FC',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
    marginBottom: 12,
  },
  agreementHeaderIcon: {
    width: 15,
    height: 15,
    tintColor: '#0A2942',
  },
  agreementHeaderTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#06263E',
  },
  agreementFieldLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 3,
  },
  agreementProjectTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 20,
    marginBottom: 12,
  },
  targetDeadlineBox: {
    backgroundColor: '#EEF5FC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  targetDeadlineLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 2,
  },
  targetDeadlineDate: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 5,
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  durationCalendarIcon: {
    width: 12,
    height: 12,
    tintColor: '#64748B',
  },
  durationText: {
    fontSize: 11,
    color: '#64748B',
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  specLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  paperclipIcon: {
    width: 15,
    height: 15,
    tintColor: '#64748B',
  },
  specLabelText: {
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16,
  },
  specFilePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 6,
    maxWidth: '58%',
  },
  fileDocIcon: {
    width: 13,
    height: 13,
    tintColor: '#2B6CB0',
  },
  specFileName: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2B6CB0',
    flexShrink: 1,
  },

  guaranteeCard: {
    backgroundColor: '#EEF5FC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E1ECF7',
    padding: 14,
    marginBottom: 16,
  },
  guaranteeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  guaranteeHeaderIcon: {
    width: 15,
    height: 15,
    tintColor: '#0A2942',
  },
  guaranteeHeaderTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#06263E',
  },
  guaranteeItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    marginBottom: 12,
  },
  guaranteeIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  guaranteeItemIcon: {
    width: 16,
    height: 16,
    tintColor: '#2B6CB0',
  },
  guaranteeTextCol: {
    flex: 1,
  },
  guaranteeItemTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 3,
  },
  guaranteeItemDesc: {
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 17,
  },

  dashboardButton: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    backgroundColor: '#06263E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashboardButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});