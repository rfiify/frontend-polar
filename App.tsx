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
import VerifikasiOTPLupaPasswordMahasiswa from './src/mahasiswa/VerifikasiOTPLupaPasswordMahasiswa';
import ResetPasswordMahasiswa from './src/mahasiswa/ResetPasswordMahasiswa';
import BerandaMahasiswaScreen from './src/mahasiswa/BerandaMahasiswaScreen';
import PesananTransaksiMahasiswaScreen from './src/mahasiswa/PesananTransaksiMahasiswaScreen';
import RiwayatTransaksiMahasiswaScreen from './src/mahasiswa/RiwayatTransaksiMahasiswaScreen';
import LowonganMahasiswaScreen from './src/mahasiswa/LowonganMahasiswaScreen';
import ProyekMahasiswaScreen from './src/mahasiswa/ProyekMahasiswaScreen';
import PesanMahasiswaScreen from './src/mahasiswa/PesanMahasiswaScreen';
import MenuAkunMahasiswaScreen from './src/mahasiswa/MenuAkunMahasiswaScreen';
import DetailLowonganMahasiswaScreen from './src/mahasiswa/DetailLowonganMahasiswaScreen';
import LamarLowonganMahasiswaScreen from './src/mahasiswa/LamarLowonganMahasiswaScreen';
import DetailProyekMahasiswaScreen from './src/mahasiswa/DetailProyekMahasiswaScreen';
import ChatProyekMahasiswaScreen from './src/mahasiswa/ChatProyekMahasiswaScreen';
import KirimHasilKerjaMahasiswaScreen from './src/mahasiswa/KirimHasilKerjaMahasiswaScreen';
import DetailProyekSelesaiMahasiswaScreen from './src/mahasiswa/DetailProyekSelesaiMahasiswaScreen';
import DetailChatMahasiswaScreen from './src/mahasiswa/DetailChatMahasiswaScreen';
import MulaiChatMahasiswaScreen from './src/mahasiswa/MulaiChatMahasiswaScreen';
import StatusLamaranMahasiswaScreen from './src/mahasiswa/StatusLamaranMahasiswaScreen';
import DetailLamaranMahasiswaScreen from './src/mahasiswa/DetailLamaranMahasiswaScreen';
import StatusEscrowMahasiswaScreen from './src/mahasiswa/StatusEscrowMahasiswaScreen';
import BuktiResiMahasiswaScreen from './src/mahasiswa/BuktiResiMahasiswaScreen';
import PortfolioOverviewMahasiswaScreen from './src/mahasiswa/PortfolioOverviewMahasiswaScreen';
import TambahPortofolioMahasiswaScreen from './src/mahasiswa/TambahPortofolioMahasiswaScreen';
import EditPortofolioMahasiswaScreen from './src/mahasiswa/EditPortofolioMahasiswaScreen';
import StatusPengajuanPortofolioMahasiswaScreen from './src/mahasiswa/StatusPengajuanPortofolioMahasiswaScreen';
import DetailPortofolioMahasiswaScreen from './src/mahasiswa/DetailPortofolioMahasiswaScreen';
import HapusPortofolioMahasiswaScreen from './src/mahasiswa/HapusPortofolioMahasiswaScreen';
import BagikanPortofolioMahasiswaScreen from './src/mahasiswa/BagikanPortofolioMahasiswaScreen';
import MBankingEWalletMahasiswaScreen from './src/mahasiswa/MBankingEWalletMahasiswaScreen';
import TambahMetodePembayaranMahasiswaScreen from './src/mahasiswa/TambahMetodePembayaranMahasiswaScreen';
import InformasiPribadiAkademikMahasiswaScreen from './src/mahasiswa/InformasiPribadiAkademikMahasiswaScreen';
import NotifikasiMahasiswaScreen from './src/mahasiswa/NotifikasiMahasiswaScreen';
import PenawaranProyekMahasiswaScreen from './src/mahasiswa/PenawaranProyekMahasiswaScreen';
import ChatPenawaranProyekMahasiswaScreen from './src/mahasiswa/ChatPenawaranProyekMahasiswaScreen';
import TolakPenawaranProyekMahasiswaScreen from './src/mahasiswa/TolakPenawaranProyekMahasiswaScreen';
import PusatBantuanMahasiswaScreen from './src/mahasiswa/PusatBantuanMahasiswaScreen';
import LiveChatHelpdeskMahasiswaScreen from './src/mahasiswa/LiveChatHelpdeskMahasiswaScreen';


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
import LowonganBerhasilDitambahkanScreen from './src/perusahaan/LowonganBerhasilDitambahkanScreen';
import LowonganPerusahaanScreen from './src/perusahaan/LowonganPerusahaanScreen';
import DetailLowonganScreen from './src/perusahaan/DetailLowonganScreen';
import ReviewPelamarScreen from './src/perusahaan/ReviewPelamarScreen';
import VerifikasiPelamarScreen from './src/perusahaan/VerifikasiPelamarScreen';
import VerifikasiAkademikScreen from './src/perusahaan/VerifikasiAkademikScreen';
import KelolaLowonganScreen from './src/perusahaan/KelolaLowonganScreen';
import ChatScreen from './src/perusahaan/ChatScreen';
import NotifikasiPerusahaanScreen from './src/perusahaan/NotifikasiPerusahaanScreen';
import ProfilPerusahaan from './src/perusahaan/ProfilePerusahaan';
import ChatDetailScreen from './src/perusahaan/ChatDetailScreen';
import DetailPelamarScreen from './src/perusahaan/DetailPelamarScreen';
import DetailPelamarDiterimaScreen from './src/perusahaan/DetailPelamarDiterimaScreen';
import Talenta from './src/perusahaan/Talenta';
import DetailProfileKandidatTalenta from './src/perusahaan/DetailProfileKandidatTalenta';
import TawarkanLowonganTalenta from './src/perusahaan/TawarkanLowonganTalenta';
import EditLowonganScreen from './src/perusahaan/EditLowonganScreen';
import StatusLowonganScreen from './src/perusahaan/StatusLowonganScreen';
import KelolaStatusLowonganScreen from './src/perusahaan/KelolaStatusLowonganScreen';
import NonaktifkanSementaraScreen from './src/perusahaan/NonaktifkanSementaraScreen';
import HapusLowonganBerhasilScreen from './src/perusahaan/HapusLowonganBerhasilScreen';
import StatusPengajuanDataScreen from './src/perusahaan/StatusPengajuanDataScreen';
import VerifikasiOTPPerusahaan from './src/perusahaan/VerifikasiOTPPerusahaan';
import VerifikasiOTPRegistrasiPerusahaan from './src/perusahaan/VerifikasiOTPRegistrasiPerusahaan';

