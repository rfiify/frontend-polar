import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
  Linking,
} from 'react-native';

type Props = {
  navigation?: any;
  route?: any;
};

export default function PusatBantuanMahasiswaScreen({ navigation }: Props) {
  const handleStartLiveChat = () => {
    navigation?.navigate('LiveChatHelpdeskMahasiswa', {
      topic: 'Kendala Pencairan Honor',
    });
  };

  const handleOpenWhatsApp = () => {
    Linking.openURL('https://wa.me/6281278907652').catch(() => {
      Alert.alert(
        'WhatsApp PIC Resmi',
        'Unit Kerja Sama (+62 812-7890-POLAR)',
      );
    });
  };

  const handleSelectTopic = (topicTitle: string) => {
    navigation?.navigate('LiveChatHelpdeskMahasiswa', {
      topic: topicTitle,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FC" />

      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Image
            source={require('../assets/Mahasiswa/ic-back.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={styles.headerTitleCol}>
          <Text style={styles.topHeaderTitle}>Pusat Bantuan & Cs</Text>
          <Text style={styles.topHeaderSub}>POLAR Polinela Helpdesk</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionHeading}>Kanal Dukungan Langsung</Text>

        {/* Live Chat & WhatsApp Card */}
        <View style={styles.supportCard}>
          <View style={styles.liveChatTopRow}>
            <View style={styles.liveChatIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/mail.png')}
                style={styles.liveChatIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.liveChatMetaCol}>
              <Text style={styles.liveChatTitle}>Live Chat CS POLAR</Text>
              <Text style={styles.liveChatDesc}>
                Terhubung langsung dengan staf Customer Care Polinela dalam
                hitungan detik.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.startChatNavyBtn}
            activeOpacity={0.85}
            onPress={handleStartLiveChat}>
            <Image
              source={require('../assets/Mahasiswa/mail.png')}
              style={styles.startChatBtnAsset}
              resizeMode="contain"
            />
            <Text style={styles.startChatBtnText}>Mulai Chat Sekarang</Text>
          </TouchableOpacity>

          <View style={styles.supportDivider} />

          <TouchableOpacity
            style={styles.waPicRow}
            activeOpacity={0.8}
            onPress={handleOpenWhatsApp}>
            <View style={styles.waIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/mail.png')}
                style={styles.waIconAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.waMetaCol}>
              <View style={styles.waTitleRow}>
                <Text style={styles.waTitleText}>WhatsApp PIC Resmi</Text>
                <Image
                  source={require('../assets/Mahasiswa/tamengceklis.png')}
                  style={styles.waVerifiedAsset}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.waSubText} numberOfLines={1}>
                Unit Kerja Sama (+62 812-7890-POLAR)
              </Text>
            </View>

            <Text style={styles.chevronRightIcon}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Pilih Topik Kendala */}
        <View style={styles.topicHeaderRow}>
          <Text style={styles.sectionHeadingNoMargin}>Pilih Topik Kendala</Text>
          <Text style={styles.categoryCountBlue}>4 Kategori</Text>
        </View>

        <View style={styles.topicGrid}>
          <TouchableOpacity
            style={styles.topicCard}
            activeOpacity={0.82}
            onPress={() => handleSelectTopic('Escrow & Bayar')}>
            <View style={styles.topicIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/wallet.png')}
                style={styles.topicIconAsset}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.topicTitleText}>Escrow & Bayar</Text>
            <Text style={styles.topicDescText} numberOfLines={3}>
              Pencairan tertahan, faktur pajak, gagal top-...
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.topicCard}
            activeOpacity={0.82}
            onPress={() => handleSelectTopic('Proyek & Mediasi')}>
            <View style={styles.topicIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/briefcase.png')}
                style={styles.topicIconAsset}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.topicTitleText}>Proyek & Mediasi</Text>
            <Text style={styles.topicDescText} numberOfLines={3}>
              Revisi macet, komplain hasil, lewat deadline
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.topicCard}
            activeOpacity={0.82}
            onPress={() => handleSelectTopic('Akun & Verifikasi')}>
            <View style={styles.topicIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/user-badge.png')}
                style={styles.topicIconAsset}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.topicTitleText}>Akun & Verifikasi</Text>
            <Text style={styles.topicDescText} numberOfLines={3}>
              Validasi NIM mahasiswa, NIB UMKM, reset 2FA
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.topicCard}
            activeOpacity={0.82}
            onPress={() => handleSelectTopic('SPK & Kemitraan')}>
            <View style={styles.topicIconSquare}>
              <Image
                source={require('../assets/Mahasiswa/document.png')}
                style={styles.topicIconAsset}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.topicTitleText}>SPK & Kemitraan</Text>
            <Text style={styles.topicDescText} numberOfLines={3}>
              Legalitas MoU kampus, SKB PKL, kontrak digital
            </Text>
          </TouchableOpacity>
        </View>

        {/* Layanan Pendampingan Offline */}
        <View style={styles.campusOfflineCard}>
          <View style={styles.campusHeaderRow}>
            <View style={styles.campusBuildingSquare}>
              <Image
                source={require('../assets/Mahasiswa/office.png')}
                style={styles.campusBuildingAsset}
                resizeMode="contain"
              />
            </View>

            <View style={styles.campusTitleCol}>
              <Text style={styles.campusUnitTitle}>
                Unit Kerja Sama & Pusat Karier Polinela
              </Text>
              <Text style={styles.campusOfflineSub}>
                Layanan Pendampingan Offline
              </Text>
            </View>
          </View>

          <View style={styles.campusInfoRow}>
            <Image
              source={require('../assets/Mahasiswa/location.png')}
              style={styles.campusLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.campusInfoText}>
              Gedung Utama Lt. 2, Kampus Politeknik Negeri Lampung, Jl.
              Soekarno-Hatta No. 10, Rajabasa, Bandar Lampung 35144.
            </Text>
          </View>

          <View style={styles.campusInfoRow}>
            <Image
              source={require('../assets/Mahasiswa/calendar.png')}
              style={styles.campusLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.campusInfoText}>
              Layanan Tatap Muka: Senin - Jumat (08:30 - 16:00 WIB)
            </Text>
          </View>

          <TouchableOpacity
            style={styles.campusInfoRow}
            activeOpacity={0.75}
            onPress={() =>
              Linking.openURL('mailto:helpdesk@polar.polinela.ac.id')
            }>
            <Image
              source={require('../assets/Mahasiswa/mail.png')}
              style={styles.campusLeadAsset}
              resizeMode="contain"
            />
            <Text style={styles.campusEmailLink}>
              helpdesk@polar.polinela.ac.id
            </Text>
          </TouchableOpacity>

          <View style={styles.campusFooterRow}>
            <Text style={styles.campusFooterVersion}>
              Portal Bantuan Resmi V.2.4
            </Text>
            <Text style={styles.campusFooterCopyright}>
              © 2024 POLAR Polinela
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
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

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 12 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E4EBF2',
    gap: 13,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 21,
    height: 21,
    tintColor: '#0F172A',
  },
  headerTitleCol: {
    flex: 1,
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  topHeaderSub: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '700',
    color: '#0284C7',
    marginTop: 1.5,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 34,
  },

  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },
  sectionHeadingNoMargin: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
  },

  supportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 16,
    marginBottom: 22,
  },
  liveChatTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  liveChatIconSquare: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#06263D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveChatIconAsset: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  liveChatMetaCol: {
    flex: 1,
  },
  liveChatTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 3,
  },
  liveChatDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 13,
    color: '#475569',
    lineHeight: 18.5,
  },

  startChatNavyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#06263D',
    borderRadius: 13,
    height: 48,
    gap: 8,
  },
  startChatBtnAsset: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
  startChatBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  supportDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 13,
  },
  waPicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  waIconSquare: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waIconAsset: {
    width: 17,
    height: 17,
    tintColor: '#06263D',
  },
  waMetaCol: {
    flex: 1,
  },
  waTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  waTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  waVerifiedAsset: {
    width: 14,
    height: 14,
    tintColor: '#0284C7',
  },
  waSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#475569',
  },
  chevronRightIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 21,
    color: '#64748B',
  },

  topicHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  categoryCountBlue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0284C7',
  },
  topicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 11,
    marginBottom: 22,
  },
  topicCard: {
    width: '48.6%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E4EBF2',
    padding: 14,
  },
  topicIconSquare: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
  },
  topicIconAsset: {
    width: 17,
    height: 17,
    tintColor: '#06263D',
  },
  topicTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  topicDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: '#64748B',
    lineHeight: 17,
  },

  campusOfflineCard: {
    backgroundColor: '#EDF4FB',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DCE8F5',
    padding: 16,
  },
  campusHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  campusBuildingSquare: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#DCE9F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  campusBuildingAsset: {
    width: 19,
    height: 19,
    tintColor: '#06263D',
  },
  campusTitleCol: {
    flex: 1,
  },
  campusUnitTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 2,
  },
  campusOfflineSub: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12,
    fontWeight: '700',
    color: '#0284C7',
  },

  campusInfoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 11,
  },
  campusLeadAsset: {
    width: 15,
    height: 15,
    tintColor: '#0284C7',
    marginTop: 2,
  },
  campusInfoText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12.5,
    color: '#334155',
    lineHeight: 18,
    flex: 1,
  },
  campusEmailLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0284C7',
    flex: 1,
  },

  campusFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#DCE8F5',
    paddingTop: 12,
    marginTop: 4,
  },
  campusFooterVersion: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0284C7',
  },
  campusFooterCopyright: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#64748B',
  },
});