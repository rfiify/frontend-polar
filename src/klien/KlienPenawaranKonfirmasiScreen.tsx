import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ordersApi } from '../services/orders.api';

export default function KlienPenawaranKonfirmasiScreen({ navigation, route }: any) {
    const revision = route?.params?.revision;
    const orderId = route?.params?.orderId;
    const [order, setOrder] = useState<any>(null);

    useEffect(() => {
        if (!orderId) return;
        let mounted = true;
        ordersApi.detail(orderId).then(res => {
            if (mounted && res?.data) setOrder(res.data);
        }).catch(() => null);
        return () => { mounted = false; };
    }, [orderId]);

    const projectTitle = order?.title || route?.params?.projectTitle || 'Proyek POLAR';
    const clientName = order?.client_name || route?.params?.clientName || 'Klien POLAR';
    const studentName = order?.student_name || route?.params?.freelancerName || 'Mahasiswa POLAR';
    const amountText = order?.total_amount ? `Rp ${Number(order.total_amount).toLocaleString('id-ID')}` : (route?.params?.amount || '-');

    return <SafeAreaView style={styles.safe}><StatusBar barStyle="dark-content" /><View style={styles.header}><View style={styles.headerSpacer} /><Text style={styles.headerTitle}>Konfirmasi</Text><View style={styles.headerSpacer} /></View>
        <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.successIcon}><View style={styles.successRing}><Text style={styles.successText}>{revision ? '↻' : '✓'}</Text></View></View>
            <Text style={styles.title}>{revision ? 'Revisi Berhasil Dikirim' : 'Review Berhasil Disetujui'}</Text>
            <Text style={styles.subtitle}>{revision ? 'Permintaan revisi telah dikirim kepada mahasiswa.' : 'Deliverable telah disetujui dan proses pembayaran milestone dapat dilanjutkan.'}</Text>
            <View style={styles.summary}><Text style={styles.summaryTitle}>Ringkasan Pesanan</Text><Text style={styles.project}>{projectTitle}</Text><View style={styles.row}><Text style={styles.label}>Klien</Text><Text style={styles.value}>{clientName}</Text></View><View style={styles.row}><Text style={styles.label}>Freelancer</Text><Text style={styles.value}>{studentName} • Verified Talent</Text></View><View style={styles.row}><Text style={styles.label}>Status</Text><Text style={styles.value}>{order?.status || (revision ? 'REVISION_REQUESTED' : 'APPROVED')}</Text></View><View style={styles.row}><Text style={styles.label}>Nilai</Text><Text style={styles.value}>{amountText}</Text></View></View>
            <TouchableOpacity style={styles.primary} onPress={() => navigation.navigate('KlienPesanan')}><Text style={styles.primaryText}>Oke</Text></TouchableOpacity>
            <TouchableOpacity style={styles.secondary} onPress={() => navigation.navigate('DashboardKlien')}><Text style={styles.secondaryText}>Kembali ke Dashboard</Text></TouchableOpacity>
        </ScrollView></SafeAreaView>
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#F8FAFD' }, header: { height: 82, paddingTop: 22, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#EDF2F5', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, headerSpacer: { width: 20 }, headerTitle: { fontSize: 16, fontWeight: '800', color: '#123447' }, content: { alignItems: 'center', paddingHorizontal: 16, paddingTop: 28, paddingBottom: 30 }, successIcon: { width: 82, height: 82, borderRadius: 41, backgroundColor: '#EDF4F8', alignItems: 'center', justifyContent: 'center' }, successRing: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#123447', alignItems: 'center', justifyContent: 'center' }, successText: { color: '#fff', fontSize: 30, fontWeight: '900' }, title: { fontSize: 20, fontWeight: '900', color: '#123447', textAlign: 'center', marginTop: 16 }, subtitle: { fontSize: 10, color: '#71808A', textAlign: 'center', lineHeight: 16, paddingHorizontal: 20, marginTop: 7 }, summary: { width: '100%', backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5ECF1', borderRadius: 12, padding: 14, marginTop: 20 }, summaryTitle: { fontSize: 12, fontWeight: '800', color: '#123447', marginBottom: 10 }, project: { fontSize: 11, fontWeight: '800', color: '#263943', marginBottom: 8 }, row: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#F0F4F6', paddingVertical: 9 }, label: { fontSize: 9, color: '#71808A' }, value: { fontSize: 9, color: '#263943', fontWeight: '700', textAlign: 'right', flex: 1, marginLeft: 12 }, primary: { width: '100%', height: 50, backgroundColor: '#123447', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 20 }, primaryText: { color: '#fff', fontWeight: '800', fontSize: 13 }, secondary: { height: 44, justifyContent: 'center' }, secondaryText: { fontSize: 10, color: '#71808A' } });
