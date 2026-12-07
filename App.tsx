import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { getKlienSession, KlienSession } from './src/klien/authSession';

// ===============================
// ROLE SELECTION
// ===============================
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';

// ===============================
// MAHASISWA
// ===============================
import LoginMahasiswaScreen from './src/mahasiswa/LoginMahasiswaScreen';
import LupaPasswordMahasiswa from './src/mahasiswa/LupaPasswordMahasiswa';
import RegisterMahasiswaScreen from './src/mahasiswa/RegisterMahasiswaScreen';
import ResetPasswordMahasiswa from './src/mahasiswa/ResetPasswordMahasiswa';
import VerifikasiOTPLupaPasswordMahasiswa from './src/mahasiswa/VerifikasiOTPLupaPasswordMahasiswa';
import VerifikasiOTPMahasiswa from './src/mahasiswa/VerifikasiOTPMahasiswa';

// ===============================
// PERUSAHAAN
// ===============================
import DashboardPerusahaan from './src/perusahaan/DashboardPerusahaan';
import LengkapiProfilPerusahaan from './src/perusahaan/LengkapiProfilPerusahaan';
import LoginPerusahaanScreen from './src/perusahaan/LoginPerusahaanScreen';
import LowonganBerhasilDitambahkanScreen from './src/perusahaan/LowonganBerhasilDitambahkanScreen';
import LupaPasswordPerusahaan from './src/perusahaan/LupaPasswordPerusahaan';
import RegistrasiPerusahaanScreen from './src/perusahaan/RegistrasiPerusahaanScreen';
import ResetPasswordPerusahaan from './src/perusahaan/ResetPasswordPerusahaan';
import TambahLowonganScreen from './src/perusahaan/TambahLowonganScreen';
import VerifikasiOTPPerusahaan from './src/perusahaan/VerifikasiOTPPerusahaan';
import VerifikasiOTPRegistrasiPerusahaan from './src/perusahaan/VerifikasiOTPRegistrasiPerusahaan';

