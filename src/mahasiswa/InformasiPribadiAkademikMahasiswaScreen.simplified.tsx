import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { profileApi } from '../services/profile.api';

export default function InformasiPribadiAkademikMahasiswaScreen({ navigation }: { navigation?: any }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [major, setMajor] = useState('');
  const [title, setTitle] = useState('');
  const [bio, setBio] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([profileApi.getAccount(), profileApi.getProfile()])
      .then(([account, profile]) => {
        if (!mounted) return;
        const data = profile.data as Record<string, any> | null;
        setEmail(String(account.data?.email ?? ''));
        setName(String(data?.name ?? ''));
        setStudentNumber(String(data?.student_number ?? ''));
        setMajor(String(data?.major ?? ''));
        setTitle(String(data?.title ?? ''));
        setBio(String(data?.bio ?? ''));
        setAddress(String(data?.address ?? ''));
      })
      .catch(error => mounted && Alert.alert('Gagal Memuat', error instanceof Error ? error.message : 'Profil tidak dapat dimuat.'))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  const save = async () => {
    if (!email.trim() || !name.trim() || !studentNumber.trim()) {
      Alert.alert('Validasi', 'Email, nama, dan nomor mahasiswa wajib diisi.');
      return;
    }
    try {
      setSaving(true);
      await profileApi.updateAccount({ email: email.trim() });
      await profileApi.updateProfile({
        student_number: studentNumber.trim(), name: name.trim(), major: major.trim(),
        title: title.trim(), bio: bio.trim(), address: address.trim(),
      });
      Alert.alert('Berhasil', 'Profil mahasiswa berhasil disimpan.');
    } catch (error) {
      Alert.alert('Gagal Menyimpan', error instanceof Error ? error.message : 'Profil gagal disimpan.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}><TouchableOpacity onPress={() => navigation?.goBack()}><Text style={styles.back}>‹</Text></TouchableOpacity><Text style={styles.headerTitle}>Informasi Pribadi & Akademik</Text></View>
      {loading ? <View style={styles.center}><ActivityIndicator size="large" color="#0E6B91" /></View> : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.label}>Email Akun</Text><TextInput value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
          <Text style={styles.label}>Nama Lengkap</Text><TextInput value={name} onChangeText={setName} style={styles.input} />
          <Text style={styles.label}>Nomor Mahasiswa</Text><TextInput value={studentNumber} onChangeText={setStudentNumber} style={styles.input} />
          <Text style={styles.label}>Program Studi</Text><TextInput value={major} onChangeText={setMajor} style={styles.input} />
          <Text style={styles.label}>Keahlian / Gelar</Text><TextInput value={title} onChangeText={setTitle} style={styles.input} />
          <Text style={styles.label}>Bio</Text><TextInput value={bio} onChangeText={setBio} style={[styles.input, styles.area]} multiline />
          <Text style={styles.label}>Alamat Domisili</Text><TextInput value={address} onChangeText={setAddress} style={[styles.input, styles.area]} multiline />
          <TouchableOpacity style={[styles.save, saving && { opacity: 0.6 }]} disabled={saving} onPress={save}><Text style={styles.saveText}>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</Text></TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' }, header: { height: 64, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }, back: { fontSize: 32, color: '#0F2942', width: 36 }, headerTitle: { flex: 1, textAlign: 'center', marginRight: 36, fontWeight: '700', color: '#0F2942', fontSize: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' }, content: { padding: 16, paddingBottom: 40 }, label: { marginTop: 12, marginBottom: 6, color: '#334155', fontWeight: '600' }, input: { height: 48, borderRadius: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE8F0', paddingHorizontal: 12, color: '#0F2942' }, area: { height: 90, paddingTop: 12, textAlignVertical: 'top' },
  save: { height: 50, marginTop: 18, borderRadius: 12, backgroundColor: '#0E6B91', alignItems: 'center', justifyContent: 'center' }, saveText: { color: '#FFFFFF', fontWeight: '700' },
});
