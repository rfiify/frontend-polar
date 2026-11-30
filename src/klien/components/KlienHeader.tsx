import React from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const bell = require('../../assets/iconBell.png');
const profile = require('../../assets/iconProfile.png');

export default function KlienHeader({ navigation }: { title?: string; navigation: any }) {
    return (
        <View style={styles.header}>
            <View style={styles.brandGroup}>
                <Text style={styles.brandWordmark}>POLAR</Text>
                <View style={styles.klienPill}><Text style={styles.klienPillText}>KLIEN</Text></View>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.iconButton} activeOpacity={0.8} onPress={() => navigation.navigate('KlienNotifikasi')}>
                    <Image source={bell} style={styles.iconImage} resizeMode="contain" /><View style={styles.notifDot} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.avatarButton} activeOpacity={0.8} onPress={() => navigation.navigate('KlienProfil')}>
                    <Image source={profile} style={styles.avatarImage} resizeMode="contain" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: { height: Platform.OS === 'android' ? 82 : 60, paddingTop: Platform.OS === 'android' ? 22 : 0, paddingHorizontal: 18, backgroundColor: '#F9FBFC', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    brandGroup: { flexDirection: 'row', alignItems: 'center' },
    brandWordmark: { fontSize: 20, fontWeight: '900', color: '#0B2433', letterSpacing: 0.4 },
    klienPill: { marginLeft: 8, backgroundColor: '#D8EEF8', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
    klienPillText: { fontSize: 10, fontWeight: '800', color: '#1A638E', letterSpacing: 0.5 },
    actions: { flexDirection: 'row', alignItems: 'center' },
    iconButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', marginRight: 8, position: 'relative' },
    iconImage: { width: 21, height: 21, tintColor: '#13222C' },
    notifDot: { position: 'absolute', top: 6, right: 7, width: 7, height: 7, borderRadius: 4, backgroundColor: '#E03131' },
    avatarButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#123447', alignItems: 'center', justifyContent: 'center' },
    avatarImage: { width: 19, height: 19, tintColor: '#FFFFFF' },
});
