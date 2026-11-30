import React, { useState } from 'react';
import { Alert, Image, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { klienService } from './klienService';

const avatars = [
    require('../assets/kandidat/bagusPratama.png'),
    require('../assets/kandidat/nandaPutriLestari.png'),
    require('../assets/kandidat/dimasAryaSaputra.png'),
    require('../assets/kandidat/sitiRahmawati.png'),
];

export default function TawarkanProyekScreen({ navigation, route }: any) {
    const talents = klienService.getTalents();
    const talentId = route?.params?.talentId;
    const talent = talents.find(item => item.id === talentId) || talents[0];
    const talentIndex = talents.findIndex(item => item.id === talent.id);
    const [title, setTitle] = useState('Pembuatan Fitur Checkout & Integrasi Midtrans untuk Marketplace UMKM Krakatau');
    const [category, setCategory] = useState('Web & Mobile Development');
    const [deadline, setDeadline] = useState('18 April 2025');
    const [budget, setBudget] = useState('Rp 4.500.000');
    const [description, setDescription] = useState('Membantu pengembangan fitur checkout & integrasi Midtrans pada website maupun aplikasi marketplace UMKM Krakatau, dilanjutkan dengan testing dan dokumentasi teknis.');
    const [attachment, setAttachment] = useState('BRD_Payment_Flow_v1.pdf');

    const submit = () => {
        if (!title.trim() || !budget.trim() || !description.trim()) {
            Alert.alert('Form belum lengkap', 'Judul, anggaran, dan deskripsi kebutuhan wajib diisi.');
            return;
        }
        navigation.navigate('PenawaranBerhasil', { talentId: talent.id, projectTitle: title, budget, deadline });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backArrow}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Tawaran Proyek</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <View style={styles.talentRow}>
                    <Image source={avatars[talentIndex >= 0 ? talentIndex : 0]} style={styles.avatar} />
                    <View style={styles.talentInfo}>
                        <Text style={styles.talentName}>{talent.name}</Text>
                        <Text style={styles.talentMajor}>{talent.major} • Smt {talent.semester} • Polinela</Text>
                        <View style={styles.verifiedRow}><View style={styles.verifiedDot}><Text style={styles.verifiedCheck}>✓</Text></View><Text style={styles.verifiedText}>Skill & Portfolio Lunak</Text></View>
                    </View>
                    <View style={styles.rating}><Text style={styles.star}>★</Text><Text style={styles.ratingText}>{talent.rating}</Text></View>
                </View>

                <Text style={styles.sectionTitle}>Judul Proyek / Fitur Target *</Text>
                <TextInput value={title} onChangeText={setTitle} multiline style={[styles.input, styles.titleInput]} />

                <Text style={styles.sectionTitle}>Kategori Proyek *</Text>
                <TouchableOpacity style={styles.selectInput} onPress={() => setCategory(category === 'Web & Mobile Development' ? 'Desain & UI/UX' : 'Web & Mobile Development')}>
                    <Text style={styles.selectText}>{category}</Text><Text style={styles.chevron}>⌄</Text>
                </TouchableOpacity>

                <View style={styles.rowFields}>
                    <View style={styles.fieldHalf}>
                        <Text style={styles.sectionTitle}>Target Tanggal Selesai *</Text>
                        <View style={styles.dateInput}><Text style={styles.inputText}>{deadline}</Text><Text style={styles.calendar}>▦</Text></View>
                    </View>
                    <View style={styles.fieldHalf}>
                        <Text style={styles.sectionTitle}>Anggaran Proyek</Text>
                        <View style={styles.budgetInput}><Text style={styles.inputText}>{budget}</Text></View>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Deskripsi Kebutuhan & Scope *</Text>
                <TextInput value={description} onChangeText={setDescription} multiline textAlignVertical="top" style={[styles.input, styles.descriptionInput]} />

                <Text style={styles.sectionTitle}>Lampiran Tambahan</Text>
                {attachment ? (
                    <View style={styles.attachmentRow}>
                        <View style={styles.pdfIcon}><Text style={styles.pdfText}>PDF</Text></View>
                        <View style={styles.attachmentInfo}><Text style={styles.attachmentName}>{attachment}</Text><Text style={styles.attachmentMeta}>2.4 MB • PDF Document</Text></View>
                        <TouchableOpacity onPress={() => setAttachment('')}><Text style={styles.removeAttachment}>×</Text></TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.uploadBox} onPress={() => setAttachment('BRD_Payment_Flow_v1.pdf')}>
                        <Text style={styles.uploadIcon}>＋</Text><Text style={styles.uploadText}>Unggah Dokumen</Text>
                    </TouchableOpacity>
                )}

                <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.chatButton} onPress={() => navigation.navigate('KlienChat', { talentId: talent.id })}>
                        <Text style={styles.chatButtonText}>💬  Chat Dulu</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.submitButton} onPress={submit}>
                        <Text style={styles.submitButtonText}>Kirim Penawaran Resmi</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F7FAFC' },
    header: { height: Platform.OS === 'android' ? 82 : 64, paddingTop: Platform.OS === 'android' ? 22 : 0, paddingHorizontal: 16, backgroundColor: '#F7FAFC', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#EDF2F5' },
    backButton: { width: 40, height: 40, justifyContent: 'center' }, backArrow: { fontSize: 32, lineHeight: 32, color: '#123447' }, headerTitle: { fontSize: 17, fontWeight: '800', color: '#123447' }, headerSpacer: { width: 40 },
    content: { paddingHorizontal: 16, paddingBottom: 28 }, talentRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#EDF2F5' }, avatar: { width: 54, height: 54, borderRadius: 27 }, talentInfo: { flex: 1, marginLeft: 10 }, talentName: { fontSize: 15, fontWeight: '800', color: '#123447' }, talentMajor: { fontSize: 10, color: '#71808A', marginTop: 3 }, verifiedRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 }, verifiedDot: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#2F83B5', alignItems: 'center', justifyContent: 'center', marginRight: 5 }, verifiedCheck: { color: '#fff', fontSize: 9, fontWeight: '800' }, verifiedText: { fontSize: 9, color: '#587C94', fontWeight: '700' }, rating: { flexDirection: 'row', alignItems: 'center' }, star: { color: '#D99B22', fontSize: 12 }, ratingText: { fontSize: 11, fontWeight: '800', color: '#123447', marginLeft: 3 },
    sectionTitle: { fontSize: 12, fontWeight: '800', color: '#123447', marginTop: 12, marginBottom: 7 }, input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E1E9EF', borderRadius: 10, paddingHorizontal: 12, color: '#263943', fontSize: 12 }, titleInput: { height: 74, paddingTop: 11, textAlignVertical: 'top' }, selectInput: { height: 48, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E1E9EF', borderRadius: 10, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, selectText: { fontSize: 12, color: '#263943' }, chevron: { fontSize: 18, color: '#71808A' }, rowFields: { flexDirection: 'row', gap: 10 }, fieldHalf: { flex: 1 }, dateInput: { height: 48, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E1E9EF', borderRadius: 10, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, budgetInput: { height: 48, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E1E9EF', borderRadius: 10, paddingHorizontal: 12, justifyContent: 'center' }, inputText: { fontSize: 11, color: '#263943' }, calendar: { color: '#71808A' }, descriptionInput: { height: 112, paddingTop: 11 }, attachmentRow: { height: 62, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E1E9EF', borderRadius: 10, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center' }, pdfIcon: { width: 38, height: 44, borderRadius: 6, backgroundColor: '#FFE9E9', alignItems: 'center', justifyContent: 'center' }, pdfText: { fontSize: 9, fontWeight: '800', color: '#D24A4A' }, attachmentInfo: { flex: 1, marginLeft: 9 }, attachmentName: { fontSize: 11, fontWeight: '700', color: '#263943' }, attachmentMeta: { fontSize: 9, color: '#83919A', marginTop: 4 }, removeAttachment: { fontSize: 23, color: '#83919A', paddingHorizontal: 8 }, uploadBox: { height: 62, borderWidth: 1, borderColor: '#CFE0EA', borderStyle: 'dashed', borderRadius: 10, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }, uploadIcon: { fontSize: 18, color: '#1D6A97', marginRight: 8 }, uploadText: { color: '#1D6A97', fontWeight: '700', fontSize: 12 }, actionRow: { flexDirection: 'row', gap: 10, marginTop: 18 }, chatButton: { flex: 1, height: 48, borderRadius: 10, borderWidth: 1, borderColor: '#CFE0EA', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }, chatButtonText: { color: '#263943', fontWeight: '700', fontSize: 11 }, submitButton: { flex: 1.45, height: 48, borderRadius: 10, backgroundColor: '#123447', alignItems: 'center', justifyContent: 'center' }, submitButtonText: { color: '#fff', fontWeight: '800', fontSize: 11 },
});
