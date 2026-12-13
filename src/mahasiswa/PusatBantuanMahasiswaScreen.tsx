import React, { useEffect, useState } from 'react';
import { reportsApi } from '../services/reports.api';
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
  const [recentReportsCount, setRecentReportsCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    reportsApi
      .mine()
      .then(res => {
        if (mounted && Array.isArray(res?.data)) {
          setRecentReportsCount(res.data.length);
        }
      })
      .catch(() => null);
    return () => {
      mounted = false;
    };
  }, []);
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

      <View style={styles.topHeader}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => navigation?.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerTitleCol}>
          <Text style={styles.topHeaderTitle}>Pusat Bantuan & Cs</Text>
          <Text style={styles.topHeaderSub}>POLAR Polinela Helpdesk</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionHeading}>Kanal Dukungan Langsung</Text>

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
    backgroundColor: '#F8FAFC',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8FC',
    paddingTop:
      Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EBF2FA',
    gap: 14,
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    color: '#0F172A',
  },
  headerTitleCol: {
    flex: 1,
  },
  topHeaderTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16.5,
    color: '#0F172A',
  },
  topHeaderSub: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0284C7',
    marginTop: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 34,
  },

  sectionHeading: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
    marginBottom: 12,
  },
  sectionHeadingNoMargin: {
    fontFamily: 'Inter-Bold',
    fontSize: 14.5,
    color: '#0F172A',
  },

  supportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    marginBottom: 20,
  },
  liveChatTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  liveChatIconSquare: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0A2942',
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
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 3,
  },
  liveChatDesc: {
    fontFamily: 'Inter-Regular',
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16.5,
  },

  startChatNavyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0A2942',
    borderRadius: 12,
    height: 44,
    gap: 8,
  },
  startChatBtnAsset: {
    width: 15,
    height: 15,
    tintColor: '#FFFFFF',
  },
  startChatBtnText: {
    fontFamily: 'Inter-Bold',
    fontSize: 13,
    color: '#FFFFFF',
  },

  supportDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  waPicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  waIconSquare: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#E6F1FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waIconAsset: {
    width: 17,
    height: 17,
    tintColor: '#0A2942',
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
    fontSize: 12.5,
    color: '#0F172A',
  },
  waVerifiedAsset: {
    width: 13,
    height: 13,
    tintColor: '#0284C7',
  },
  waSubText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#475569',
  },
  chevronRightIcon: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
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
    fontSize: 11,
    color: '#0284C7',
  },
  topicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 11,
    marginBottom: 20,
  },
  topicCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
  },
  topicIconSquare: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#E6F1FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  topicIconAsset: {
    width: 16,
    height: 16,
    tintColor: '#0A2942',
  },
  topicTitleText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    marginBottom: 4,
  },
  topicDescText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10.5,
    color: '#64748B',
    lineHeight: 15,
  },

  campusOfflineCard: {
    backgroundColor: '#EDF4FB',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DCE8F5',
    padding: 15,
  },
  campusHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 13,
  },
  campusBuildingSquare: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#DCE9F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  campusBuildingAsset: {
    width: 18,
    height: 18,
    tintColor: '#0A2942',
  },
  campusTitleCol: {
    flex: 1,
  },
  campusUnitTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 12.5,
    color: '#0F172A',
    marginBottom: 2,
  },
  campusOfflineSub: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10.5,
    color: '#0284C7',
  },

  campusInfoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginBottom: 10,
  },
  campusLeadAsset: {
    width: 14,
    height: 14,
    tintColor: '#0284C7',
    marginTop: 2,
  },
  campusInfoText: {
    fontFamily: 'Inter-Regular',
    fontSize: 11,
    color: '#334155',
    lineHeight: 16,
    flex: 1,
  },
  campusEmailLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 11,
    color: '#0284C7',
    flex: 1,
  },

  campusFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#DCE8F5',
    paddingTop: 11,
    marginTop: 4,
  },
  campusFooterVersion: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 10,
    color: '#0284C7',
  },
  campusFooterCopyright: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: '#64748B',
  },
});