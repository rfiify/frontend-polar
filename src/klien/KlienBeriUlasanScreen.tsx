import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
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

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/rating/iconBackArrow.png'),
  avatarBagus: require('../assets/klien/rating/avatarBagusPratama.png'),
  verifiedBadge: require('../assets/klien/rating/iconVerifiedBadge.png'),
  checkCircle: require('../assets/klien/rating/iconCheckCircle.png'),
  starFilled: require('../assets/klien/rating/iconStar.png'),
  starOutline: require('../assets/klien/rating/iconStar.png'),
  chipCheck: require('../assets/klien/rating/iconCheck.png'),
  checkboxCheck: require('../assets/klien/rating/iconCheck.png'),
  sendArrow: require('../assets/klien/rating/iconSend.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#092A40',
  blueAccent: '#1B689B',
  blueStar: '#2B5B78',
  chipActiveBg: '#A6D8FA',
  chipActiveText: '#0E3B58',
  chipInactiveBg: '#EEF5FB',
  inputBg: '#EEF5FB',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5B6C78',
  border: '#E5ECF1',
};

const QUICK_TAGS = [
  'Desain Rapi & Modern',
  'Komunikasi Cepat',
  'Tepat Waktu',
  'Sesuai Brief',
  'Ramah & Profesional',
];

const MAX_CHARS = 500;

function getRatingLabel(score: number): string {
  if (score <= 0) return 'Belum Ada Penilaian (0.0 / 5.0)';
  if (score >= 5) return 'Sangat Memuaskan (5.0 / 5.0)';
  if (score === 4) return 'Memuaskan (4.0 / 5.0)';
  if (score === 3) return 'Cukup Baik (3.0 / 5.0)';
  if (score === 2) return 'Kurang Sesuai (2.0 / 5.0)';
  return 'Perlu Perbaikan (1.0 / 5.0)';
}

type Props = {
  navigation: any;
  route?: {
    params?: {
      projectTitle?: string;
      milestoneLabel?: string;
      amountLabel?: string;
      freelancerName?: string;
      freelancerMajor?: string;
    };
  };
};

