import React from 'react';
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
import { klienService } from './klienService';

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
  const talents = klienService.getTalents() || [];
  const talentId = route?.params?.talentId;
  const talent = talents.find(item => item.id === talentId) ||
    talents[0] || {
      id: '1',
      name: 'Bagus Pratama',
      major: 'D4 TRPL',
      semester: 7,
      rating: 4.9,
      completedProjects: 18,
    };
  const talentIndex = talents.findIndex(item => item.id === talent.id);

  const projectTitle =
    route?.params?.projectTitle ||
    'Pembuatan Fitur Checkout & Pembayaran E-Commerce Krakatau';
  const deadlineText = route?.params?.deadline || '18 April 2025';
  const durationText = route?.params?.duration || 'Durasi: 14 Hari';
  const sentTimeText = route?.params?.sentTime || 'Hari ini, 15:40 WIB';
  const specDocumentName =
    route?.params?.attachmentName || 'RS_Payment_Flow_v1.pdf';
  const shortAcademicText =
    (talent as any).shortAcademic ||
    `D4 TRPL Smt ${talent.semester || 7} Polinela`;
  const projectCountText = `${talent.completedProjects || 18} Proyek`;
  const tefaLevelText = (talent as any).tefaLevel || 'TEFA Level 3';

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

        <View style={{ height: 18 }} />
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
    paddingBottom: 26,
  },

  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 18,
    marginBottom: 14,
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
    width: 156,
    height: 156,
    borderRadius: 78,
    backgroundColor: '#EBF4FC',
  },
  decoCircleSmall: {
    position: 'absolute',
    right: 6,
    top: 68,
    width: 102,
    height: 102,
    borderRadius: 51,
    backgroundColor: '#EFF6FC',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 15,
  },
  heroBadgeGroup: {
    width: 72,
    height: 62,
    position: 'relative',
  },
  heroBlueCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCheckStarIcon: {
    width: 26,
    height: 26,
    tintColor: '#0A2942',
  },
  heroNavyShieldBadge: {
    position: 'absolute',
    right: 2,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#06263E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  heroShieldIcon: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 17,
    gap: 6,
  },
  statusDot: {
    width: 7.5,
    height: 7.5,
    borderRadius: 4,
    backgroundColor: '#2B6CB0',
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0A2942',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#06263E',
    lineHeight: 31,
    marginBottom: 11,
  },
  heroDesc: {
    fontSize: 13.5,
    color: '#475569',
    lineHeight: 20.5,
    marginBottom: 15,
  },
  heroDescBold: {
    fontWeight: '800',
    color: '#0A2942',
  },
  timeInfoBox: {
    alignSelf: 'flex-start',
    backgroundColor: '#EEF5FC',
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  timeInfoLabel: {
    fontSize: 11.5,
    color: '#64748B',
    marginBottom: 2,
  },
  timeInfoValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1E293B',
  },

  talentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 15,
    gap: 13,
    marginBottom: 14,
    shadowColor: '#0A2942',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  talentAvatar: {
    width: 58,
    height: 58,
    borderRadius: 14,
    backgroundColor: '#E7F0F6',
  },
  talentMetaCol: {
    flex: 1,
  },
  talentNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  talentName: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#06263E',
    flexShrink: 1,
  },
  verifiedBlueIcon: {
    width: 15,
    height: 15,
    tintColor: '#2B6CB0',
  },
  talentSubLine: {
    fontSize: 12.5,
    color: '#64748B',
    marginBottom: 5,
  },
  talentStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  starOutlineIcon: {
    width: 13,
    height: 13,
    tintColor: '#2B6CB0',
  },
  ratingBlueText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2B6CB0',
  },
  statsDot: {
    fontSize: 12,
    color: '#CBD5E1',
  },
  tefaLevelText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#334155',
  },

  agreementCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F0F4F8',
    padding: 16,
    marginBottom: 14,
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
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
    marginBottom: 13,
  },
  agreementHeaderIcon: {
    width: 16,
    height: 16,
    tintColor: '#0A2942',
  },
  agreementHeaderTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#06263E',
  },
  agreementFieldLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 3,
  },
  agreementProjectTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    lineHeight: 21.5,
    marginBottom: 13,
  },
  targetDeadlineBox: {
    backgroundColor: '#EEF5FC',
    borderRadius: 14,
    padding: 13,
    marginBottom: 15,
  },
  targetDeadlineLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },
  targetDeadlineDate: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 6,
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  durationCalendarIcon: {
    width: 13,
    height: 13,
    tintColor: '#64748B',
  },
  durationText: {
    fontSize: 12,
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
    width: 16,
    height: 16,
    tintColor: '#64748B',
  },
  specLabelText: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 17,
  },
  specFilePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 11,
    gap: 6,
    maxWidth: '58%',
  },
  fileDocIcon: {
    width: 14,
    height: 14,
    tintColor: '#2B6CB0',
  },
  specFileName: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2B6CB0',
    flexShrink: 1,
  },

  guaranteeCard: {
    backgroundColor: '#EEF5FC',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E1ECF7',
    padding: 16,
    marginBottom: 18,
  },
  guaranteeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 13,
  },
  guaranteeHeaderIcon: {
    width: 16,
    height: 16,
    tintColor: '#0A2942',
  },
  guaranteeHeaderTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#06263E',
  },
  guaranteeItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 13,
  },
  guaranteeIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  guaranteeItemIcon: {
    width: 18,
    height: 18,
    tintColor: '#2B6CB0',
  },
  guaranteeTextCol: {
    flex: 1,
  },
  guaranteeItemTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 3,
  },
  guaranteeItemDesc: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18.5,
  },

  dashboardButton: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    backgroundColor: '#06263E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashboardButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});