import React, { useState } from 'react';
import { chatApi } from '../services/chat.api';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Image,
} from 'react-native';

// ============================================================
// ASSETS
// ============================================================

// FOTO KANDIDAT
const profileBagus = require('../assets/kandidat/bagusPratama.png');

// ICON
const iconBack = require('../assets/perusahaan/penawaranBerhasilTalenta/iconBack.png');
const iconCheck = require('../assets/perusahaan/penawaranBerhasilTalenta/iconCheck.png');
const iconTimer = require('../assets/perusahaan/penawaranBerhasilTalenta/iconTimer.png');
const iconPosition = require('../assets/perusahaan/penawaranBerhasilTalenta/iconPosition.png');
const iconEducation = require('../assets/perusahaan/penawaranBerhasilTalenta/iconEducation.png');
const iconChat = require('../assets/perusahaan/penawaranBerhasilTalenta/iconChat.png');

type Props = {
  navigation: any;
  route?: any;
};

const PenawaranBerhasilTalenta = ({navigation, route}: Props) => {
  const kandidat = route?.params?.kandidat;
  const talent = route?.params?.talent;
  const [openingChat, setOpeningChat] = useState(false);

  const namaKandidat =
    typeof kandidat === 'string'
      ? kandidat
      : kandidat?.nama || talent?.nama || 'Kandidat POLAR';

  // ==========================================================
  // KEMBALI KE TALENTA
  // ==========================================================

  const handleBackToTalenta = () => {
    navigation.navigate('Talenta');
  };

  // ==========================================================
  // BUKA CHAT KANDIDAT
  // ==========================================================

  const handleOpenChat = async () => {
    if (openingChat) return;
    let convId = route?.params?.conversationId;
    const recipientId =
      route?.params?.recipientId ||
      talent?.studentUserId ||
      talent?.user_id ||
      (typeof kandidat === 'object' ? kandidat?.studentUserId || kandidat?.user_id : undefined);

    if (!convId && recipientId) {
      try {
        setOpeningChat(true);
        const res = await chatApi.createConversation(recipientId);
        convId = res?.data?.id_conversation || (res as any)?.conversation_id;
      } catch {
        // Fallback: ChatDetail will try to resolve
      } finally {
        setOpeningChat(false);
      }
    }

    navigation.navigate('ChatDetail', {
      conversationId: convId,
      recipientId,
      title: namaKandidat,
      subtitle: talent?.jurusan || 'Talenta POLAR',
      kandidat:
        typeof kandidat === 'object'
          ? kandidat
          : {
              nama: namaKandidat,
              studentUserId: recipientId,
            },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* ======================================================
          HEADER
      ====================================================== */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.7}
          onPress={handleBackToTalenta}>
          <Image source={iconBack} style={styles.backIcon} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Direct Contact Offering
        </Text>
      </View>

      {/* ======================================================
          CONTENT
      ====================================================== */}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* ====================================================
            SUCCESS
        ==================================================== */}

        <View style={styles.successSection}>
          <Image
            source={iconCheck}
            style={styles.checkIcon}
          />

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />

            <Text style={styles.statusText}>
              Status: Penawaran Terkirim • Menunggu Respons
            </Text>
          </View>

          <Text style={styles.successTitle}>
            Penawaran Resmi Berhasil Dikirim!
          </Text>

          <Text style={styles.successDescription}>
            Tawaran kerja sama resmi telah diteruskan secara langsung
            ke {namaKandidat} dan disinkronisasikan dengan sistem
            kemitraan vokasi Polinela.
          </Text>
        </View>

        {/* ====================================================
            RESPONSE TIMER
        ==================================================== */}

        <View style={styles.responseCard}>
          <View style={styles.responseIconWrapper}>
            <Image
              source={iconTimer}
              style={styles.responseIcon}
            />
          </View>

          <View style={styles.responseContent}>
            <View style={styles.responseTitleRow}>
              <Text style={styles.responseTitle}>
                Batas Waktu Respons Mahasiswa
              </Text>

              <View style={styles.timerBadge}>
                <Text style={styles.timerText}>
                  71:59:41
                </Text>
              </View>
            </View>

            <Text style={styles.responseDescription}>
              Sistem memberikan 3 × 24 jam untuk meninjau
              penawaran ini.
            </Text>
          </View>
        </View>

        {/* ====================================================
            CANDIDATE
        ==================================================== */}

        <View style={styles.candidateCard}>
          <View style={styles.profileWrapper}>
            <Image
              source={profileBagus}
              style={styles.profileImage}
            />

            <View style={styles.onlineDot} />
          </View>

          <View style={styles.candidateInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.candidateName}>
                {namaKandidat}
              </Text>

              <View style={styles.statusCandidateBadge}>
                <Text style={styles.statusCandidateText}>
                  Siap Magang
                </Text>
              </View>
            </View>

            <Text style={styles.candidateMajor}>
              {talent?.jurusan || 'Mahasiswa POLAR'}
            </Text>

            <Text style={styles.candidateAcademic}>
              <Text style={styles.ipkText}>
                {talent?.rating ? `Rating ${talent.rating}` : 'Terverifikasi'}
              </Text>
              {' • '}
              {talent?.status || 'Mitra Talenta POLAR'}
            </Text>
          </View>
        </View>

        {/* ====================================================
            POSITION
        ==================================================== */}

        <View style={styles.infoCard}>
          <View style={styles.infoIconBox}>
            <Image
              source={iconPosition}
              style={styles.infoIcon}
            />
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>
              POSISI DITAWARKAN
            </Text>

            <Text style={styles.positionTitle}>
              Frontend Web Developer
            </Text>

            <Text style={styles.infoDescription}>
              Spesialisasi React.js & Tailwind CSS
            </Text>
          </View>
        </View>

        {/* ====================================================
            WORK FORMAT
        ==================================================== */}

        <View style={styles.infoCard}>
          <View style={styles.infoIconBox}>
            <Image
              source={iconEducation}
              style={styles.infoIcon}
            />
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>
              FORMAT KERJA SAMA
            </Text>

            <Text style={styles.positionTitle}>
              Magang Bersertifikat / MBKM Vokasi
            </Text>

            <Text style={styles.infoDescription}>
              Ekuivalensi Konversi 20 SKS Resmi Jurusan
            </Text>
          </View>
        </View>

        {/* ====================================================
            BUTTONS
        ==================================================== */}

        <View style={styles.actionSection}>

          {/* KEMBALI KE PENCARIAN TALENTA */}

          <TouchableOpacity
            style={styles.backToSearchButton}
            activeOpacity={0.85}
            onPress={handleBackToTalenta}>

            <Image
              source={iconBack}
              style={styles.buttonBackIcon}
            />

            <Text style={styles.backToSearchText}>
              Kembali ke Pencarian Talenta
            </Text>
          </TouchableOpacity>

          {/* BUKA CHAT KANDIDAT */}

          <TouchableOpacity
            style={styles.chatButton}
            activeOpacity={0.85}
            onPress={handleOpenChat}>

            <Image
              source={iconChat}
              style={styles.chatIcon}
            />

            <Text style={styles.chatButtonText}>
              Buka Chat POLAR dengan Kandidat
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </View>
  );
};

