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
import { ordersApi } from '../services/orders.api';

const ASSETS: Record<string, ImageSourcePropType> = {
  backArrow: require('../assets/klien/pesanan/iconBack.png'),
  clockRed: require('../assets/klien/pesanan/iconClockRed.png'),
  shieldEscrow: require('../assets/klien/pesanan/iconShieldEscrow.png'),
  verifiedCheck: require('../assets/klien/pesanan/iconVerifiedCheck.png'),
  chatBubble: require('../assets/klien/pesanan/iconChat.png'),
  milestoneDone: require('../assets/klien/pesanan/iconCheck.png'),
  milestoneSync: require('../assets/klien/pesanan/iconSync.png'),
  calendarBlue: require('../assets/klien/pesanan/iconCalendarBlue.png'),
};

const COLORS = {
  navy: '#0B2B3F',
  navyDeep: '#0F2E43',
  blue: '#1E6E9E',
  blueMid: '#1C648E',
  blueSoft: '#EEF6FC',
  blueBoxBg: '#EDF6FC',
  blueBoxBorder: '#CBE3F5',
  blueBadgeBg: '#C4E5FA',
  blueBadgeText: '#175E88',
  redBadgeBg: '#FDE4E4',
  redBadgeText: '#DC2626',
  tealDot: '#0F6B5B',
  bgPage: '#F4F7FA',
  white: '#FFFFFF',
  textPrimary: '#102330',
  textSecondary: '#5A6B77',
  textMuted: '#8494A0',
  border: '#E4EBF1',
  lineGray: '#DCE4EA',
  circleSoft: '#E3EFF8',
  circleRingSoft: '#CDE3F5',
};

const DEFAULT_DATA = {
  orderId: '#ESC-PRJ-2048',
  statusBadge: 'Proses Pengerjaan',
  deadlineBadge: '2 hari lagi',
  projectTitle: 'Desain UI/UX Mobile',
  fullProjectTitle: 'Desain UI/UX Mobile App Kopi Krakatau',
  stageSummary: 'Milestone 2 dari 3 • Sedang dikerjakan',
  escrowText: 'Dana terproteksi aman di Escrow Polinela',
  freelancerName: 'Bagus Pratama',
  freelancerInitials: 'BP',
  freelancerMajor: 'D4 TRPL Smt 7 Polinela',
  totalStagesLabel: '3 Tahap',
  milestones: [
    {
      id: 'm1',
      state: 'done' as const,
      header: 'Milestone 1 • Selesai',
      title: 'Wireframe & Riset Alur Pengguna',
    },
    {
      id: 'm2',
      state: 'active' as const,
      header: 'Milestone 2 • Sedang Dikerjakan',
      title: 'Desain UI/UX High-Fidelity & Prototipe',
      estimate: 'Estimasi selesai 2 hari lagi',
    },
    {
      id: 'm3',
      state: 'pending' as const,
      header: 'Milestone 3 • Menunggu Milestone 2',
      title: 'Selesai',
    },
  ],
  activityLogs: [
    {
      id: 'log-1',
      dotColor: COLORS.blueMid,
      title: 'Bagus Pratama memperbarui komponen layar checkout',
      time: 'Hari ini, 10:15 WIB',
    },
    {
      id: 'log-2',
      dotColor: COLORS.tealDot,
      title: 'Milestone 1 disetujui & dana tahap 1 dicairkan',
      time: '3 hari lalu',
    },
  ],
};

