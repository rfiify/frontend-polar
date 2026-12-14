import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Modal, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { gigsApi } from '../services/gigs.api';
import { ordersApi } from '../services/orders.api';
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';
const statuses = ['Semua', 'Aktif', 'Pencarian', 'Ditinjau', 'Selesai'];
const mapOrderStatus = (raw?: string) => {
    const s = String(raw || '').toUpperCase();
    if (['COMPLETED', 'APPROVED', 'DONE', 'SELESAI'].includes(s)) return 'Selesai';
    if (['REVISION', 'SUBMITTED', 'DELIVERED', 'REVIEW', 'DITINJAU'].includes(s)) return 'Ditinjau';
    if (['PENDING', 'PENDING_PAYMENT', 'OPEN', 'PENCARIAN'].includes(s)) return 'Pencarian';
    return 'Aktif';
};
export default function KlienProyekScreen({ navigation }: any) {
    const [filter, setFilter] = useState('Semua');
    const [q, setQ] = useState('');
    const [add, setAdd] = useState(false);
    const [title, setTitle] = useState('');
    const [budget, setBudget] = useState('');
    const [description, setDescription] = useState('');
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const loadProjects = useCallback(async () => {
        setLoading(true);
        try {
            const response: any = await ordersApi.list();
            const rows = Array.isArray(response?.data) ? response.data : [];
            setProjects(rows.map((item: any) => ({
                id: item.id_marketplace_order ?? item.id,
                title: item.service_title || item.gig_title || item.title || 'Proyek Marketplace',
                description: item.brief || item.description || 'Belum ada deskripsi proyek.',
                budget: item.amount ? `Rp ${Number(item.amount).toLocaleString('id-ID')}` : 'Sesuai kesepakatan',
                category: item.order_code || item.category || 'Order Marketplace',
                status: mapOrderStatus(item.status),
                applicants: 1,
            })));
        } catch {
            setProjects([]);
        } finally {
            setLoading(false);
        }
    }, []);
    useEffect(() => { loadProjects(); }, [loadProjects]);
    const visible = useMemo(() => projects.filter(p => (filter === 'Semua' || p.status === filter) && (`${p.title} ${p.category}`.toLowerCase().includes(q.toLowerCase()))), [projects, filter, q]);
    const submit = async () => {
        if (!title.trim() || !description.trim() || !budget.trim()) { Alert.alert('Form belum lengkap', 'Judul, anggaran, dan deskripsi wajib diisi.'); return; }
        setSubmitting(true);
        try {
            const servicesRes: any = await gigsApi.list('?limit=1');
            const firstService = Array.isArray(servicesRes?.data) ? servicesRes.data[0] : null;
            const serviceId = firstService?.id_service ?? firstService?.id;
            if (!serviceId) {
                Alert.alert('Belum ada layanan', 'Belum ada jasa mahasiswa yang tersedia untuk dipesan.');
                return;
            }
            const defaultDeadline = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
            await ordersApi.create({
                service_id: serviceId,
                brief: `${title.trim()} (Anggaran: ${budget.trim()}) - ${description.trim()}`,
                deadline: defaultDeadline,
            });
            setAdd(false); setTitle(''); setDescription(''); setBudget('');
            await loadProjects();
            Alert.alert('Berhasil', 'Pesanan proyek baru berhasil dibuat.');
        } catch (err: any) {
            Alert.alert('Gagal', err?.message || 'Tidak dapat membuat proyek baru.');
        } finally {
            setSubmitting(false);
        }
    };
    return <SafeAreaView style={s.safe}><KlienHeader title="Proyek Saya" navigation={navigation} /><View style={s.search}><Text style={s.searchIcon}>⌕</Text><TextInput value={q} onChangeText={setQ} placeholder="Cari proyek" style={s.input} /></View><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filters}>{statuses.map(x => <TouchableOpacity key={x} onPress={() => setFilter(x)} style={[s.filter, filter === x && s.filterActive]}><Text style={[s.filterText, filter === x && s.filterTextActive]}>{x}</Text></TouchableOpacity>)}</ScrollView><ScrollView contentContainerStyle={s.content}>{loading ? <View style={s.empty}><ActivityIndicator size="small" color="#062D47" /></View> : visible.map(p => <TouchableOpacity key={String(p.id)} style={s.card} onPress={() => navigation.navigate('KlienDetailProyek', { id: p.id })}><View style={s.cardTop}><Text style={s.category}>{p.category}</Text><View style={[s.status, p.status === 'Selesai' && s.done]}><Text style={s.statusText}>{p.status}</Text></View></View><Text style={s.title}>{p.title}</Text><Text numberOfLines={2} style={s.desc}>{p.description}</Text><View style={s.meta}><Text style={s.metaText}>💰 {p.budget}</Text><Text style={s.metaText}>📦 Order #{p.id}</Text></View></TouchableOpacity>)}{!loading && visible.length === 0 && <View style={s.empty}><Text style={s.emptyTitle}>Tidak ada proyek</Text><Text style={s.emptyText}>Coba ubah kata kunci atau filter status.</Text></View>}</ScrollView><TouchableOpacity style={s.fab} onPress={() => setAdd(true)}><Text style={s.fabText}>＋</Text></TouchableOpacity><KlienBottomNav navigation={navigation} active="KlienProyek" /><Modal visible={add} transparent animationType="slide" onRequestClose={() => setAdd(false)}><View style={s.overlay}><View style={s.modal}><Text style={s.modalTitle}>Tambah Proyek Baru</Text><TextInput value={title} onChangeText={setTitle} placeholder="Judul proyek" style={s.modalInput} /><TextInput value={budget} onChangeText={setBudget} placeholder="Anggaran" style={s.modalInput} /><TextInput value={description} onChangeText={setDescription} placeholder="Deskripsi" multiline style={[s.modalInput, s.area]} /><TouchableOpacity style={s.submit} onPress={submit} disabled={submitting}><Text style={s.submitText}>{submitting ? 'Menyimpan...' : 'Simpan Proyek'}</Text></TouchableOpacity><TouchableOpacity style={s.cancel} onPress={() => setAdd(false)}><Text style={s.cancelText}>Batal</Text></TouchableOpacity></View></View></Modal></SafeAreaView>
}
const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#F8FAFD' }, search: { height: 48, marginHorizontal: 16, marginTop: 12, backgroundColor: '#fff', borderRadius: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E9EFF4', paddingHorizontal: 12 }, searchIcon: { fontSize: 20, color: '#286184', marginRight: 8 }, input: { flex: 1 }, filters: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 }, filter: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E9EFF4' }, filterActive: { backgroundColor: '#062D47', borderColor: '#062D47' }, filterText: { color: '#596771', fontSize: 12 }, filterTextActive: { color: '#fff', fontWeight: '700' }, content: { paddingHorizontal: 16, paddingBottom: 30 }, card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#EEF2F5' }, cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, category: { color: '#286184', fontSize: 12, fontWeight: '700' }, status: { backgroundColor: '#FFF3D8', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4 }, done: { backgroundColor: '#DCF7E8' }, statusText: { fontSize: 10, color: '#062D47', fontWeight: '700' }, title: { fontSize: 16, fontWeight: '800', color: '#062D47', marginTop: 10 }, desc: { fontSize: 12, color: '#667784', lineHeight: 18, marginTop: 6 }, meta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }, metaText: { fontSize: 12, color: '#596771' }, empty: { alignItems: 'center', padding: 40 }, emptyTitle: { fontWeight: '800', color: '#062D47' }, emptyText: { color: '#596771', marginTop: 6 }, fab: { position: 'absolute', right: 20, bottom: 86, width: 54, height: 54, borderRadius: 27, backgroundColor: '#286184', alignItems: 'center', justifyContent: 'center', elevation: 5 }, fabText: { color: '#fff', fontSize: 28, marginTop: -2 }, overlay: { flex: 1, backgroundColor: 'rgba(6,45,71,.45)', justifyContent: 'flex-end' }, modal: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 }, modalTitle: { fontSize: 18, fontWeight: '800', color: '#062D47', marginBottom: 14 }, modalInput: { borderWidth: 1, borderColor: '#E4EBF1', borderRadius: 10, padding: 12, marginBottom: 10 }, area: { height: 90, textAlignVertical: 'top' }, submit: { height: 48, borderRadius: 10, backgroundColor: '#062D47', alignItems: 'center', justifyContent: 'center' }, submitText: { color: '#fff', fontWeight: '700' }, cancel: { height: 44, alignItems: 'center', justifyContent: 'center' }, cancelText: { color: '#596771' } });