export default function KlienBeriUlasanScreen({ navigation, route }: Props) {
  const params = route?.params || {};
  const projectTitle =
    params.projectTitle || 'Desain UI/UX Mobile App Kopi Krakatau';
  const milestoneLabel = params.milestoneLabel || 'Milestone 2';
  const amountLabel = params.amountLabel || 'Rp 1.500.000';
  const freelancerName = params.freelancerName || 'Bagus Pratama';
  const freelancerMajor =
    params.freelancerMajor || 'D4 TRPL Polinela • Semester 7';

  const firstName = useMemo(
    () => freelancerName.trim().split(/\s+/)[0] || 'Bagus',
    [freelancerName],
  );

  const [overallRating, setOverallRating] = useState<number>(0);
  const [qualityRating, setQualityRating] = useState<number>(0);
  const [punctualityRating, setPunctualityRating] = useState<number>(0);
  const [communicationRating, setCommunicationRating] = useState<number>(0);

  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [reviewText, setReviewText] = useState<string>('');
  const [publishToPortfolio, setPublishToPortfolio] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleBack = () => {
    if (navigation?.goBack) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('KlienDanaDirilis');
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(item => item !== tag) : [...prev, tag],
    );
  };

  const handleSubmitReview = () => {
    if (submitting) return;
    setSubmitting(true);

    if (navigation?.reset) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'DashboardKlien' }],
      });
      setSubmitting(false);
    } else if (navigation?.navigate) {
      navigation.navigate('DashboardKlien');
      setSubmitting(false);
    } else {
      setSubmitting(false);
      Alert.alert(
        'Ulasan Terkirim',
        `Terima kasih! Penilaian ${overallRating.toFixed(1)}/5.0 untuk ${freelancerName} pada ${milestoneLabel} telah disimpan.`,
      );
    }
  };

  const handleSkipReview = () => {
    if (navigation?.navigate) {
      navigation.navigate('KlienDanaDirilis');
    } else if (navigation?.goBack) {
      navigation.goBack();
    }
  };

  const renderStarRow = (
    currentValue: number,
    onSelect: (val: number) => void,
    size: 'large' | 'small',
  ) => {
    const isLarge = size === 'large';
    const iconSize = isLarge ? 30 : 18;
    return (
      <View style={isLarge ? s.largeStarsRow : s.smallStarsRow}>
        {[1, 2, 3, 4, 5].map(starIndex => {
          const active = currentValue > 0 && starIndex <= currentValue;
          return (
            <TouchableOpacity
              key={starIndex}
              activeOpacity={0.75}
              onPress={() => onSelect(starIndex)}
              style={isLarge ? s.largeStarBtn : s.smallStarBtn}>
              <Image
                source={active ? ASSETS.starFilled : ASSETS.starOutline}
                style={{
                  width: iconSize,
                  height: iconSize,
                  tintColor: active ? COLORS.blueStar : '#CBD5E1',
                }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView style={s.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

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
        <View style={s.headerTitleCol}>
          <Text style={s.topBarTitle}>Review Deliverable</Text>
          <Text numberOfLines={1} style={s.topBarSubtitle}>
            {milestoneLabel} • {projectTitle}
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={s.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.scrollContent}>
          <View style={s.card}>
            <View style={s.profileTopRow}>
              <View style={s.avatarWrap}>
                <Image
                  source={ASSETS.avatarBagus}
                  style={s.avatarImg}
                  resizeMode="cover"
                />
                <View style={s.verifiedBadge}>
                  <Image
                    source={ASSETS.verifiedBadge}
                    style={s.verifiedIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>

              <View style={s.profileInfoCol}>
                <Text style={s.freelancerName}>{freelancerName}</Text>
                <Text style={s.freelancerMajor}>{freelancerMajor}</Text>
              </View>
            </View>

            <View style={s.milestoneBanner}>
              <View style={s.milestoneCheckCircle}>
                <Image
                  source={ASSETS.checkCircle}
                  style={s.milestoneCheckIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={s.milestoneBannerText}>
                {milestoneLabel} Selesai • {amountLabel} Dicairkan
              </Text>
            </View>
          </View>

          <View style={s.card}>
            <Text style={s.overallQuestion}>
              {`Bagaimana pengalaman kerja sama Anda\ndengan ${firstName}?`}
            </Text>

            {renderStarRow(overallRating, setOverallRating, 'large')}

            <View style={s.ratingSummaryPill}>
              <Text style={s.ratingSummaryText}>
                {getRatingLabel(overallRating)}
              </Text>
            </View>
          </View>

          <View style={s.card}>
            <Text style={s.sectionTitle}>Penilaian Aspek Spesifik</Text>

            <View style={s.aspectRow}>
              <Text style={s.aspectLabel}>Kualitas Hasil Kerja</Text>
              {renderStarRow(qualityRating, setQualityRating, 'small')}
            </View>

            <View style={s.aspectRow}>
              <Text style={s.aspectLabel}>Ketepatan Waktu</Text>
              {renderStarRow(punctualityRating, setPunctualityRating, 'small')}
            </View>

            <View style={s.aspectRow}>
              <Text style={s.aspectLabel}>Komunikasi & Responsivitas</Text>
              {renderStarRow(
                communicationRating,
                setCommunicationRating,
                'small',
              )}
            </View>
          </View>

          <View style={s.card}>
            <Text style={s.sectionTitle}>Apresiasi Cepat</Text>

            <View style={s.chipsWrap}>
              {QUICK_TAGS.map(tag => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <TouchableOpacity
                    key={tag}
                    activeOpacity={0.82}
                    onPress={() => toggleTag(tag)}
                    style={[
                      s.quickChip,
                      isSelected ? s.quickChipActive : s.quickChipInactive,
                    ]}>
                    {isSelected && (
                      <Image
                        source={ASSETS.chipCheck}
                        style={s.chipCheckIcon}
                        resizeMode="contain"
                      />
                    )}
                    <Text
                      style={[
                        s.quickChipLabel,
                        isSelected
                          ? s.quickChipLabelActive
                          : s.quickChipLabelInactive,
                      ]}>
                      {tag}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={s.card}>
            <Text style={s.sectionTitle}>
              Ceritakan pengalaman Anda (Opsional)
            </Text>

            <TextInput
              multiline
              maxLength={MAX_CHARS}
              value={reviewText}
              onChangeText={setReviewText}
              placeholder="Tulis pengalaman kerja sama Anda..."
              placeholderTextColor={COLORS.textSecondary}
              textAlignVertical="top"
              style={s.reviewInput}
            />

            <Text style={s.charCounterText}>
              {reviewText.length} / {MAX_CHARS} karakter
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setPublishToPortfolio(prev => !prev)}
            style={s.checkboxCard}>
            <View
              style={[
                s.checkboxBox,
                publishToPortfolio
                  ? s.checkboxBoxChecked
                  : s.checkboxBoxUnchecked,
              ]}>
              {publishToPortfolio && (
                <Image
                  source={ASSETS.checkboxCheck}
                  style={s.checkboxIcon}
                  resizeMode="contain"
                />
              )}
            </View>
            <Text style={s.checkboxLabel}>
              {`Tampilkan ulasan ini di profil & portofolio akademik\n${freelancerName} (Terverifikasi POLAR)`}
            </Text>
          </TouchableOpacity>

          <View style={s.actionsStack}>
            <TouchableOpacity
              activeOpacity={0.88}
              disabled={submitting}
              onPress={handleSubmitReview}
              style={s.submitBtn}>
              <Image
                source={ASSETS.sendArrow}
                style={s.submitSendIcon}
                resizeMode="contain"
              />
              <Text style={s.submitBtnText}>Kirim Ulasan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              disabled={submitting}
              onPress={handleSkipReview}
              style={s.skipBtn}>
              <Text style={s.skipBtnText}>Nanti Saja</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },
  flexOne: {
    flex: 1,
  },
  topBar: {
    paddingTop: Platform.OS === 'android' ? 48 : 24,
    paddingBottom: 14,
    paddingHorizontal: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 19,
    height: 19,
    tintColor: COLORS.textPrimary,
  },
  headerTitleCol: {
    flex: 1,
  },
  topBarTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  topBarSubtitle: {
    marginTop: 1,
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 14,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  avatarWrap: {
    width: 56,
    height: 56,
    position: 'relative',
  },
  avatarImg: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  verifiedBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.blueStar,
    borderWidth: 2,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedIcon: {
    width: 11,
    height: 11,
    tintColor: COLORS.white,
  },
  profileInfoCol: {
    flex: 1,
  },
  freelancerName: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.navy,
  },
  freelancerMajor: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  milestoneBanner: {
    marginTop: 14,
    backgroundColor: '#DDF0FC',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  milestoneCheckCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2B5B78',
    alignItems: 'center',
    justifyContent: 'center',
  },
  milestoneCheckIcon: {
    width: 11,
    height: 11,
    tintColor: COLORS.white,
  },
  milestoneBannerText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#17527A',
    flex: 1,
  },

  overallQuestion: {
    fontSize: 16.5,
    fontWeight: '800',
    color: COLORS.navy,
    textAlign: 'center',
    lineHeight: 23,
  },
  largeStarsRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  largeStarBtn: {
    paddingHorizontal: 3,
  },
  smallStarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  smallStarBtn: {
    paddingHorizontal: 1,
  },
  ratingSummaryPill: {
    marginTop: 14,
    alignSelf: 'center',
    backgroundColor: '#EBF4FB',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  ratingSummaryText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.blueAccent,
  },

  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 12,
  },
  aspectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 7,
    gap: 10,
  },
  aspectLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.textPrimary,
    flex: 1,
  },

  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  quickChip: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  quickChipActive: {
    backgroundColor: COLORS.chipActiveBg,
  },
  quickChipInactive: {
    backgroundColor: COLORS.chipInactiveBg,
  },
  chipCheckIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.chipActiveText,
  },
  quickChipLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  quickChipLabelActive: {
    color: COLORS.chipActiveText,
  },
  quickChipLabelInactive: {
    color: COLORS.textSecondary,
  },

  reviewInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 14,
    padding: 13,
    minHeight: 125,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.textPrimary,
  },
  charCounterText: {
    marginTop: 8,
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'right',
    fontWeight: '500',
  },

  checkboxCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: COLORS.blueStar,
  },
  checkboxBoxUnchecked: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: '#94A3B8',
  },
  checkboxIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18.5,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },

  actionsStack: {
    marginTop: 2,
    gap: 10,
  },
  submitBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitSendIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.white,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
  skipBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#EBF4FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },
});