export default function KlienStatusPesananScreen({ navigation, route }: any) {
  const params = route?.params || {};
  const orderId = params.orderId || DEFAULT_DATA.orderId;
  const [projectTitle, setProjectTitle] = useState(
    params.projectTitle || DEFAULT_DATA.projectTitle,
  );
  const [freelancerName, setFreelancerName] = useState(
    params.freelancerName || DEFAULT_DATA.freelancerName,
  );
  const [freelancerMajor, setFreelancerMajor] = useState(
    params.freelancerMajor || DEFAULT_DATA.freelancerMajor,
  );
  const [statusBadge, setStatusBadge] = useState(DEFAULT_DATA.statusBadge);

  useEffect(() => {
    const numericId = Number(String(orderId).replace(/[^0-9]/g, ''));
    if (!numericId || Number.isNaN(numericId)) {
      return;
    }

    let mounted = true;
    const loadOrderStatus = async () => {
      try {
        const res = await ordersApi.detail(numericId);
        if (!mounted || !res?.data) {
          return;
        }
        const order: any = res.data;
        if (order.gig_title || order.title) {
          setProjectTitle(String(order.gig_title || order.title));
        }
        if (order.student_name) {
          setFreelancerName(String(order.student_name));
        }
        if (order.study_program) {
          setFreelancerMajor(String(order.study_program));
        }
        if (order.status) {
          setStatusBadge(String(order.status));
        }
      } catch {
        // Pertahankan data dari params / default
      }
    };

    loadOrderStatus();
    return () => {
      mounted = false;
    };
  }, [orderId]);

  const handleOpenChat = () => {
    navigation?.navigate?.('KlienChat', {
      orderId,
      freelancerName,
      projectTitle,
    });
  };

  const handleOpenMediation = () => {
    navigation?.navigate?.('KlienProfil', {
      orderId,
      section: 'mediasi',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.backBtn}
          onPress={() => navigation?.goBack?.()}>
          <Image
            source={ASSETS.backArrow}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Status Pesanan</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Card 1: Status & Escrow Summary */}
        <View style={styles.card}>
          <View style={styles.summaryTopRow}>
            <View style={styles.processPill}>
              <View style={styles.processDot} />
              <Text style={styles.processPillText}>
                {statusBadge}
              </Text>
            </View>

            <View style={styles.deadlinePill}>
              <Image
                source={ASSETS.clockRed}
                style={styles.deadlinePillIcon}
                resizeMode="contain"
              />
              <Text style={styles.deadlinePillText}>
                {DEFAULT_DATA.deadlineBadge}
              </Text>
            </View>
          </View>

          <Text style={styles.projectTitleText}>{projectTitle}</Text>
          <Text style={styles.stageSummaryText}>
            {DEFAULT_DATA.stageSummary}
          </Text>

          <View style={styles.cardDivider} />

          <View style={styles.escrowRow}>
            <Image
              source={ASSETS.shieldEscrow}
              style={styles.escrowIcon}
              resizeMode="contain"
            />
            <Text style={styles.escrowText}>{DEFAULT_DATA.escrowText}</Text>
          </View>
        </View>

        {/* Card 2: Assignee Info & Quick Chat */}
        <View style={styles.card}>
          <View style={styles.assigneeRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>
                {DEFAULT_DATA.freelancerInitials}
              </Text>
            </View>

            <View style={styles.assigneeInfo}>
              <View style={styles.assigneeNameRow}>
                <Text numberOfLines={1} style={styles.assigneeNameText}>
                  {freelancerName}
                </Text>
                <Image
                  source={ASSETS.verifiedCheck}
                  style={styles.verifiedIcon}
                  resizeMode="contain"
                />
              </View>
              <Text numberOfLines={1} style={styles.assigneeMajorText}>
                {freelancerMajor}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.smallChatBtn}
              onPress={handleOpenChat}>
              <Image
                source={ASSETS.chatBubble}
                style={styles.smallChatIcon}
                resizeMode="contain"
              />
              <Text style={styles.smallChatText}>Chat</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Card 3: Timeline Progres Milestone */}
        <View style={styles.card}>
          <View style={styles.timelineHeaderRow}>
            <Text style={styles.sectionCardTitle}>
              Timeline Progres Milestone
            </Text>
            <Text style={styles.timelineStageCount}>
              {DEFAULT_DATA.totalStagesLabel}
            </Text>
          </View>

          {/* Milestone 1 */}
          <View style={styles.timelineItemRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.doneCircle}>
                <Image
                  source={ASSETS.milestoneDone}
                  style={styles.doneCircleIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.connectorShort} />
            </View>

            <View style={styles.timelineRightCol}>
              <Text style={styles.doneHeaderText}>
                {DEFAULT_DATA.milestones[0].header}
              </Text>
              <Text style={styles.doneTitleText}>
                {DEFAULT_DATA.milestones[0].title}
              </Text>
            </View>
          </View>

          {/* Milestone 2 (Active Highlight Box) */}
          <View style={styles.timelineItemRow}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.activeOuterRing}>
                <View style={styles.activeInnerCircle}>
                  <Image
                    source={ASSETS.milestoneSync}
                    style={styles.activeSyncIcon}
                    resizeMode="contain"
                  />
                </View>
              </View>
              <View style={styles.connectorLong} />
            </View>

            <View style={styles.activeMilestoneBox}>
              <Text style={styles.activeHeaderText}>
                {DEFAULT_DATA.milestones[1].header}
              </Text>
              <Text style={styles.activeTitleText}>
                {DEFAULT_DATA.milestones[1].title}
              </Text>
              <View style={styles.estimateRow}>
                <Image
                  source={ASSETS.calendarBlue}
                  style={styles.estimateIcon}
                  resizeMode="contain"
                />
                <Text style={styles.estimateText}>
                  {DEFAULT_DATA.milestones[1].estimate}
                </Text>
              </View>
            </View>
          </View>

          {/* Milestone 3 */}
          <View style={[styles.timelineItemRow, styles.timelineLastRow]}>
            <View style={styles.timelineLeftCol}>
              <View style={styles.pendingOuterCircle}>
                <View style={styles.pendingInnerRing} />
              </View>
            </View>

            <View style={styles.timelineRightCol}>
              <Text style={styles.pendingHeaderText}>
                {DEFAULT_DATA.milestones[2].header}
              </Text>
              <Text style={styles.pendingTitleText}>
                {DEFAULT_DATA.milestones[2].title}
              </Text>
            </View>
          </View>
        </View>

        {/* Card 4: Log Aktivitas Terbaru */}
        <View style={styles.card}>
          <Text style={styles.activityCardTitle}>Log Aktivitas Terbaru</Text>

          {DEFAULT_DATA.activityLogs.map((log, index) => {
            const isLast = index === DEFAULT_DATA.activityLogs.length - 1;
            return (
              <View
                key={log.id}
                style={[styles.activityItem, !isLast && styles.activityBorder]}>
                <View
                  style={[styles.activityDot, { backgroundColor: log.dotColor }]}
                />
                <View style={styles.activityTextCol}>
                  <Text style={styles.activityTitle}>{log.title}</Text>
                  <Text style={styles.activityTime}>{log.time}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Area */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.primaryChatButton}
          onPress={handleOpenChat}>
          <Image
            source={ASSETS.chatBubble}
            style={styles.primaryChatIcon}
            resizeMode="contain"
          />
          <Text style={styles.primaryChatText}>
            Chat dengan {freelancerName}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.mediationLinkBtn}
          onPress={handleOpenMediation}>
          <Text style={styles.mediationLinkText}>
            Butuh Bantuan / Ajukan Mediasi
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPage,
  },

  topBar: {
    paddingTop: Platform.OS === 'android' ? 38 : 10,
    paddingBottom: 14,
    paddingHorizontal: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.textPrimary,
  },
  topBarTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 22,
    gap: 14,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    shadowColor: COLORS.navy,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },

  summaryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  processPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueBadgeBg,
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 5,
    gap: 6,
  },
  processDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.blueBadgeText,
  },
  processPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueBadgeText,
  },
  deadlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.redBadgeBg,
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 5,
    gap: 5,
  },
  deadlinePillIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.redBadgeText,
  },
  deadlinePillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.redBadgeText,
  },

  projectTitleText: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.2,
  },
  stageSummaryText: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  cardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 13,
  },
  escrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  escrowIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.tealDot,
  },
  escrowText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.tealDot,
  },

  assigneeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.4,
  },
  assigneeInfo: {
    flex: 1,
  },
  assigneeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  assigneeNameText: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    flexShrink: 1,
  },
  verifiedIcon: {
    width: 15,
    height: 15,
    tintColor: COLORS.blue,
  },
  assigneeMajorText: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  smallChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueSoft,
    borderWidth: 1,
    borderColor: COLORS.blueBoxBorder,
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  smallChatIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.navyDeep,
  },
  smallChatText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.navyDeep,
  },

  timelineHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionCardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  timelineStageCount: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  timelineItemRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  timelineLastRow: {
    alignItems: 'center',
  },
  timelineLeftCol: {
    width: 36,
    alignItems: 'center',
    marginRight: 10,
  },
  doneCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.circleSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneCircleIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.tealDot,
  },
  connectorShort: {
    flex: 1,
    width: 1.5,
    backgroundColor: COLORS.lineGray,
    marginVertical: 4,
    minHeight: 14,
  },
  activeOuterRing: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.circleRingSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeInnerCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeSyncIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.white,
  },
  connectorLong: {
    flex: 1,
    width: 1.5,
    backgroundColor: COLORS.lineGray,
    marginTop: 4,
    minHeight: 28,
  },
  pendingOuterCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.circleSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingInnerRing: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: COLORS.textMuted,
  },

  timelineRightCol: {
    flex: 1,
    paddingBottom: 14,
  },
  doneHeaderText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.tealDot,
  },
  doneTitleText: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  activeMilestoneBox: {
    flex: 1,
    backgroundColor: COLORS.blueBoxBg,
    borderWidth: 1,
    borderColor: COLORS.blueBoxBorder,
    borderRadius: 14,
    padding: 13,
    marginBottom: 14,
  },
  activeHeaderText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.blueMid,
  },
  activeTitleText: {
    marginTop: 3,
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  estimateRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  estimateIcon: {
    width: 13,
    height: 13,
    tintColor: COLORS.blueMid,
  },
  estimateText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.blueMid,
  },

  pendingHeaderText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  pendingTitleText: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },

  activityCardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 6,
  },
  activityBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 12,
    marginBottom: 8,
  },
  activityDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginTop: 6,
  },
  activityTextCol: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.textPrimary,
    lineHeight: 19,
  },
  activityTime: {
    marginTop: 3,
    fontSize: 11.5,
    color: COLORS.textMuted,
  },

  bottomBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 20 : 14,
  },
  primaryChatButton: {
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryChatIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.white,
  },
  primaryChatText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  mediationLinkBtn: {
    marginTop: 10,
    alignItems: 'center',
    paddingVertical: 2,
  },
  mediationLinkText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});