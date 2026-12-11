import React from 'react';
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

const ASSETS: Record<string, ImageSourcePropType> = {
  shieldCheck: require('../assets/klien/laporan/iconShieldCheck.png'),
  docChip: require('../assets/klien/laporan/iconDoc.png'),
  headsetDark: require('../assets/klien/laporan/iconHeadset.png'),
  closeX: require('../assets/klien/laporan/iconClose.png'),
  paperclip: require('../assets/klien/laporan/iconPaperclip.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0D2C42',
  blueAccent: '#1B689B',
  blueSoft: '#EEF6FC',
  blueInnerBox: '#F0F7FD',
  blueBadgeBg: '#B7E0FA',
  blueBadgeText: '#175D8B',
  blueDot: '#1E6B9C',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  border: '#E5ECF1',
  rowDivider: '#DCEAF6',
};

export default function KlienStatusLaporanScreen({ navigation, route }: any) {
  const categoryTitle =
    route?.params?.categoryTitle || 'Keterlambatan Pengerjaan & Deadlock';
  const attachments: Array<{ id: string; name: string }> =
    route?.params?.attachments && route.params.attachments.length > 0
      ? route.params.attachments
      : [
          { id: '1', name: 'chat_screenshot_milestone2.png' },
          { id: '2', name: 'spk_kesepakatan_krakatau.pdf' },
        ];

  const handleBackToList = () => {
    navigation?.navigate?.('KlienLaporan');
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      <View style={s.plainTopBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBackToList}
          style={s.plainActionBtn}>
          <Image
            source={ASSETS.closeX}
            style={s.plainCloseIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={s.plainTopBarTitle}>Status Pengajuan Laporan</Text>
        <View style={s.plainActionSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.statusScroll}>
        {/* Hero Status Card */}
        <View style={s.statusHeroCard}>
          <View style={s.shieldCircle}>
            <Image
              source={ASSETS.shieldCheck || ASSETS.docChip}
              style={s.shieldHeroIcon}
              resizeMode="contain"
            />
          </View>

          <View style={s.waitingPill}>
            <View style={s.waitingBlueDot} />
            <Text style={s.waitingPillText}>Menunggu Tanggapan Admin CS</Text>
          </View>

          <Text style={s.statusHeroTitle}>Laporan Berhasil Diajukan!</Text>
          <Text style={s.statusHeroDesc}>
            Pengaduan mediasi untuk proyek{' '}
            <Text style={s.boldDark}>
              Desain UI/UX Mobile App Kopi Krakatau
            </Text>{' '}
            (Freelancer: Bagus Pratama) telah terdaftar di sistem. Tim Mediasi
            Kemahasiswaan Polinela sedang meninjau berkas kronologi kendala
            Anda.
          </Text>

          <View style={s.slaStrip}>
            <Text style={s.slaLabel}>Waktu Pengajuan:</Text>
            <Text style={s.slaValue}>Hari ini, 14:20 WIB</Text>
          </View>
        </View>

        {/* Summary Card */}
        <View style={s.summaryDetailCard}>
          <View style={s.rowCenter}>
            <Image
              source={ASSETS.docChip}
              style={s.smallHeaderIcon}
              resizeMode="contain"
            />
            <Text style={s.blockLabelWithIcon}>
              Ringkasan Informasi Laporan
            </Text>
          </View>

          <View style={s.summaryInnerBox}>
            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>{'Proyek\nTerkait:'}</Text>
              <Text style={s.summaryValRight}>
                {'Desain UI/UX Mobile App Kopi Krakatau\n(Milestone 2)'}
              </Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Freelancer:</Text>
              <Text style={s.summaryValRight}>
                Bagus Pratama (D4 TRPL Smt 7)
              </Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Jenis Kendala:</Text>
              <Text style={s.summaryValRight}>{categoryTitle}</Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>Tingkat Urgensi:</Text>
              <Text style={s.summaryValRight}>Normal (2–3 hari kerja)</Text>
            </View>

            <View style={s.summaryRowItem}>
              <Text style={s.summaryKey}>{'Solusi yang\nDiajukan:'}</Text>
              <Text style={s.summaryValRight}>
                {'Mediasi Bersama DPL untuk\nPerpanjangan Waktu'}
              </Text>
            </View>

            <View style={[s.summaryRowItem, s.noBorder]}>
              <Text style={s.summaryKey}>Lampiran:</Text>
              <View style={s.attachmentLinksCol}>
                {attachments.map(file => (
                  <View key={file.id} style={s.fileLinkRow}>
                    <Image
                      source={ASSETS.paperclip || ASSETS.docChip}
                      style={s.linkFileIcon}
                      resizeMode="contain"
                    />
                    <Text style={s.fileLinkText}>{file.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={handleBackToList}
          style={s.submitDarkBtn}>
          <Text style={s.submitDarkBtnText}>Oke</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert('Bantuan CS', 'Menghubungkan ke CS Mediasi POLAR.')
          }
          style={s.helpCenterLink}>
          <Text style={s.helpCenterText}>
            Butuh klarifikasi atau penanganan mendesak?
          </Text>
          <View style={s.rowCenter}>
            <Image
              source={ASSETS.headsetDark}
              style={s.helpIcon}
              resizeMode="contain"
            />
            <Text style={s.helpCenterBlue}>Hubungi CS Kami</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  plainTopBar: {
    paddingTop: Platform.OS === 'android' ? 68 : 34,
    paddingBottom: 14,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  plainActionBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plainActionSpacer: {
    width: 36,
    height: 36,
  },
  plainCloseIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textPrimary,
  },
  plainTopBarTitle: {
    flex: 1,
    fontSize: 20.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginLeft: 6,
  },
  statusScroll: {
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 34,
    gap: 15,
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  boldDark: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  smallHeaderIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.navy,
  },
  blockLabelWithIcon: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },

  statusHeroCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    alignItems: 'center',
  },
  shieldCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.blueBadgeBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldHeroIcon: {
    width: 30,
    height: 30,
    tintColor: COLORS.blueAccent,
  },
  waitingPill: {
    marginTop: 13,
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  waitingBlueDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.blueDot,
  },
  waitingPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  statusHeroTitle: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
  },
  statusHeroDesc: {
    marginTop: 9,
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20.5,
  },
  slaStrip: {
    marginTop: 15,
    width: '100%',
    backgroundColor: COLORS.blueInnerBox,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  slaLabel: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  slaValue: {
    fontSize: 13.5,
    color: COLORS.navy,
    fontWeight: '800',
  },

  summaryDetailCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 12,
  },
  summaryInnerBox: {
    backgroundColor: COLORS.blueInnerBox,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  summaryRowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.rowDivider,
  },
  noBorder: {
    borderBottomWidth: 0,
  },
  summaryKey: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    fontWeight: '500',
    lineHeight: 18.5,
  },
  summaryValRight: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'right',
    lineHeight: 19.5,
  },
  attachmentLinksCol: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 6,
  },
  fileLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  linkFileIcon: {
    width: 13.5,
    height: 13.5,
    tintColor: COLORS.blueAccent,
  },
  fileLinkText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.blueAccent,
  },

  submitDarkBtn: {
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitDarkBtnText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.white,
  },
  helpCenterLink: {
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  helpCenterText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  helpIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.blueAccent,
  },
  helpCenterBlue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },
});