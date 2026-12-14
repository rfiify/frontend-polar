import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ImageSourcePropType,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import { applicationsApi } from '../services/applications.api';
import { profileApi } from '../services/profile.api';

export const DETAIL_LOWONGAN_ASSETS = {
  backArrow: require('../assets/Mahasiswa/detaillamaran/ic-back.png'),
  companyLogoTelkom: require('../assets/Mahasiswa/detaillamaran/logo-telkom.png'),
  verifiedCheck: require('../assets/Mahasiswa/detaillamaran/ic-verified.png'),
  gradCap: require('../assets/Mahasiswa/detaillamaran/ic-grad-cap.png'),
  copy: require('../assets/Mahasiswa/detaillamaran/ic-copy.png'),
  calendar: require('../assets/Mahasiswa/detaillamaran/ic-calendar.png'),
  statusRefresh: require('../assets/Mahasiswa/detaillamaran/ic-status-refresh.png'),
  stepCheck: require('../assets/Mahasiswa/detaillamaran/ic-step-check.png'),
  siakadShield: require('../assets/Mahasiswa/detaillamaran/ic-siakad-shield.png'),
  stepEye: require('../assets/Mahasiswa/detaillamaran/ic-step-eye.png'),
  stepHourglass: require('../assets/Mahasiswa/detaillamaran/ic-step-hourglass.png'),
  stepFlag: require('../assets/Mahasiswa/detaillamaran/ic-step-flag.png'),
  sectionDocs: require('../assets/Mahasiswa/detaillamaran/ic-section-docs.png'),
  docPdf: require('../assets/Mahasiswa/detaillamaran/ic-doc-pdf.png'),
  docPortfolio: require('../assets/Mahasiswa/detaillamaran/ic-doc-portfolio.png'),
  docCode: require('../assets/Mahasiswa/detaillamaran/ic-doc-code.png'),
  docRecommendation: require('../assets/Mahasiswa/detaillamaran/ic-doc-recommendation.png'),
  externalLink: require('../assets/Mahasiswa/detaillamaran/ic-external-link.png'),
  chevronRight: require('../assets/Mahasiswa/detaillamaran/ic-chevron-right.png'),
  linkChain: require('../assets/Mahasiswa/detaillamaran/ic-link-chain.png'),
} satisfies Record<string, ImageSourcePropType>;

type Props = {
  navigation?: any;
  route?: any;
};

const COMPANY_LOGOS: Record<string, ImageSourcePropType> = {
  telkom: DETAIL_LOWONGAN_ASSETS.companyLogoTelkom,
};

const resolveCompanyLogo = (
  application: any,
  companyName: string,
): ImageSourcePropType => {
  if (application?.logoSource) {
    return application.logoSource;
  }
  const normalized = companyName.toLowerCase();
  const matchedKey = Object.keys(COMPANY_LOGOS).find(key =>
    normalized.includes(key),
  );
  if (matchedKey) {
    return COMPANY_LOGOS[matchedKey];
  }
  return DETAIL_LOWONGAN_ASSETS.companyLogoTelkom;
};

