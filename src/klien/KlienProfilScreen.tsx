import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../auth/AuthContext';
import { profileApi } from '../services/profile.api';
import { clearKlienSession } from './authSession';
import KlienBottomNav from './components/KlienBottomNav';
import KlienHeader from './components/KlienHeader';
export default function KlienProfilScreen({ navigation }: any) {
    const { logout } = useAuth();
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [location, setLocation] = useState('');

    useEffect(() => {
        let active = true;
        Promise.all([profileApi.getAccount(), profileApi.getProfile()])
            .then(([account, profile]) => {
                if (!active) return;
                setEmail(String(account.data.email ?? ''));
                setName(String(profile.data?.name ?? ''));
                setPhone(String(profile.data?.phone ?? ''));
                setLocation(String(profile.data?.address ?? ''));
            })
            .catch(err => active && setError(err instanceof Error ? err.message : 'Gagal memuat profil.'))
            .finally(() => active && setLoading(false));
        return () => { active = false; };
    }, []);

    const saveProfile = async () => {
        try {
            await profileApi.updateProfile({ name, phone, address: location });
            await profileApi.updateAccount({ email });
            setEditing(false);
            Alert.alert('Berhasil', 'Profil berhasil diperbarui.');
        } catch (err) {
            Alert.alert('Gagal', err instanceof Error ? err.message : 'Gagal menyimpan profil.');
        }
    };

    const logoutHandler = () => Alert.alert('Keluar', 'Apakah Anda yakin ingin keluar?', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Keluar', style: 'destructive', onPress: async () => { await clearKlienSession(); await logout(); navigation.reset({ index: 0, routes: [{ name: 'RoleSelection' }] }); } }
    ]);

    return <SafeAreaView style={s.safe}><KlienHeader title="Profil" navigation={navigation} /><ScrollView contentContainerStyle={s.content}><View style={s.profileCard}><View style={s.avatar}><Text style={s.avatarText}>{name?.[0]?.toUpperCase() || '?'}</Text></View><Text style={s.name}>{loading ? 'Memuat profil...' : name || 'Profil belum dilengkapi'}</Text><Text style={s.type}>Klien</Text>{error ? <Text style={s.demo}>{error}</Text> : null}</View>{editing ? <View style={s.form}><Text style={s.label}>Nama Bisnis</Text><TextInput value={name} onChangeText={setName} style={s.input} /><Text style={s.label}>Email</Text><TextInput value={email} onChangeText={setEmail} keyboardType="email-address" style={s.input} /><Text style={s.label}>Telepon</Text><TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={s.input} /><Text style={s.label}>Lokasi</Text><TextInput value={location} onChangeText={setLocation} style={s.input} /><TouchableOpacity style={s.save} onPress={saveProfile}><Text style={s.saveText}>Simpan Perubahan</Text></TouchableOpacity></View> : <View style={s.infoCard}><Text style={s.infoLabel}>Email</Text><Text style={s.infoValue}>{email || '-'}</Text><View style={s.divider} /><Text style={s.infoLabel}>Telepon</Text><Text style={s.infoValue}>{phone || '-'}</Text><View style={s.divider} /><Text style={s.infoLabel}>Lokasi</Text><Text style={s.infoValue}>{location || '-'}</Text></View>}<TouchableOpacity style={s.edit} onPress={() => setEditing(!editing)}><Text style={s.editText}>{editing ? 'Batal Mengubah' : 'Edit Profil'}</Text></TouchableOpacity><TouchableOpacity style={s.logout} onPress={logoutHandler}><Text style={s.logoutText}>Keluar dari Akun</Text></TouchableOpacity></ScrollView><KlienBottomNav navigation={navigation} active="KlienProfil" /></SafeAreaView>
}
const s = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#F8FAFD' }, content: { padding: 16, paddingBottom: 30 }, profileCard: { backgroundColor: '#fff', borderRadius: 16, alignItems: 'center', padding: 20 }, avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#DDECF6', alignItems: 'center', justifyContent: 'center' }, avatarText: { fontSize: 30, fontWeight: '800', color: '#286184' }, name: { fontSize: 18, fontWeight: '800', color: '#062D47', marginTop: 10 }, type: { fontSize: 12, color: '#596771', marginTop: 4 }, demo: { fontSize: 9, marginTop: 8, backgroundColor: '#FFF3D8', color: '#9A6911', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, overflow: 'hidden', fontWeight: '800' }, infoCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginTop: 12 }, infoLabel: { fontSize: 11, color: '#82909A' }, infoValue: { fontSize: 14, color: '#062D47', marginTop: 4, fontWeight: '600' }, divider: { height: 1, backgroundColor: '#EDF2F5', marginVertical: 12 }, form: { backgroundColor: '#fff', borderRadius: 14, padding: 16, marginTop: 12 }, label: { fontSize: 12, color: '#596771', marginBottom: 5 }, input: { borderWidth: 1, borderColor: '#E5ECF1', borderRadius: 10, paddingHorizontal: 12, height: 44, marginBottom: 10 }, save: { height: 48, backgroundColor: '#062D47', borderRadius: 10, alignItems: 'center', justifyContent: 'center' }, saveText: { color: '#fff', fontWeight: '700' }, edit: { height: 48, borderRadius: 10, borderWidth: 1, borderColor: '#062D47', alignItems: 'center', justifyContent: 'center', marginTop: 12 }, editText: { color: '#062D47', fontWeight: '700' }, logout: { height: 48, borderRadius: 10, backgroundColor: '#FFECEC', alignItems: 'center', justifyContent: 'center', marginTop: 10 }, logoutText: { color: '#C74B4B', fontWeight: '700' } });
