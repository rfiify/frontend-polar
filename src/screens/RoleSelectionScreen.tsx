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

const ASSETS: Record<string, ImageSourcePropType> = {
  logoPolar: require('../assets/role/logoPolar.png'),
  iconMahasiswa: require('../assets/role/iconMahasiswa.png'),
  iconClient: require('../assets/role/iconClient.png'),
  iconPerusahaan: require('../assets/role/iconPerusahaan.png'),
  iconChevronRight: require('../assets/role/iconChevronRight.png'),
};

const COLORS = {
  background: '#F4F7FA',
  white: '#FFFFFF',
  navy: '#082A42',
  navyDeep: '#062D47',
  textSecondary: '#586975',
  border: '#E6EEF4',
  welcomeBg: '#EEF5FB',
  welcomeBorder: '#DCEAF5',
  blueSoft: '#E3EFF8',
  cyanSoft: '#DFF2F2',
  accentBlue: '#1D5F8A',
  accentCyan: '#1A7377',
  stepBadgeBg: '#D8ECFA',
  stepBadgeText: '#1D5F8A',
  chevronTint: '#4A697E',
};

type RoleCardProps = {
  title: string;
  description: string;
  icon: ImageSourcePropType;
  iconBackground: string;
  iconTint: string;
  onPress: () => void;
};

const RoleCard = ({
  title,
  description,
  icon,
  iconBackground,
  iconTint,
  onPress,
}: RoleCardProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      style={styles.roleCard}
      onPress={onPress}>
      <View
        style={[
          styles.roleIconContainer,
          { backgroundColor: iconBackground },
        ]}>
        <Image
          source={icon}
          style={[styles.roleIconImage, { tintColor: iconTint }]}
          resizeMode="contain"
        />
      </View>

      <View style={styles.roleContent}>
        <Text style={styles.roleName}>{title}</Text>
        <Text style={styles.roleDescription} numberOfLines={2}>
          {description}
        </Text>
      </View>

      <View style={styles.arrowCircle}>
        <Image
          source={ASSETS.iconChevronRight}
          style={styles.arrowImage}
          resizeMode="contain"
        />
      </View>
    </TouchableOpacity>
  );
};

export default function RoleSelectionScreen({ navigation }: any) {
  const handleMahasiswa = () => {
    navigation.navigate('LoginMahasiswa');
  };

  const handleClient = () => {
    navigation.navigate('LoginKlien');
  };

  const handlePerusahaan = () => {
    navigation.navigate('LoginPerusahaan');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.white}
        translucent={false}
      />

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={ASSETS.logoPolar}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>POLAR</Text>
        </View>

        <View style={styles.portalContainer}>
          <View style={styles.portalDot} />
          <Text style={styles.portalText}>PORTAL</Text>
        </View>
      </View>

      {/* Main Scroll Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Selamat Datang di POLAR</Text>
          <Text style={styles.welcomeDescription}>
            Platform freelance dan peluang kerja untuk menghubungkan mahasiswa
            bertalenta dengan ekosistem profesional masa depan.
          </Text>
        </View>

        {/* Role Section Header */}
        <View style={styles.roleHeader}>
          <Text style={styles.roleTitle}>Masuk Sebagai</Text>
          <View style={styles.stepBadge}>
            <Text style={styles.stepText}>Langkah 1/2</Text>
          </View>
        </View>

        <Text style={styles.roleSubtitle}>
          Pilih jenis akun yang ingin kamu gunakan untuk melanjutkan sesi.
        </Text>

        {/* Role Cards */}
        <View style={styles.roleList}>
          <RoleCard
            title="Mahasiswa"
            description="Temukan peluang kerja proyek, bangun portofolio, dan tawarkan keahlian."
            icon={ASSETS.iconMahasiswa}
            iconBackground={COLORS.blueSoft}
            iconTint={COLORS.accentBlue}
            onPress={handleMahasiswa}
          />

          <RoleCard
            title="Client"
            description="Temukan mahasiswa dengan keahlian yang terkurasi untuk proyek."
            icon={ASSETS.iconClient}
            iconBackground={COLORS.cyanSoft}
            iconTint={COLORS.accentCyan}
            onPress={handleClient}
          />

          <RoleCard
            title="Perusahaan"
            description="Akses talenta vokasi siap industri untuk kebutuhan magang dan rekrutmen."
            icon={ASSETS.iconPerusahaan}
            iconBackground={COLORS.blueSoft}
            iconTint={COLORS.accentBlue}
            onPress={handlePerusahaan}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingTop: Platform.OS === 'android' ? 56 : 24,
    paddingBottom: 15,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  logoText: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  portalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  portalDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.navyDeep,
  },
  portalText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 34,
    backgroundColor: COLORS.background,
    flexGrow: 1,
  },

  welcomeCard: {
    padding: 22,
    borderRadius: 18,
    backgroundColor: COLORS.welcomeBg,
    borderWidth: 1,
    borderColor: COLORS.welcomeBorder,
  },
  welcomeTitle: {
    color: COLORS.navy,
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 35,
    marginBottom: 10,
  },
  welcomeDescription: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },

  roleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  roleTitle: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '800',
  },
  stepBadge: {
    backgroundColor: COLORS.stepBadgeBg,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  stepText: {
    color: COLORS.stepBadgeText,
    fontSize: 12.5,
    fontWeight: '700',
  },

  roleSubtitle: {
    marginTop: 6,
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },

  roleList: {
    marginTop: 14,
    gap: 12,
  },

  roleCard: {
    minHeight: 96,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  roleIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  roleIconImage: {
    width: 28,
    height: 28,
  },

  roleContent: {
    flex: 1,
  },
  roleName: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  roleDescription: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
    lineHeight: 19.5,
  },

  arrowCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  arrowImage: {
    width: 16,
    height: 16,
    tintColor: COLORS.chevronTint,
  },
});