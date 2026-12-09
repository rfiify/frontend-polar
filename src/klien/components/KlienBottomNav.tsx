import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const navHome = require('../../assets/navbar/navHome.png');
const navPesanan = require('../../assets/perusahaan/iconList.png');
const navChat = require('../../assets/navbar/navChat.png');
const navProfile = require('../../assets/navbar/navProfile.png');

const ROUTES = [
    { key: 'DashboardKlien', label: 'Beranda', icon: navHome },
    { key: 'KlienPesanan', label: 'Pesanan', icon: navPesanan },
    { key: 'KlienChat', label: 'Chat', icon: navChat, unread: true },
    { key: 'KlienLaporan', label: 'Laporan', icon: require('../../assets/perusahaan/iconApplicant.png') },
    { key: 'KlienProfil', label: 'Akun', icon: navProfile },
];

export default function KlienBottomNav({ navigation, active }: { navigation: any; active: string }) {
    const navigate = (route: string) => {
        if (route === active) return;
        navigation.navigate(route);
    };

    return (
        <View style={styles.nav}>
            {ROUTES.map(item => {
                const isActive = active === item.key;
                return (
                    <TouchableOpacity
                        key={item.key}
                        style={styles.item}
                        activeOpacity={0.8}
                        onPress={() => navigate(item.key)}>
                        <View style={styles.iconWrap}>
                            <Image
                                source={item.icon}
                                style={[styles.icon, isActive && styles.activeIcon]}
                                resizeMode="contain"
                            />
                            {item.unread ? <View style={styles.unreadDot} /> : null}
                        </View>
                        <Text style={[styles.text, isActive && styles.activeText]}>{item.label}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    nav: { height: 68, flexDirection: 'row', backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E7EEF3', paddingHorizontal: 8, paddingTop: 6, paddingBottom: 8 },
    item: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    iconWrap: { width: 30, height: 24, alignItems: 'center', justifyContent: 'center', position: 'relative' },
    icon: { width: 21, height: 21, tintColor: '#6E7D88' },
    activeIcon: { tintColor: '#0B2B3F' },
    text: { fontSize: 10.5, color: '#6E7D88', marginTop: 2 },
    activeText: { color: '#0B2B3F', fontWeight: '800' },
    unreadDot: { position: 'absolute', top: -2, right: 1, width: 9, height: 9, borderRadius: 5, backgroundColor: '#C92A2A', borderWidth: 1.5, borderColor: '#FFFFFF' },
});