export default function DetailLamaranMahasiswaScreen({
  navigation,
  route,
}: Props) {
  const paramApp = route?.params?.application;
  const applicationId = paramApp?.id_application || paramApp?.id || route?.params?.applicationId;

  const [detail, setDetail] = useState<any>(paramApp || null);
  const [student, setStudent] = useState<any>(null);
  const [portfolios, setPortfolios] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    if (applicationId && !isNaN(Number(applicationId))) {
      applicationsApi
        .studentDetail(applicationId)
        .then((res: any) => {
          if (mounted && res?.data) setDetail(res.data);
        })
        .catch(() => {});
    }
    profileApi
      .getStudentProfile()
      .then((res: any) => {
        if (mounted && res?.data) setStudent(res.data);
      })
      .catch(() => {});
    profileApi
      .getStudentPortfolios()
      .then((res: any) => {
        if (mounted && Array.isArray(res?.data)) setPortfolios(res.data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [applicationId]);

  const companyName =
    detail?.company_name || detail?.companyName || 'Perusahaan Mitra POLAR';
  const jobTitle = detail?.job_title || detail?.jobTitle || 'Lowongan Magang / Kerja';
  const regCode =
    detail?.regCode ||
    (detail?.id_application ? `#PLR-APP-${detail.id_application}` : '#PLR-APP');
  const logoSource = resolveCompanyLogo(detail, companyName);

  const studentName = student?.name || 'Mahasiswa POLAR';
  const studentNpm = student?.npm || '-';
  const studentMajor = student?.study_program || student?.major || 'Politeknik Negeri Lampung';
  const studentInitials = studentName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w: string) => w[0]?.toUpperCase() || '')
    .join('') || 'MP';
  const cvFilename = detail?.cv_url || student?.cv_url
    ? String(detail?.cv_url || student?.cv_url).split('/').pop()
    : 'Belum ada CV terunggah';
  const githubUrl = student?.github_url || 'https://github.com';

  const handleCopyReg = () => {
    Clipboard.setString(regCode);
    Alert.alert(
      'Disalin',
      `No. Registrasi ${regCode} berhasil disalin.`,
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={DETAIL_LOWONGAN_ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Lamaran Terkirim</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.estimateBanner}>
          <View style={styles.estimateDot} />
          <Text style={styles.estimateText}>
            <Text style={styles.estimateBold}>Estimasi respon HRD:</Text> 1 - 3
            Hari Kerja
          </Text>
        </View>

        <View style={styles.mainInfoCard}>
          <View style={styles.companyHeaderRow}>
            <View style={styles.logoBox}>
              <Image
                source={logoSource}
                style={styles.logoImage}
                resizeMode="cover"
              />
            </View>

            <View style={styles.companyHeaderMeta}>
              <View style={styles.companyNameRow}>
                <Text style={styles.companyNameText} numberOfLines={1}>
                  {companyName}
                </Text>
                <View style={styles.verifiedBadge}>
                  <Image
                    source={DETAIL_LOWONGAN_ASSETS.verifiedCheck}
                    style={styles.verifiedCheckAsset}
                    resizeMode="contain"
                  />
                </View>
              </View>

              <Text style={styles.jobTitleText}>{jobTitle}</Text>
              <Text style={styles.branchText}>
                Witel Lampung • Mitra Resmi Kampus{'\n'}Polinela
              </Text>
            </View>
          </View>

          <View style={styles.innerGrayBox}>
            <View style={styles.innerLabelRow}>
              <Image
                source={DETAIL_LOWONGAN_ASSETS.gradCap}
                style={styles.innerLabelAsset}
                resizeMode="contain"
              />
              <Text style={styles.innerBoxLabel}>Sistem Kerja</Text>
            </View>
            <Text style={styles.innerBoxValueBold}>
              Offline (Bandar{'\n'}Lampung)
            </Text>
          </View>

          <View style={styles.innerRegBox}>
            <View style={styles.regLeft}>
              <Text style={[styles.innerBoxLabel, { marginBottom: 4 }]}>
                No. Registrasi SIAKAD
              </Text>
              <Text style={styles.regCodeText}>{regCode}</Text>
            </View>

            <TouchableOpacity
              style={styles.copyButton}
              activeOpacity={0.8}
              onPress={handleCopyReg}>
              <Image
                source={DETAIL_LOWONGAN_ASSETS.copy}
                style={styles.copyAsset}
                resizeMode="contain"
              />
              <Text style={styles.copyText}>Salin</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.submittedFooterRow}>
            <Image
              source={DETAIL_LOWONGAN_ASSETS.calendar}
              style={styles.submittedCalendarAsset}
              resizeMode="contain"
            />
            <Text style={styles.submittedDateText}>
              Diajukan: 28 Okt 2024{' '}
              <Text style={styles.semesterBold}>Semester Ganjil 2024/2025</Text>
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionTitleLeft}>
            <Image
              source={DETAIL_LOWONGAN_ASSETS.statusRefresh}
              style={styles.sectionHeaderAsset}
              resizeMode="contain"
            />
            <Text style={styles.sectionTitle}>Status Perkembangan</Text>
          </View>

          <View style={styles.stepPill}>
            <Text style={styles.stepPillText}>Step 3 dari 4</Text>
          </View>
        </View>

        <View style={styles.timelineCard}>
          <View style={styles.timelineStepRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.circleNavySolid}>
                <Image
                  source={DETAIL_LOWONGAN_ASSETS.stepCheck}
                  style={styles.circleWhiteAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.lineSolidNavy} />
            </View>

            <View style={styles.timelineRightCol}>
              <View style={styles.stepHeaderRow}>
                <Text style={styles.stepTitleDark}>Lamaran Terkirim</Text>
                <Text style={styles.stepTimeText}>28 Okt, 09:15 WIB</Text>
              </View>

              <Text style={styles.stepDescText}>
                Berkas digital & verifikasi data mahasiswa TRPL Polinela berhasil
                masuk ke portal e-recruitment Telkom Talent Pool.
              </Text>

              <View style={styles.siakadBadge}>
                <Image
                  source={DETAIL_LOWONGAN_ASSETS.siakadShield}
                  style={styles.siakadBadgeAsset}
                  resizeMode="contain"
                />
                <Text style={styles.siakadBadgeText}>
                  Otorisasi SIAKAD Valid
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.timelineStepRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.circleNavySolid}>
                <Image
                  source={DETAIL_LOWONGAN_ASSETS.stepEye}
                  style={styles.circleWhiteAsset}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.lineSolidNavy} />
            </View>

            <View style={styles.timelineRightCol}>
              <View style={styles.stepHeaderRow}>
                <Text style={styles.stepTitleDark}>
                  Ditelaah oleh Talent{'\n'}Acquisition
                </Text>
                <Text style={styles.stepTimeText}>
                  29 Okt, 14:30{'\n'}WIB
                </Text>
              </View>

              <Text style={styles.stepDescText}>
                Profil CV, tautan GitHub, dan portofolio proyek terverifikasi
                telah dibuka dan ditinjau oleh HRD Witel Lampung.
              </Text>
            </View>
          </View>

          <View style={styles.timelineStepRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.circleActiveHalo}>
                <View style={styles.circleActiveInner}>
                  <Image
                    source={DETAIL_LOWONGAN_ASSETS.stepHourglass}
                    style={styles.circleWhiteAsset}
                    resizeMode="contain"
                  />
                </View>
              </View>
              <View style={styles.lineMutedGray} />
            </View>

            <View style={styles.timelineRightCol}>
              <View style={styles.activeStepBox}>
                <View style={styles.activeStepHeader}>
                  <Text style={styles.activeStepTitle}>
                    Seleksi Teknis &{'\n'}Wawancara
                  </Text>
                  <View style={styles.sedangBerjalanPill}>
                    <Text style={styles.sedangBerjalanText}>
                      Sedang Berjalan
                    </Text>
                  </View>
                </View>

                <Text style={styles.activeStepDesc}>
                  Tim Lead Frontend Engineer sedang memvalidasi kecocokan skill
                  (React.js, Tailwind CSS, REST API). Undangan wawancara Google
                  Meet akan dikirimkan via notifikasi aplikasi POLAR.
                </Text>

                <View style={styles.targetDateRow}>
                  <Image
                    source={DETAIL_LOWONGAN_ASSETS.calendar}
                    style={styles.targetDateAsset}
                    resizeMode="contain"
                  />
                  <Text style={styles.targetDecisionText}>
                    Target Keputusan: 04 Nov 2024
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={[styles.timelineStepRow, { marginBottom: 0 }]}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.circleMutedGray}>
                <Image
                  source={DETAIL_LOWONGAN_ASSETS.stepFlag}
                  style={styles.circleGrayAsset}
                  resizeMode="contain"
                />
              </View>
            </View>

            <View style={[styles.timelineRightCol, { paddingBottom: 0 }]}>
              <View style={styles.stepHeaderRow}>
                <Text style={styles.stepTitleMuted}>Keputusan Akhir</Text>
                <Text style={styles.stepTimeMuted}>Menunggu</Text>
              </View>

              <Text style={styles.stepDescMuted}>
                Penetapan status resmi:{'\n'}•{' '}
                <Text style={styles.mutedBold}>Diterima:</Text> Penerbitan surat
                penerimaan magang (LoA) & panduan onboarding kampus.{'\n'}•{' '}
                <Text style={styles.mutedBold}>Belum Lolos:</Text> Laporan
                evaluasi keahlian & rujukan lowongan sejenis.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionTitleLeft}>
            <Image
              source={DETAIL_LOWONGAN_ASSETS.sectionDocs}
              style={styles.sectionHeaderAsset}
              resizeMode="contain"
            />
            <Text style={styles.sectionTitle}>Berkas Lamaran Terlampir</Text>
          </View>
          <Text style={styles.docCountText}>4 Dokumen</Text>
        </View>

        <TouchableOpacity
          style={styles.attachmentCard}
          activeOpacity={0.8}
          onPress={() =>
            Alert.alert(
              'Pratinjau Dokumen',
              `Berkas CV: ${cvFilename}`,
            )
          }>
          <View style={styles.iconBoxPdf}>
            <Image
              source={DETAIL_LOWONGAN_ASSETS.docPdf}
              style={[styles.attachmentLeadAsset, { tintColor: '#DC2626' }]}
              resizeMode="contain"
            />
          </View>
          <View style={styles.attachmentMeta}>
            <Text style={styles.attachmentTitle} numberOfLines={1}>
              {cvFilename}
            </Text>
            <Text style={styles.attachmentSub} numberOfLines={1}>
              Terverifikasi Akademik POLAR
            </Text>
          </View>
          <Image
            source={DETAIL_LOWONGAN_ASSETS.externalLink}
            style={styles.attachmentTrailingAsset}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.attachmentCard}
          activeOpacity={0.8}
          onPress={() => navigation?.navigate('PortfolioOverviewMahasiswa')}>
          <View style={styles.iconBoxBlue}>
            <Image
              source={DETAIL_LOWONGAN_ASSETS.docPortfolio}
              style={[styles.attachmentLeadAsset, { tintColor: '#2570A3' }]}
              resizeMode="contain"
            />
          </View>
          <View style={styles.attachmentMeta}>
            <Text style={styles.attachmentTitle} numberOfLines={1}>
              {portfolios.length} Proyek Portofolio POLAR Hub
            </Text>
            <Text style={styles.attachmentSub} numberOfLines={1}>
              {portfolios.length > 0
                ? portfolios.slice(0, 3).map(p => p.title).join(', ')
                : 'Belum ada portofolio'}
            </Text>
          </View>
          <Image
            source={DETAIL_LOWONGAN_ASSETS.chevronRight}
            style={styles.attachmentChevronAsset}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.attachmentCard}
          activeOpacity={0.8}
          onPress={() => Linking.openURL(githubUrl)}>
          <View style={styles.iconBoxTeal}>
            <Image
              source={DETAIL_LOWONGAN_ASSETS.docCode}
              style={[styles.attachmentLeadAsset, { tintColor: '#178A7C' }]}
              resizeMode="contain"
            />
          </View>
          <View style={styles.attachmentMeta}>
            <Text style={styles.attachmentTitle} numberOfLines={1}>
              {githubUrl.replace(/^https?:\/\//, '')}
            </Text>
            <Text style={styles.attachmentSub} numberOfLines={1}>
              Repositori Publik Mahasiswa
            </Text>
          </View>
          <Image
            source={DETAIL_LOWONGAN_ASSETS.linkChain}
            style={styles.attachmentTrailingAsset}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={styles.profileFooterCard}>
          <View style={styles.rpAvatarCircle}>
            <Text style={styles.rpAvatarText}>{studentInitials}</Text>
          </View>

          <View style={styles.rpMeta}>
            <Text style={styles.rpName}>{studentName}</Text>
            <Text style={styles.rpSub}>
              NPM {studentNpm} • {studentMajor}
            </Text>
          </View>

          <Image
            source={DETAIL_LOWONGAN_ASSETS.gradCap}
            style={styles.gradCapAsset}
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9FC',
  },
  scrollView: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 22 : 24,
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
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 34,
  },
  estimateBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E5F0FB',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 9,
    marginBottom: 14,
  },
  estimateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#256F9E',
  },
  estimateText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#1D4E6E',
  },
  estimateBold: {
    fontFamily: 'Inter-Bold',
    color: '#0B243B',
  },
  mainInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 18,
  },
  companyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  logoBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#EBF3FA',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  companyHeaderMeta: {
    flex: 1,
  },
  companyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 3,
  },
  companyNameText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    flexShrink: 1,
  },
  verifiedBadge: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: '#2B729E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedCheckAsset: {
    width: 9,
    height: 9,
    tintColor: '#FFFFFF',
  },
  jobTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#0B243B',
    marginBottom: 3,
    lineHeight: 22,
  },
  branchText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    lineHeight: 16,
  },
  innerGrayBox: {
    backgroundColor: '#F3F7FB',
    borderRadius: 14,
    padding: 13,
    marginBottom: 10,
  },
  innerLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 5,
  },
  innerLabelAsset: {
    width: 13,
    height: 13,
    tintColor: '#64748B',
  },
  innerBoxLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
  },
  innerBoxValueBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#0B243B',
    lineHeight: 18,
  },
  innerRegBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    padding: 13,
    marginBottom: 12,
  },
  regLeft: {
    flex: 1,
  },
  regCodeText: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontWeight: '700',
    fontSize: 13,
    color: '#0B243B',
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D6E6F4',
    gap: 6,
  },
  copyAsset: {
    width: 13,
    height: 13,
    tintColor: '#1D4E6E',
  },
  copyText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    color: '#0B243B',
  },
  submittedFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 11,
    gap: 7,
  },
  submittedCalendarAsset: {
    width: 13,
    height: 13,
    tintColor: '#64748B',
  },
  submittedDateText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    flex: 1,
  },
  semesterBold: {
    fontFamily: 'Inter-Bold',
    color: '#2570A3',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionHeaderAsset: {
    width: 17,
    height: 17,
    tintColor: '#0B243B',
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    color: '#0B243B',
  },
  stepPill: {
    backgroundColor: '#DCEBFA',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 12,
  },
  stepPillText: {
    fontFamily: 'Inter-Bold',
    fontSize: 11,
    color: '#236D9E',
  },
  timelineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 18,
  },
  timelineStepRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 12,
  },
  timelineLeftCol: {
    width: 34,
    alignItems: 'center',
  },
  circleNavySolid: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#256E9D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleWhiteAsset: {
    width: 13,
    height: 13,
    tintColor: '#FFFFFF',
  },
  lineSolidNavy: {
    flex: 1,
    width: 2,
    backgroundColor: '#256E9D',
    marginVertical: 3,
  },
  circleActiveHalo: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActiveInner: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#256E9D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lineMutedGray: {
    flex: 1,
    width: 2,
    backgroundColor: '#DCE6F0',
    marginVertical: 3,
  },
  circleMutedGray: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleGrayAsset: {
    width: 13,
    height: 13,
    tintColor: '#94A3B8',
  },
  timelineRightCol: {
    flex: 1,
    paddingBottom: 18,
  },
  stepHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 5,
  },
  stepTitleDark: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0B243B',
    flexShrink: 1,
  },
  stepTimeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#64748B',
    textAlign: 'right',
  },
  stepDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
  },
  siakadBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3FC',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 8,
    gap: 6,
  },
  siakadBadgeAsset: {
    width: 12,
    height: 12,
    tintColor: '#236D9E',
  },
  siakadBadgeText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#236D9E',
  },
  activeStepBox: {
    backgroundColor: '#EAF3FC',
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: '#D6E7F7',
  },
  activeStepHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: 7,
  },
  activeStepTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0B243B',
    flexShrink: 1,
  },
  sedangBerjalanPill: {
    backgroundColor: '#256E9D',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  sedangBerjalanText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#FFFFFF',
  },
  activeStepDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#1E293B',
    lineHeight: 18,
    marginBottom: 9,
  },
  targetDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  targetDateAsset: {
    width: 13,
    height: 13,
    tintColor: '#236D9E',
  },
  targetDecisionText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    color: '#236D9E',
  },
  stepTitleMuted: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#94A3B8',
  },
  stepTimeMuted: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#94A3B8',
  },
  stepDescMuted: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#94A3B8',
    lineHeight: 18,
  },
  mutedBold: {
    fontFamily: 'Inter-Bold',
    color: '#64748B',
  },
  docCountText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
  },
  attachmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 13,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginBottom: 11,
    gap: 12,
  },
  iconBoxPdf: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxBlue: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#E3F0FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxTeal: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#D5F3EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentLeadAsset: {
    width: 18,
    height: 18,
  },
  attachmentMeta: {
    flex: 1,
  },
  attachmentTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    color: '#0B243B',
  },
  attachmentSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  attachmentTrailingAsset: {
    width: 16,
    height: 16,
    tintColor: '#2570A3',
  },
  attachmentChevronAsset: {
    width: 14,
    height: 14,
    tintColor: '#64748B',
  },
  profileFooterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5ECF2',
    marginTop: 6,
    gap: 12,
  },
  rpAvatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#0A273B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rpAvatarText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#FFFFFF',
  },
  rpMeta: {
    flex: 1,
  },
  rpName: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    color: '#0B243B',
  },
  rpSub: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 16,
  },
  gradCapAsset: {
    width: 21,
    height: 21,
    tintColor: '#2570A3',
  },
});