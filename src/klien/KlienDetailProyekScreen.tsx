import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ordersApi } from '../services/orders.api';
import KlienHeader from './components/KlienHeader';

export default function KlienDetailProyekScreen({ navigation, route }: any) {
  const orderId = route?.params?.id ?? route?.params?.orderId;
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!orderId) {
      setLoading(false);
      return;
    }
    ordersApi
      .detail(orderId)
      .then((res: any) => {
        if (!mounted) return;
        const item = res?.data ?? res;
        if (item && (item.id_marketplace_order || item.id)) {
          setProject({
            id: item.id_marketplace_order ?? item.id,
            title: item.service_title || item.gig_title || item.title || `Pesanan #${orderId}`,
            description: item.brief || item.description || 'Belum ada deskripsi.',
            category: item.order_code || item.category || 'Order Marketplace',
            status: String(item.status || 'PENDING'),
            budget: item.amount ? `Rp ${Number(item.amount).toLocaleString('id-ID')}` : 'Sesuai kesepakatan',
            deadline: item.deadline ? String(item.deadline).slice(0, 10) : 'Belum ditentukan',
            skills: item.category ? [item.category] : ['Jasa Mahasiswa'],
            studentName: item.student_name || 'Mahasiswa POLAR',
          });
        }
      })
      .catch(() => {
        if (mounted) setProject(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [orderId]);

  if (loading) {
    return (
      <SafeAreaView style={s.safe}>
        <KlienHeader title="Detail Proyek" navigation={navigation} />
        <View style={s.center}>
          <ActivityIndicator size="small" color="#062D47" />
        </View>
      </SafeAreaView>
    );
  }

  if (!project) {
    return (
      <SafeAreaView style={s.safe}>
        <KlienHeader title="Detail Proyek" navigation={navigation} />
        <View style={s.center}>
          <Text style={s.emptyText}>Proyek tidak ditemukan</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.secondary}>
            <Text style={s.secondaryText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <KlienHeader title="Detail Proyek" navigation={navigation} />
      <ScrollView contentContainerStyle={s.content}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.back}>‹ Kembali</Text>
        </TouchableOpacity>
        <View style={s.card}>
          <View style={s.row}>
            <Text style={s.category}>{project.category}</Text>
            <Text style={s.status}>{project.status}</Text>
          </View>
          <Text style={s.title}>{project.title}</Text>
          <Text style={s.label}>Deskripsi</Text>
          <Text style={s.desc}>{project.description}</Text>
          <View style={s.divider} />
          <View style={s.grid}>
            <View>
              <Text style={s.label}>Anggaran</Text>
              <Text style={s.value}>{project.budget}</Text>
            </View>
            <View>
              <Text style={s.label}>Batas Waktu</Text>
              <Text style={s.value}>{project.deadline}</Text>
            </View>
          </View>
          <Text style={s.label}>Kategori / Keahlian</Text>
          <View style={s.skills}>
            {project.skills.map((x: string) => (
              <View key={x} style={s.skill}>
                <Text style={s.skillText}>{x}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={s.primary}
          onPress={() =>
            navigation.navigate('KlienStatusPesanan', {
              orderId: String(project.id),
              projectTitle: project.title,
              freelancerName: project.studentName,
            })
          }>
          <Text style={s.primaryText}>Lihat Status Pesanan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={s.secondary}
          onPress={() =>
            navigation.navigate('KlienPembayaranEscrow', {
              orderId: String(project.id),
              projectTitle: project.title,
              amount: project.budget,
            })
          }>
          <Text style={s.secondaryText}>Pembayaran Escrow</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={s.secondary}
          onPress={() =>
            Alert.alert('Konfirmasi Selesai', 'Tandai pesanan proyek ini selesai?', [
              { text: 'Batal', style: 'cancel' },
              {
                text: 'Selesaikan',
                onPress: async () => {
                  try {
                    await ordersApi.approve(project.id);
                    setProject((prev: any) => (prev ? { ...prev, status: 'COMPLETED' } : prev));
                    Alert.alert('Berhasil', 'Pesanan proyek berhasil diselesaikan.');
                  } catch (err: any) {
                    Alert.alert('Gagal', err?.message || 'Tidak dapat menyelesaikan pesanan.');
                  }
                },
              },
            ])
          }>
          <Text style={s.secondaryText}>Selesaikan Pesanan</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8FAFD' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  emptyText: { color: '#596771', marginBottom: 12 },
  content: { padding: 16, paddingBottom: 32 },
  back: { color: '#286184', fontSize: 16, marginBottom: 12 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: '#EDF2F5' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { color: '#286184', fontWeight: '700' },
  status: { backgroundColor: '#EAF4FA', color: '#062D47', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, overflow: 'hidden', fontSize: 11, fontWeight: '700' },
  title: { fontSize: 21, fontWeight: '800', color: '#062D47', marginTop: 12, marginBottom: 18 },
  label: { fontSize: 12, color: '#7A8993', marginBottom: 5 },
  desc: { fontSize: 14, color: '#596771', lineHeight: 21 },
  divider: { height: 1, backgroundColor: '#EDF2F5', marginVertical: 16 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  value: { color: '#062D47', fontWeight: '700' },
  skills: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  skill: { backgroundColor: '#EDF5FA', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  skillText: { fontSize: 11, color: '#286184' },
  primary: { height: 50, backgroundColor: '#062D47', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  primaryText: { color: '#fff', fontWeight: '700' },
  secondary: { height: 50, backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#062D47', alignItems: 'center', justifyContent: 'center', marginTop: 10, paddingHorizontal: 18 },
  secondaryText: { color: '#062D47', fontWeight: '700' },
});