export default PenawaranBerhasilTalenta;

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    flexDirection: 'row',
    alignItems: 'center',

    // DITURUNKAN LAGI
    paddingTop: StatusBar.currentHeight
      ? StatusBar.currentHeight + 28
      : 52,

    paddingBottom: 16,
    paddingHorizontal: 24,

    backgroundColor: '#F8FBFF',

    borderBottomWidth: 1,
    borderBottomColor: '#EEF3F8',
  },

  backButton: {
    width: 32,
    height: 32,

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 10,
  },

  backIcon: {
    width: 25,
    height: 25,

    resizeMode: 'contain',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',

    color: '#10283A',
  },

  // ==========================================================
  // SCROLL
  // ==========================================================

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },

  // ==========================================================
  // SUCCESS
  // ==========================================================

  successSection: {
    alignItems: 'center',

    paddingHorizontal: 8,
  },

  checkIcon: {
    width: 82,
    height: 79,

    resizeMode: 'contain',

    marginTop: 2,
    marginBottom: 14,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#DCEEFF',

    paddingHorizontal: 14,
    paddingVertical: 6,

    borderRadius: 18,

    marginBottom: 12,
  },

  statusDot: {
    width: 10,
    height: 10,

    borderRadius: 5,

    backgroundColor: '#07515D',

    marginRight: 6,
  },

  statusText: {
    fontSize: 13,
    fontWeight: '600',

    color: '#315570',
  },

  successTitle: {
    fontSize: 22,
    fontWeight: '800',

    color: '#132F43',

    textAlign: 'center',

    marginBottom: 8,
  },

  successDescription: {
    fontSize: 15,
    lineHeight: 23,

    color: '#4B535A',

    textAlign: 'center',

    marginBottom: 16,
  },

  // ==========================================================
  // RESPONSE
  // ==========================================================

  responseCard: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#EAF4FF',

    borderRadius: 14,

    padding: 12,

    marginBottom: 12,
  },

  responseIconWrapper: {
    width: 44,
    height: 44,

    borderRadius: 22,

    backgroundColor: '#B8E0FF',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 10,
  },

  responseIcon: {
    width: 25,
    height: 25,

    resizeMode: 'contain',
  },

  responseContent: {
    flex: 1,
  },

  responseTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 2,
  },

  responseTitle: {
    flex: 1,

    fontSize: 14,
    fontWeight: '800',

    color: '#12344B',

    marginRight: 6,
  },

  timerBadge: {
    backgroundColor: '#D5E0EA',

    paddingHorizontal: 7,
    paddingVertical: 3,

    borderRadius: 9,
  },

  timerText: {
    fontSize: 12,
    fontWeight: '700',

    color: '#4E5C67',
  },

  responseDescription: {
    fontSize: 14,
    lineHeight: 20,

    color: '#4F555B',
  },

  // ==========================================================
  // CANDIDATE
  // ==========================================================

  candidateCard: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingVertical: 8,
    paddingHorizontal: 2,

    marginBottom: 12,
  },

  profileWrapper: {
    width: 62,
    height: 62,

    marginRight: 12,

    position: 'relative',
  },

  profileImage: {
    width: 62,
    height: 62,

    borderRadius: 31,

    resizeMode: 'cover',
  },

  onlineDot: {
    position: 'absolute',

    right: -1,
    bottom: 1,

    width: 14,
    height: 14,

    borderRadius: 7,

    backgroundColor: '#6DD6D8',

    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  candidateInfo: {
    flex: 1,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginBottom: 2,
  },

  candidateName: {
    flexShrink: 1,

    fontSize: 20,
    fontWeight: '800',

    color: '#102A3D',

    marginRight: 8,
  },

  statusCandidateBadge: {
    backgroundColor: '#B8E0F6',

    paddingHorizontal: 9,
    paddingVertical: 4,

    borderRadius: 12,
  },

  statusCandidateText: {
    fontSize: 12,
    fontWeight: '600',

    color: '#2F6785',
  },

  candidateMajor: {
    fontSize: 14,

    color: '#50565C',

    marginBottom: 2,
  },

  candidateAcademic: {
    fontSize: 13,

    color: '#1C638A',
  },

  ipkText: {
    fontWeight: '700',
  },

  // ==========================================================
  // INFO CARD
  // ==========================================================

  infoCard: {
    flexDirection: 'row',

    backgroundColor: '#EAF4FF',

    borderRadius: 12,

    padding: 12,

    marginBottom: 10,
  },

  infoIconBox: {
    width: 40,
    height: 40,

    borderRadius: 9,

    backgroundColor: '#D3EAFC',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 10,
  },

  infoIcon: {
    width: 23,
    height: 23,

    resizeMode: 'contain',
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 13,
    fontWeight: '700',

    letterSpacing: 0.5,

    color: '#5B6269',

    marginBottom: 4,
  },

  positionTitle: {
    fontSize: 17,
    fontWeight: '700',

    color: '#122E42',

    marginBottom: 2,
  },

  infoDescription: {
    fontSize: 14,
    lineHeight: 19,

    color: '#4E555B',
  },

  // ==========================================================
  // ACTION
  // ==========================================================

  actionSection: {
    // DITURUNKAN AGAR TIDAK MEpet DENGAN CARD FORMAT KERJA SAMA
    marginTop: 18,
  },

  backToSearchButton: {
    minHeight: 58,

    borderRadius: 14,

    backgroundColor: '#173F5D',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 16,

    marginBottom: 10,
  },

  buttonBackIcon: {
    width: 22,
    height: 22,

    resizeMode: 'contain',

    marginRight: 6,

    tintColor: '#FFFFFF',
  },

  backToSearchText: {
    fontSize: 16,
    fontWeight: '700',

    color: '#FFFFFF',
  },

  chatButton: {
    minHeight: 58,

    borderRadius: 14,

    backgroundColor: '#D0E8FC',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    paddingHorizontal: 16,
  },

  chatIcon: {
    width: 23,
    height: 23,

    resizeMode: 'contain',

    marginRight: 7,
  },

  chatButtonText: {
    fontSize: 16,
    fontWeight: '700',

    color: '#0E3048',
  },
});