// ===============================
// KLIEN
// ===============================
import DashboardKlien from './src/klien/DashboardKlien';
import KlienAjukanRevisiScreen from './src/klien/KlienAjukanRevisiScreen';
import KlienChatScreen from './src/klien/KlienChatScreen';
import KlienDetailPesananScreen from './src/klien/KlienDetailPesananScreen';
import KlienDetailProyekScreen from './src/klien/KlienDetailProyekScreen';
import KlienDetailTalentaScreen from './src/klien/KlienDetailTalentaScreen';
import KlienDetailTransaksiScreen from './src/klien/KlienDetailTransaksiScreen';
import KlienGantiMetodePembayaranScreen from './src/klien/KlienGantiMetodePembayaranScreen';
import KlienLaporanScreen from './src/klien/KlienLaporanScreen';
import KlienNegosiasiKesepakatanScreen from './src/klien/KlienNegosiasiKesepakatanScreen';
import KlienNotifikasiScreen from './src/klien/KlienNotifikasiScreen';
import KlienPembayaranEscrowScreen from './src/klien/KlienPembayaranEscrowScreen';
import KlienPembayaranMidtransScreen from './src/klien/KlienPembayaranMidtransScreen';
import KlienPenawaranKonfirmasiScreen from './src/klien/KlienPenawaranKonfirmasiScreen';
import KlienPesananScreen from './src/klien/KlienPesananScreen';
import KlienProfilScreen from './src/klien/KlienProfilScreen';
import KlienProyekScreen from './src/klien/KlienProyekScreen';
import KlienReviewMilestoneScreen from './src/klien/KlienReviewMilestoneScreen';
import KlienStatusPembayaranScreen from './src/klien/KlienStatusPembayaranScreen';
import KlienStatusPesananScreen from './src/klien/KlienStatusPesananScreen';
import KlienTalentaScreen from './src/klien/KlienTalentaScreen';
import LoginKlienScreen from './src/klien/LoginKlienScreen';
import LupaPasswordKlien from './src/klien/LupaPasswordKlien';
import PenawaranBerhasilScreen from './src/klien/PenawaranBerhasilScreen';
import RegistrasiKlienScreen from './src/klien/RegistrasiKlienScreen';
import ResetPasswordKlien from './src/klien/ResetPasswordKlien';
import TawarkanProyekScreen from './src/klien/TawarkanProyekScreen';
import VerifikasiOTPLupaPasswordKlien from './src/klien/VerifikasiOTPLupaPasswordKlien';
import VerifikasiOTPRegistrasiKlien from './src/klien/VerifikasiOTPRegistrasiKlien';
import KlienReviewHasilAkhirScreen from './src/klien/KlienReviewHasilAkhirScreen';
import KlienKonfirmasiPencairanScreen from './src/klien/KlienKonfirmasiPencairanScreen';
import KlienDanaDirilisScreen from './src/klien/KlienDanaDirilisScreen';
import KlienBeriUlasanScreen from './src/klien/KlienBeriUlasanScreen';
import KlienRevisiTerkirimScreen from './src/klien/KlienRevisiTerkirimScreen';
import KlienTambahRekeningScreen from './src/klien/KlienTambahRekeningScreen';
import KlienEditInformasiScreen from './src/klien/KlienEditInformasiScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [session, setSession] = useState<KlienSession | null>(null);

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const sessionData = await getKlienSession();
        setSession(sessionData);
      } catch (e) {
        console.error(e);
      } finally {
        setInitializing(false);
      }
    };

    bootstrapAsync();
  }, []);

  if (initializing) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={session ? 'DashboardKlien' : 'RoleSelection'}
        screenOptions={{
          headerShown: false,
        }}>
        {/* =========================
            ROLE SELECTION
        ========================= */}
        <Stack.Screen
          name="RoleSelection"
          component={RoleSelectionScreen}
        />

        {/* =========================
            MAHASISWA
        ========================= */}
        <Stack.Screen
          name="LoginMahasiswa"
          component={LoginMahasiswaScreen}
        />

        <Stack.Screen
          name="RegisterMahasiswa"
          component={RegisterMahasiswaScreen}
        />

        <Stack.Screen
          name="LupaPasswordMahasiswa"
          component={LupaPasswordMahasiswa}
        />

        <Stack.Screen
          name="VerifikasiOTPMahasiswa"
          component={VerifikasiOTPMahasiswa}
        />

        <Stack.Screen
          name="VerifikasiOTPLupaPasswordMahasiswa"
          component={VerifikasiOTPLupaPasswordMahasiswa}
        />

        <Stack.Screen
          name="ResetPasswordMahasiswa"
          component={ResetPasswordMahasiswa}
        />

        {/* =========================
            PERUSAHAAN
        ========================= */}
        <Stack.Screen
          name="LoginPerusahaan"
          component={LoginPerusahaanScreen}
        />

        <Stack.Screen
          name="LupaPasswordPerusahaan"
          component={LupaPasswordPerusahaan}
        />

        <Stack.Screen
          name="VerifikasiOTPPerusahaan"
          component={VerifikasiOTPPerusahaan}
        />

        <Stack.Screen
          name="ResetPasswordPerusahaan"
          component={ResetPasswordPerusahaan}
        />

        <Stack.Screen
          name="RegistrasiPerusahaan"
          component={RegistrasiPerusahaanScreen}
        />

        <Stack.Screen
          name="VerifikasiOTPRegistrasiPerusahaan"
          component={VerifikasiOTPRegistrasiPerusahaan}
        />

        <Stack.Screen
          name="LengkapiProfilPerusahaan"
          component={LengkapiProfilPerusahaan}
        />

        <Stack.Screen
          name="DashboardPerusahaan"
          component={DashboardPerusahaan}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="TambahLowongan"
          component={TambahLowonganScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="LowonganBerhasil"
          component={LowonganBerhasilDitambahkanScreen}
          options={{ headerShown: false }}
        />

        {/* =========================
            KLIEN
        ========================= */}
        <Stack.Screen
          name="LoginKlien"
          component={LoginKlienScreen}
        />

        <Stack.Screen
          name="LupaPasswordKlien"
          component={LupaPasswordKlien}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="VerifikasiOTPLupaPasswordKlien"
          component={VerifikasiOTPLupaPasswordKlien}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ResetPasswordKlien"
          component={ResetPasswordKlien}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="RegistrasiKlien"
          component={RegistrasiKlienScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="VerifikasiOTPRegistrasiKlien"
          component={VerifikasiOTPRegistrasiKlien}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DashboardKlien"
          component={DashboardKlien}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="KlienProyek"
          component={KlienProyekScreen}
        />

        <Stack.Screen
          name="KlienDetailProyek"
          component={KlienDetailProyekScreen}
        />

        <Stack.Screen
          name="KlienTalenta"
          component={KlienTalentaScreen}
        />

        <Stack.Screen
          name="KlienDetailTalenta"
          component={KlienDetailTalentaScreen}
        />

        <Stack.Screen
          name="KlienChat"
          component={KlienChatScreen}
        />

        <Stack.Screen
          name="KlienProfil"
          component={KlienProfilScreen}
        />

        <Stack.Screen
          name="KlienNotifikasi"
          component={KlienNotifikasiScreen}
        />

        <Stack.Screen
          name="KlienNegosiasiKesepakatan"
          component={KlienNegosiasiKesepakatanScreen}
        />

        <Stack.Screen
          name="TawarkanProyek"
          component={TawarkanProyekScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="PenawaranBerhasil"
          component={PenawaranBerhasilScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="KlienPesanan"
          component={KlienPesananScreen}
        />

        <Stack.Screen
          name="KlienStatusPesanan"
          component={KlienStatusPesananScreen}
        />

        <Stack.Screen
          name="KlienLaporan"
          component={KlienLaporanScreen}
        />

        <Stack.Screen
          name="KlienReviewMilestone"
          component={KlienReviewMilestoneScreen}
        />

        <Stack.Screen
          name="KlienAjukanRevisiScreen"
          component={KlienAjukanRevisiScreen}
        />

        <Stack.Screen
          name="KlienPenawaranKonfirmasi"
          component={KlienPenawaranKonfirmasiScreen}
        />

        <Stack.Screen
          name="KlienPembayaranEscrow"
          component={KlienPembayaranEscrowScreen}
        />

        <Stack.Screen
          name="KlienPembayaranMidtrans"
          component={KlienPembayaranMidtransScreen}
        />

        <Stack.Screen
          name="KlienStatusPembayaran"
          component={KlienStatusPembayaranScreen}
        />

        <Stack.Screen
          name="KlienGantiMetodePembayaran"
          component={KlienGantiMetodePembayaranScreen}
        />

        <Stack.Screen
          name="KlienDetailPesanan"
          component={KlienDetailPesananScreen}
        />

        <Stack.Screen
          name="KlienDetailTransaksi"
          component={KlienDetailTransaksiScreen}
        />

        <Stack.Screen
          name="KlienReviewHasilAkhir"
          component={KlienReviewHasilAkhirScreen}
        />

        <Stack.Screen
          name="KlienKonfirmasiPencairan"
          component={KlienKonfirmasiPencairanScreen}
        />

        <Stack.Screen
          name="KlienDanaDirilis"
          component={KlienDanaDirilisScreen}
        />

        <Stack.Screen
          name="KlienBeriUlasan"
          component={KlienBeriUlasanScreen}
        />

        <Stack.Screen
          name="KlienRevisiTerkirim"
          component={KlienRevisiTerkirimScreen}
        />

        <Stack.Screen
                  name="KlienTambahRekening"
                  component={KlienTambahRekeningScreen}
                />

        <Stack.Screen
                  name="KlienEditInformasi"
                  component={KlienEditInformasiScreen}
                />
      </Stack.Navigator>
    </NavigationContainer>
  );
}