import React from 'react';
import { Image, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { klienService } from './klienService';

const avatars = [
    require('../assets/kandidat/bagusPratama.png'),
    require('../assets/kandidat/nandaPutriLestari.png'),
    require('../assets/kandidat/dimasAryaSaputra.png'),
    require('../assets/kandidat/sitiRahmawati.png'),
];

export default function PenawaranBerhasilScreen({ navigation, route }: any) {
    const talents = klienService.getTalents();
    const talent = talents.find(item => item.id === route?.params?.talentId) || talents[0];
    const talentIndex = talents.findIndex(item => item.id === talent.id);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={styles.backArrow}>‹</Text></TouchableOpacity>
                <Text style={styles.headerTitle}>Penawaran</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <View style={styles.successIcon}><View style={styles.successRing}><Text style={styles.successCheck}>✓</Text></View></View>
                <View style={styles.successBadge}><Text style={styles.successBadgeText}>Terkirim • Menunggu Respons</Text></View>
                <Text style={styles.title}>Penawaran Proyek{`\n`}Berhasil Dikirim!</Text>
                <Text style={styles.description}>Penawaran resmi telah dikirim kepada {talent.name} dan akan masuk ke notifikasi serta riwayat tawaran POLAR.</Text>

                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Ringkasan Penawaran</Text>
                    <View style={styles.projectRow}>
                        <View style={styles.projectIcon}><Text style={styles.projectIconText}>📄</Text></View>
                        <View style={styles.projectInfo}>
                            <Text style={styles.projectTitle}>{route?.params?.projectTitle || 'Pembuatan Fitur Checkout & Integrasi Midtrans'}</Text>
                            <Text style={styles.projectMeta}>Deadline: <Text style={styles.projectMetaBold}>{route?.params?.deadline || '18 April 2025'}</Text></Text>
                            <Text style={styles.projectBudget}>{route?.params?.budget || 'Rp 4.500.000'}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.talentCard}>
                    <Image source={avatars[talentIndex >= 0 ? talentIndex : 0]} style={styles.avatar} />
                    <View style={styles.talentInfo}>
                        <View style={styles.talentNameRow}><Text style={styles.talentName}>{talent.name}</Text><View style={styles.verified}><Text style={styles.verifiedText}>✓ Verified Talent</Text></View></View>
                        <Text style={styles.talentMajor}>{talent.major} • Smt {talent.semester} • Polinela</Text>
                        <View style={styles.ratingRow}><Text style={styles.star}>★ {talent.rating}</Text><Text style={styles.reviewCount}>({talent.completedProjects + 6} Ulasan Hilir)</Text></View>
                    </View>
                </View>

                <View style={styles.processCard}>
                    <View style={styles.processTitleRow}><View style={styles.rincianIcon}><Text style={styles.rincianIconText}>▥</Text></View><Text style={styles.processTitle}>Rincian Kesesuaian Proyek</Text></View>
                    <View style={styles.processItem}><View style={styles.processDot} /><View style={styles.processTextWrap}><Text style={styles.processItemTitle}>Pembayaran Fitur</Text><Text style={styles.processItemDesc}>Versi MVP: Rp 4.500.000</Text></View></View>
                    <View style={styles.processItem}><View style={styles.processDot} /><View style={styles.processTextWrap}><Text style={styles.processItemTitle}>Pembayaran dilanjutkan ke escrow aman</Text><Text style={styles.processItemDesc}>Dana dibayarkan setelah penyelesaian milestone dan persetujuan klien.</Text></View></View>
                    <View style={styles.processItem}><View style={styles.processDot} /><View style={styles.processTextWrap}><Text style={styles.processItemTitle}>Tahapan & Garansi Sistem POLAR</Text><Text style={styles.processItemDesc}>Bayaran diteruskan sesuai milestone. Klaim revisi dan perlindungan escrow tersedia melalui sistem POLAR.</Text></View></View>
                </View>

                <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('DashboardKlien')}><Text style={styles.primaryButtonText}>Oke</Text></TouchableOpacity>
                <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('KlienChat', { talentId: talent.id })}><Text style={styles.secondaryButtonText}>Kembali ke Beranda Klien</Text></TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F7FAFC' }, header: { height: Platform.OS === 'android' ? 82 : 64, paddingTop: Platform.OS === 'android' ? 22 : 0, paddingHorizontal: 16, backgroundColor: '#F7FAFC', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#EDF2F5' }, backButton: { width: 40, height: 40, justifyContent: 'center' }, backArrow: { fontSize: 32, lineHeight: 32, color: '#123447' }, headerTitle: { fontSize: 17, fontWeight: '800', color: '#123447' }, headerSpacer: { width: 40 }, content: { alignItems: 'center', paddingHorizontal: 16, paddingBottom: 30 }, successIcon: { width: 82, height: 82, borderRadius: 41, backgroundColor: '#EDF4F8', alignItems: 'center', justifyContent: 'center', marginTop: 24 }, successRing: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#123447', alignItems: 'center', justifyContent: 'center' }, successCheck: { color: '#fff', fontSize: 31, fontWeight: '800' }, successBadge: { backgroundColor: '#EBF4FA', borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5, marginTop: -8 }, successBadgeText: { color: '#527891', fontSize: 9, fontWeight: '800' }, title: { textAlign: 'center', fontSize: 22, fontWeight: '900', color: '#123447', marginTop: 12, lineHeight: 29 }, description: { textAlign: 'center', fontSize: 11, color: '#657581', lineHeight: 18, marginTop: 8, paddingHorizontal: 14 }, summaryCard: { width: '100%', backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E1E9EF', padding: 12, marginTop: 16 }, summaryLabel: { fontSize: 11, fontWeight: '800', color: '#123447', marginBottom: 9 }, projectRow: { flexDirection: 'row' }, projectIcon: { width: 42, height: 42, borderRadius: 8, backgroundColor: '#EDF4F8', alignItems: 'center', justifyContent: 'center' }, projectIconText: { fontSize: 18 }, projectInfo: { flex: 1, marginLeft: 10 }, projectTitle: { fontSize: 11, fontWeight: '800', color: '#263943' }, projectMeta: { fontSize: 9, color: '#7B8993', marginTop: 4 }, projectMetaBold: { fontWeight: '700', color: '#263943' }, projectBudget: { fontSize: 10, fontWeight: '800', color: '#123447', marginTop: 4 }, talentCard: { width: '100%', height: 72, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E1E9EF', paddingHorizontal: 10, marginTop: 10, flexDirection: 'row', alignItems: 'center' }, avatar: { width: 48, height: 48, borderRadius: 24 }, talentInfo: { flex: 1, marginLeft: 9 }, talentNameRow: { flexDirection: 'row', alignItems: 'center' }, talentName: { fontSize: 12, fontWeight: '800', color: '#263943' }, verified: { backgroundColor: '#EDF4F8', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3, marginLeft: 5 }, verifiedText: { fontSize: 8, color: '#587C94', fontWeight: '700' }, talentMajor: { fontSize: 9, color: '#71808A', marginTop: 3 }, ratingRow: { flexDirection: 'row', marginTop: 4 }, star: { fontSize: 9, color: '#D99B22', fontWeight: '800' }, reviewCount: { fontSize: 8, color: '#71808A', marginLeft: 5 }, processCard: { width: '100%', backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E1E9EF', padding: 12, marginTop: 10 }, processTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 }, rincianIcon: { width: 28, height: 28, borderRadius: 6, backgroundColor: '#EDF4F8', alignItems: 'center', justifyContent: 'center', marginRight: 8 }, rincianIconText: { color: '#507891', fontWeight: '800' }, processTitle: { fontSize: 11, fontWeight: '800', color: '#263943' }, processItem: { flexDirection: 'row', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#F0F4F6' }, processDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#2F83B5', marginTop: 5, marginRight: 8 }, processTextWrap: { flex: 1 }, processItemTitle: { fontSize: 10, fontWeight: '800', color: '#263943' }, processItemDesc: { fontSize: 9, color: '#71808A', lineHeight: 14, marginTop: 3 }, primaryButton: { width: '100%', height: 50, borderRadius: 10, backgroundColor: '#123447', alignItems: 'center', justifyContent: 'center', marginTop: 16 }, primaryButtonText: { color: '#fff', fontSize: 14, fontWeight: '800' }, secondaryButton: { height: 44, alignItems: 'center', justifyContent: 'center' }, secondaryButtonText: { fontSize: 10, color: '#71808A' }
});
