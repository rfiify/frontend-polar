import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';

// ============================================================
// ASSETS
// ============================================================

// LOGO POLAR
const logoPolar = require('../assets/perusahaan/registrasiHeader/logoPolar.png');

// ICON BACK
const iconBack = require('../assets/perusahaan/registrasiHeader/iconBack.png');

// ============================================================
// TYPES
// ============================================================

type Props = {
  onBack?: () => void;
};

// ============================================================
// HEADER REGISTRASI PERUSAHAAN
// ============================================================

const RegistrasiPerusahaanHeader = ({onBack}: Props) => {
  return (
    <View style={styles.header}>

      <View style={styles.headerContent}>

        {/* ================================================== */}
        {/* TOMBOL BACK */}
        {/* ================================================== */}

        {onBack && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}>

            <Image
              source={iconBack}
              style={styles.backIcon}
              resizeMode="contain"
            />

          </TouchableOpacity>
        )}

        {/* ================================================== */}
        {/* LOGO POLAR */}
        {/* ================================================== */}

        <View style={styles.logoRow}>

          {/* LOGO POLAR DARI ASSETS */}
          <Image
            source={logoPolar}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* NAMA APLIKASI */}
          <Text style={styles.logoText}>
            POLAR
          </Text>

        </View>

      </View>

    </View>
  );
};

const styles = StyleSheet.create({

  // ==========================================================
  // HEADER
  // ==========================================================

  header: {
    height: 105,

    backgroundColor: '#FFFFFF',

    borderBottomWidth: 1,
    borderBottomColor: '#E1E7ED',

    justifyContent: 'flex-end',

    paddingHorizontal: 25,
    paddingBottom: 14,
    paddingTop: 40,
  },

  // ==========================================================
  // HEADER CONTENT
  // ==========================================================

  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // ==========================================================
  // TOMBOL BACK
  // ==========================================================

  backButton: {
    width: 28,
    height: 34,

    justifyContent: 'center',
    alignItems: 'flex-start',

    marginRight: 12,
  },

  // ==========================================================
  // ICON BACK
  // ==========================================================

  backIcon: {
    width: 22,
    height: 22,
  },

  // ==========================================================
  // LOGO ROW
  // ==========================================================

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // ==========================================================
  // LOGO
  // ==========================================================

  logo: {
    width: 40,
    height: 40,

    marginRight: 7,
  },

  // ==========================================================
  // POLAR
  // ==========================================================

  logoText: {
    color: '#062D47',

    fontSize: 20,

    fontWeight: '800',

    letterSpacing: 0.3,
  },
});

export default RegistrasiPerusahaanHeader;