import { pick, types } from '@react-native-documents/picker';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { gigsApi } from '../services/gigs.api';
import { profileApi } from '../services/profile.api';

export default function TambahPortofolioMahasiswaScreen({ navigation }: { navigation?: any }) {
  const [gigs, setGigs] = useState<any[]>([]);
  const [gigId, setGigId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectUrl, setProjectUrl] = useState('');
  const [file, setFile] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    profileApi.getMyGigs()
      .then(result => {
        if (!mounted) return;
        const rows = Array.isArray(result.data) ? result.data : [];
        setGigs(rows);
        if (rows.length > 0) setGigId(String(rows[0].id));
      })
      .catch(error => mounted && Alert.alert('Gagal Memuat Gig', error instanceof Error ? error.message : 'Gig tidak dapat dimuat.'));
    return () => { mounted = false; };
  }, []);

  const pickFile = async () => {
    try {
      const result = await pick({ type: [types.images, types.pdf, types.zip], allowMultiSelection: false });
      const selected = Array.isArray(result) ? result[0] : result;
      if (selected) setFile(selected);
    } catch (error) {
      if (!String((error as Error)?.message || '').toLowerCase().includes('cancel')) {
        Alert.alert('Gagal Memilih Berkas', error instanceof Error ? error.message : 'Berkas tidak dapat dipilih.');
      }
    }
  };

  const save = async () => {
    if (!gigId) { Alert.alert('Gig Wajib', 'Mahasiswa harus memiliki gig aktif.'); return; }
    if (!title.trim()) { Alert.alert('Validasi', 'Judul portofolio wajib diisi.'); return; }
    if (!file && !projectUrl.trim()) { Alert.alert('Validasi', 'Lampirkan berkas atau tautan proyek.'); return; }
    try {
      setSaving(true);
      const form = new FormData();
      form.append('title', title.trim());
      form.append('description', description.trim());
      if (projectUrl.trim()) form.append('project_url', projectUrl.trim());
      if (file) form.append('file', { uri: file.uri, name: file.name || 'portfolio-file', type: file.type || 'application/octet-stream' } as any);
      await gigsApi.uploadPortfolio(gigId, form);
      navigation?.navigate('StatusPengajuanPortofolioMahasiswa', { mode: 'add', title, charCount: description.length });
    } catch (error) {
      Alert.alert('Gagal Mengunggah', error instanceof Error ? error.message : 'Portofolio gagal disimpan.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}><TouchableOpacity onPress={() => navigation?.goBack()}><Text style={styles.back}>‹</Text></TouchableOpacity><Text style={styles.headerTitle}>Tambah Portofolio</Text></View>
      <ScrollView contentContainerStyle={styles.content}>
        {gigs.length === 0 ? <Text style={styles.notice}>Belum ada gig. Buat gig terlebih dahulu sebelum menambah portofolio.</Text> : <>
          <Text style={styles.label}>Gig</Text>
          <View style={styles.gigRow}>{gigs.map(gig => (
            <TouchableOpacity key={String(gig.id)} style={[styles.gigChip, String(gig.id) === gigId && styles.gigChipActive]} onPress={() => setGigId(String(gig.id))}><Text style={[styles.gigText, String(gig.id) === gigId && styles.gigTextActive]}>{String(gig.title)}</Text></TouchableOpacity>
          ))}</View>
        </>}
        <Text style={styles.label}>Judul Karya</Text><TextInput value={title} onChangeText={setTitle} style={styles.input} placeholder="Judul proyek" />
        <Text style={styles.label}>Deskripsi</Text><TextInput value={description} onChangeText={setDescription} style={[styles.input, styles.area]} multiline placeholder="Deskripsi karya" />
        <Text style={styles.label}>Tautan Proyek</Text><TextInput value={projectUrl} onChangeText={setProjectUrl} style={styles.input} autoCapitalize="none" placeholder="https://..." />
        <TouchableOpacity style={styles.pick} onPress={pickFile}><Text style={styles.pickText}>{file?.name || 'Pilih Berkas Portofolio'}</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.save, saving && { opacity: 0.6 }]} disabled={saving} onPress={save}><Text style={styles.saveText}>{saving ? 'Mengunggah...' : 'Simpan Portofolio'}</Text></TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' }, header: { height: 64, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }, back: { fontSize: 32, color: '#0F2942', width: 36 }, headerTitle: { flex: 1, textAlign: 'center', marginRight: 36, fontWeight: '700', color: '#0F2942' },
  content: { padding: 16, paddingBottom: 40 }, notice: { color: '#64748B', backgroundColor: '#EFF6FF', padding: 12, borderRadius: 10 }, label: { marginTop: 14, marginBottom: 6, color: '#334155', fontWeight: '600' }, input: { height: 48, borderRadius: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE8F0', paddingHorizontal: 12 }, area: { height: 100, paddingTop: 12, textAlignVertical: 'top' },
  gigRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, gigChip: { borderRadius: 10, borderWidth: 1, borderColor: '#DDE8F0', backgroundColor: '#FFFFFF', paddingHorizontal: 10, paddingVertical: 8 }, gigChipActive: { backgroundColor: '#0E6B91', borderColor: '#0E6B91' }, gigText: { color: '#334155' }, gigTextActive: { color: '#FFFFFF', fontWeight: '700' },
  pick: { height: 50, marginTop: 14, borderRadius: 10, borderWidth: 1, borderColor: '#0E6B91', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }, pickText: { color: '#0E6B91', fontWeight: '700' }, save: { height: 50, marginTop: 14, borderRadius: 12, backgroundColor: '#0E6B91', alignItems: 'center', justifyContent: 'center' }, saveText: { color: '#FFFFFF', fontWeight: '700' },
});
