import React from 'react';
import { Image, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import KlienHeader from './components/KlienHeader';
import { klienService } from './klienService';

const avatars = [
    require('../assets/kandidat/bagusPratama.png'),
    require('../assets/kandidat/nandaPutriLestari.png'),
    require('../assets/kandidat/dimasAryaSaputra.png'),
    require('../assets/kandidat/sitiRahmawati.png'),
];

export default function KlienDetailTalentaScreen({ navigation, route }: any) {
    const talent = klienService.getTalent(route.params?.id);
    if (!talent) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <Text style={styles.notFound}>Talenta tidak ditemukan</Text>
            </SafeAreaView>
        );
    }

    const index = klienService.getTalents().findIndex(item => item.id === talent.id);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <KlienHeader title="Detail Mahasiswa" navigation={navigation} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backArrow}>‹</Text>
                    <Text style={styles.backText}>Kembali</Text>
                </TouchableOpacity>

                <View style={styles.profileCard}>
                    <View style={styles.avatarWrapper}>
                        <Image source={avatars[index >= 0 ? index : 0]} style={styles.avatar} resizeMode="cover" />
                        <View style={[styles.statusDot, !talent.available && styles.statusDotOffline]} />
                    </View>
                    <Text style={styles.name}>{talent.name}</Text>
                    <Text style={styles.major}>{talent.major}</Text>
                    <Text style={styles.university}>{talent.university}</Text>

                    <View style={[styles.statusBadge, !talent.available && styles.statusBadgeOffline]}>
                        <Text style={styles.statusText}>{talent.available ? 'Tersedia untuk proyek' : 'Sedang mengerjakan proyek'}</Text>
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>★ {talent.rating}</Text>
                            <Text style={styles.statLabel}>Rating</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>{talent.completedProjects}</Text>
                            <Text style={styles.statLabel}>Proyek selesai</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>{talent.semester}</Text>
                            <Text style={styles.statLabel}>Semester</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Tentang</Text>
                    <Text style={styles.bio}>{talent.bio}</Text>
                </View>

                <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Keahlian</Text>
                    <View style={styles.skillRow}>
                        {talent.skills.map(skill => (
                            <View key={skill} style={styles.skill}><Text style={styles.skillText}>{skill}</Text></View>
                        ))}
                    </View>
                </View>

                <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Informasi Akademik</Text>
                    <View style={styles.infoRow}><Text style={styles.infoLabel}>Pendidikan</Text><Text style={styles.infoValue}>{talent.education}</Text></View>
                    <View style={styles.infoRow}><Text style={styles.infoLabel}>Lokasi</Text><Text style={styles.infoValue}>{talent.location}</Text></View>
                    <View style={styles.infoRow}><Text style={styles.infoLabel}>Pengalaman</Text><Text style={styles.infoValue}>{talent.experience}</Text></View>
                </View>

                <View style={styles.sectionCard}>
                    <Text style={styles.sectionTitle}>Portofolio</Text>
                    {(talent.portfolio || []).map((item, portfolioIndex) => (
                        <View key={item} style={styles.portfolioRow}>
                            <View style={styles.portfolioIcon}><Text style={styles.portfolioIconText}>{portfolioIndex + 1}</Text></View>
                            <Text style={styles.portfolioText}>{item}</Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity
                    style={styles.primaryButton}
                    activeOpacity={0.85}
                    onPress={() => navigation.navigate('KlienChat', { talentId: talent.id })}>
                    <Text style={styles.primaryButtonText}>Mulai Percakapan</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.secondaryButton}
                    activeOpacity={0.85}
                    onPress={() => navigation.navigate('TawarkanProyek', { talentId: talent.id })}>
                    <Text style={styles.secondaryButtonText}>Undang ke Proyek</Text>
                </TouchableOpacity>

                <View style={{ height: 24 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F8FAFD' },
    notFound: { textAlign: 'center', marginTop: 80, color: '#596771' },
    content: { paddingHorizontal: 16, paddingBottom: 20 },
    backButton: { height: 44, flexDirection: 'row', alignItems: 'center' },
    backArrow: { color: '#286184', fontSize: 28, lineHeight: 28, marginRight: 4 },
    backText: { color: '#286184', fontSize: 14, fontWeight: '700' },
    profileCard: { backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E9EFF4', alignItems: 'center', paddingVertical: 20, paddingHorizontal: 16 },
    avatarWrapper: { width: 96, height: 96, marginBottom: 12 },
    avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: '#E7F0F6' },
    statusDot: { position: 'absolute', right: 3, bottom: 5, width: 16, height: 16, borderRadius: 8, backgroundColor: '#34A56F', borderWidth: 3, borderColor: '#FFFFFF' },
    statusDotOffline: { backgroundColor: '#98A6AF' },
    name: { color: '#062D47', fontSize: 21, fontWeight: '800' },
    major: { color: '#286184', fontSize: 13, fontWeight: '700', marginTop: 5 },
    university: { color: '#6F808C', fontSize: 12, marginTop: 3 },
    statusBadge: { backgroundColor: '#E5F6EC', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, marginTop: 10 },
    statusBadgeOffline: { backgroundColor: '#EEF1F4' },
    statusText: { color: '#2D7C57', fontSize: 11, fontWeight: '700' },
    statsRow: { width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, borderTopWidth: 1, borderTopColor: '#EDF2F5', paddingTop: 14 },
    statBox: { flex: 1, alignItems: 'center' },
    statDivider: { width: 1, height: 34, backgroundColor: '#EDF2F5' },
    statNumber: { color: '#062D47', fontSize: 17, fontWeight: '800' },
    statLabel: { color: '#7A8993', fontSize: 10, marginTop: 4 },
    sectionCard: { backgroundColor: '#FFFFFF', borderRadius: 14, borderWidth: 1, borderColor: '#E9EFF4', padding: 16, marginTop: 12 },
    sectionTitle: { color: '#062D47', fontSize: 15, fontWeight: '800', marginBottom: 10 },
    bio: { color: '#596771', fontSize: 13, lineHeight: 20 },
    skillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    skill: { backgroundColor: '#EBF4FA', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 7 },
    skillText: { color: '#286184', fontSize: 12, fontWeight: '700' },
    infoRow: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F0F4F7' },
    infoLabel: { width: 92, color: '#7A8993', fontSize: 12 },
    infoValue: { flex: 1, color: '#062D47', fontSize: 12, fontWeight: '600' },
    portfolioRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 9 },
    portfolioIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#EAF3F8', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
    portfolioIconText: { color: '#286184', fontWeight: '800', fontSize: 12 },
    portfolioText: { flex: 1, color: '#062D47', fontSize: 13, fontWeight: '600' },
    primaryButton: { height: 52, backgroundColor: '#062D47', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
    primaryButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
    secondaryButton: { height: 52, backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#062D47', alignItems: 'center', justifyContent: 'center', marginTop: 10 },
    secondaryButtonText: { color: '#062D47', fontSize: 15, fontWeight: '800' },
});