// TAMBAHAN - DATA PERUSAHAAN
import DataPerusahaanScreen from './src/perusahaan/DataPerusahaanScreen';

// TAMBAHAN - EDIT PROFILE PERUSAHAAN
import EditProfilePerusahaanScreen from './src/perusahaan/EditProfilePerusahaanScreen';

// ===============================
// TAMBAHAN - PENAWARAN BERHASIL TALENTA
// ===============================
import PenawaranBerhasilTalenta from './src/perusahaan/PenawaranBerhasilTalenta';

// Di dalam <Stack.Navigator>:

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
          name="BerandaMahasiswa"
          component={BerandaMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="RiwayatTransaksiMahasiswa"
          component={RiwayatTransaksiMahasiswaScreen}
          options={{ headerShown: false }}
        />



        <Stack.Screen
          name="LowonganMahasiswa"
          component={LowonganMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ProyekMahasiswa"
          component={ProyekMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="PesanMahasiswa"
          component={PesanMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="MenuAkunMahasiswa"
          component={MenuAkunMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailLowonganMahasiswa"
          component={DetailLowonganMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="LamarLowonganMahasiswa"
          component={LamarLowonganMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailProyekMahasiswa"
          component={DetailProyekMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="KirimHasilKerjaMahasiswa"
          component={KirimHasilKerjaMahasiswaScreen}
          options={{ headerShown: false }}

        />

        <Stack.Screen
          name="PesananTransaksiMahasiswa"
          component={PesananTransaksiMahasiswaScreen}
          options={{ headerShown: false }}
        />


        <Stack.Screen
          name="ChatProyekMahasiswa"
          component={ChatProyekMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailProyekSelesaiMahasiswa"
          component={DetailProyekSelesaiMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailChatMahasiswa"
          component={DetailChatMahasiswaScreen}
          options={{ headerShown: false }}
        />


        <Stack.Screen
          name="MulaiChatMahasiswa"
          component={MulaiChatMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="StatusLamaranMahasiswa"
          component={StatusLamaranMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailLamaranMahasiswa"
          component={DetailLamaranMahasiswaScreen}
          options={{ headerShown: false }}
        />


        <Stack.Screen
          name="StatusEscrowMahasiswa"
          component={StatusEscrowMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="BuktiResiMahasiswa"
          component={BuktiResiMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="PortfolioOverviewMahasiswa"
          component={PortfolioOverviewMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="TambahPortofolioMahasiswa"
          component={TambahPortofolioMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="EditPortofolioMahasiswa"
          component={EditPortofolioMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="StatusPengajuanPortofolioMahasiswa"
          component={StatusPengajuanPortofolioMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailPortofolioMahasiswa"
          component={DetailPortofolioMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="HapusPortofolioMahasiswa"
          component={HapusPortofolioMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="BagikanPortofolioMahasiswa"
          component={BagikanPortofolioMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="MBankingEWalletMahasiswa"
          component={MBankingEWalletMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="TambahMetodePembayaranMahasiswa"
          component={TambahMetodePembayaranMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="InformasiPribadiAkademikMahasiswa"
          component={InformasiPribadiAkademikMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="NotifikasiMahasiswa"
          component={NotifikasiMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="PenawaranProyekMahasiswa"
          component={PenawaranProyekMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ChatPenawaranProyekMahasiswa"
          component={ChatPenawaranProyekMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="TolakPenawaranProyekMahasiswa"
          component={TolakPenawaranProyekMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="PusatBantuanMahasiswa"
          component={PusatBantuanMahasiswaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="LiveChatHelpdeskMahasiswa"
          component={LiveChatHelpdeskMahasiswaScreen}
          options={{ headerShown: false }}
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
          options={{headerShown: false}}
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

        <Stack.Screen
          name="LowonganPerusahaan"
          component={LowonganPerusahaanScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="DetailLowongan"
          component={DetailLowonganScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="ReviewPelamar"
          component={ReviewPelamarScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="VerifikasiPelamar"
          component={VerifikasiPelamarScreen}
        />

        <Stack.Screen
          name="VerifikasiAkademik"
          component={VerifikasiAkademikScreen}
        />

        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{headerShown: false}}
        />

        {/* NOTIFIKASI PERUSAHAAN */}
        <Stack.Screen
          name="NotifikasiPerusahaan"
          component={NotifikasiPerusahaanScreen}
          options={{headerShown: false}}
        />

        {/* PROFIL PERUSAHAAN */}
        <Stack.Screen
          name="ProfilPerusahaan"
          component={ProfilPerusahaan}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="ChatDetail"
          component={ChatDetailScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="DetailPelamar"
          component={DetailPelamarScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="DetailPelamarDiterima"
          component={DetailPelamarDiterimaScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="Talenta"
          component={Talenta}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="DetailProfileKandidatTalenta"
          component={DetailProfileKandidatTalenta}
        />

        <Stack.Screen
          name="TawarkanLowonganTalenta"
          component={TawarkanLowonganTalenta}
          options={{
            headerShown: false,
          }}
        />

        {/* =====================================================
            TAMBAHAN - PENAWARAN BERHASIL TALENTA
        ===================================================== */}
        <Stack.Screen
          name="PenawaranBerhasilTalenta"
          component={PenawaranBerhasilTalenta}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="EditLowongan"
          component={EditLowonganScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="StatusLowongan"
          component={StatusLowonganScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="KelolaStatusLowongan"
          component={KelolaStatusLowonganScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="NonaktifkanSementara"
          component={NonaktifkanSementaraScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="HapusLowonganBerhasil"
          component={HapusLowonganBerhasilScreen}
          options={{headerShown: false}}
        />

        {/* DATA PERUSAHAAN */}
        <Stack.Screen
          name="DataPerusahaan"
          component={DataPerusahaanScreen}
          options={{headerShown: false}}
        />

        {/* EDIT PROFILE PERUSAHAAN */}
        <Stack.Screen
          name="EditProfilePerusahaan"
          component={EditProfilePerusahaanScreen}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="StatusPengajuanData"
          component={StatusPengajuanDataScreen}
          options={{headerShown: false}}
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