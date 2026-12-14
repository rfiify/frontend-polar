import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, getDashboardRoute, useAuth } from './src/auth/AuthContext';

// ===============================
// ROLE SELECTION
// ===============================
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';

// ===============================
// MAHASISWA
// ===============================
import BagikanPortofolioMahasiswaScreen from './src/mahasiswa/BagikanPortofolioMahasiswaScreen';
import BerandaMahasiswaScreen from './src/mahasiswa/BerandaMahasiswaScreen';
import BuktiResiMahasiswaScreen from './src/mahasiswa/BuktiResiMahasiswaScreen';
import ChatPenawaranProyekMahasiswaScreen from './src/mahasiswa/ChatPenawaranProyekMahasiswaScreen';
import ChatProyekMahasiswaScreen from './src/mahasiswa/ChatProyekMahasiswaScreen';
import DetailChatMahasiswaScreen from './src/mahasiswa/DetailChatMahasiswaScreen';
import DetailLamaranMahasiswaScreen from './src/mahasiswa/DetailLamaranMahasiswaScreen';
import DetailLowonganMahasiswaScreen from './src/mahasiswa/DetailLowonganMahasiswaScreen';
import DetailPortofolioMahasiswaScreen from './src/mahasiswa/DetailPortofolioMahasiswaScreen';
import DetailProyekMahasiswaScreen from './src/mahasiswa/DetailProyekMahasiswaScreen';
import DetailProyekSelesaiMahasiswaScreen from './src/mahasiswa/DetailProyekSelesaiMahasiswaScreen';
import EditPortofolioMahasiswaScreen from './src/mahasiswa/EditPortofolioMahasiswaScreen';
import HapusPortofolioMahasiswaScreen from './src/mahasiswa/HapusPortofolioMahasiswaScreen';
import InformasiPribadiAkademikMahasiswaScreen from './src/mahasiswa/InformasiPribadiAkademikMahasiswaScreen';
import KirimHasilKerjaMahasiswaScreen from './src/mahasiswa/KirimHasilKerjaMahasiswaScreen';
import LamarLowonganMahasiswaScreen from './src/mahasiswa/LamarLowonganMahasiswaScreen';
import LiveChatHelpdeskMahasiswaScreen from './src/mahasiswa/LiveChatHelpdeskMahasiswaScreen';
import LoginMahasiswaScreen from './src/mahasiswa/LoginMahasiswaScreen';
import LowonganMahasiswaScreen from './src/mahasiswa/LowonganMahasiswaScreen';
import LupaPasswordMahasiswa from './src/mahasiswa/LupaPasswordMahasiswa';
import MBankingEWalletMahasiswaScreen from './src/mahasiswa/MBankingEWalletMahasiswaScreen';
import MenuAkunMahasiswaScreen from './src/mahasiswa/MenuAkunMahasiswaScreen';
import MulaiChatMahasiswaScreen from './src/mahasiswa/MulaiChatMahasiswaScreen';
import NotifikasiMahasiswaScreen from './src/mahasiswa/NotifikasiMahasiswaScreen';
import PenawaranProyekMahasiswaScreen from './src/mahasiswa/PenawaranProyekMahasiswaScreen';
import PesananTransaksiMahasiswaScreen from './src/mahasiswa/PesananTransaksiMahasiswaScreen';
import PesanMahasiswaScreen from './src/mahasiswa/PesanMahasiswaScreen';
import PortfolioOverviewMahasiswaScreen from './src/mahasiswa/PortfolioOverviewMahasiswaScreen';
import ProyekMahasiswaScreen from './src/mahasiswa/ProyekMahasiswaScreen';
import PusatBantuanMahasiswaScreen from './src/mahasiswa/PusatBantuanMahasiswaScreen';
import RegisterMahasiswaScreen from './src/mahasiswa/RegisterMahasiswaScreen';
import ResetPasswordMahasiswa from './src/mahasiswa/ResetPasswordMahasiswa';
import RiwayatTransaksiMahasiswaScreen from './src/mahasiswa/RiwayatTransaksiMahasiswaScreen';
import StatusEscrowMahasiswaScreen from './src/mahasiswa/StatusEscrowMahasiswaScreen';
import StatusLamaranMahasiswaScreen from './src/mahasiswa/StatusLamaranMahasiswaScreen';
import StatusPengajuanPortofolioMahasiswaScreen from './src/mahasiswa/StatusPengajuanPortofolioMahasiswaScreen';
import TambahMetodePembayaranMahasiswaScreen from './src/mahasiswa/TambahMetodePembayaranMahasiswaScreen';
import TambahPortofolioMahasiswaScreen from './src/mahasiswa/TambahPortofolioMahasiswaScreen.simplified';
import TolakPenawaranProyekMahasiswaScreen from './src/mahasiswa/TolakPenawaranProyekMahasiswaScreen';
import VerifikasiOTPLupaPasswordMahasiswa from './src/mahasiswa/VerifikasiOTPLupaPasswordMahasiswa';
import VerifikasiOTPMahasiswa from './src/mahasiswa/VerifikasiOTPMahasiswa';

// ===============================
// PERUSAHAAN
// ===============================
import ChatDetailScreen from './src/perusahaan/ChatDetailScreen';
import ChatScreen from './src/perusahaan/ChatScreen';
import DetailLowonganScreen from './src/perusahaan/DetailLowonganScreen';
import DetailPelamarDiterimaScreen from './src/perusahaan/DetailPelamarDiterimaScreen';
import DetailPelamarScreen from './src/perusahaan/DetailPelamarScreen';
import DetailProfileKandidatTalenta from './src/perusahaan/DetailProfileKandidatTalenta';
import EditLowonganScreen from './src/perusahaan/EditLowonganScreen';
import HapusLowonganBerhasilScreen from './src/perusahaan/HapusLowonganBerhasilScreen';
import KelolaLowonganScreen from './src/perusahaan/KelolaLowonganScreen';
import KelolaStatusLowonganScreen from './src/perusahaan/KelolaStatusLowonganScreen';
import LowonganBerhasilDitambahkanScreen from './src/perusahaan/LowonganBerhasilDitambahkanScreen';
import LowonganPerusahaanScreen from './src/perusahaan/LowonganPerusahaanScreen';
import LupaPasswordPerusahaan from './src/perusahaan/LupaPasswordPerusahaan';
import NonaktifkanSementaraScreen from './src/perusahaan/NonaktifkanSementaraScreen';
import NotifikasiPerusahaanScreen from './src/perusahaan/NotifikasiPerusahaanScreen';
import ProfilPerusahaan from './src/perusahaan/ProfilePerusahaan';
import RegistrasiPerusahaanScreen from './src/perusahaan/RegistrasiPerusahaanScreen';
import ResetPasswordPerusahaan from './src/perusahaan/ResetPasswordPerusahaan';
import ReviewPelamarScreen from './src/perusahaan/ReviewPelamarScreen';
import StatusLowonganScreen from './src/perusahaan/StatusLowonganScreen';
import StatusPengajuanDataScreen from './src/perusahaan/StatusPengajuanDataScreen';
import Talenta from './src/perusahaan/Talenta';
import TambahLowonganScreen from './src/perusahaan/TambahLowonganScreen';
import TawarkanLowonganTalenta from './src/perusahaan/TawarkanLowonganTalenta';
import VerifikasiAkademikScreen from './src/perusahaan/VerifikasiAkademikScreen';
import VerifikasiOTPPerusahaan from './src/perusahaan/VerifikasiOTPPerusahaan';
import VerifikasiOTPRegistrasiPerusahaan from './src/perusahaan/VerifikasiOTPRegistrasiPerusahaan';
import VerifikasiPelamarScreen from './src/perusahaan/VerifikasiPelamarScreen';

// TAMBAHAN - DATA PERUSAHAAN
import DataPerusahaanScreen from './src/perusahaan/DataPerusahaanScreen';

// TAMBAHAN - EDIT PROFILE PERUSAHAAN
import EditProfilePerusahaanScreen from './src/perusahaan/EditProfilePerusahaanScreen';

// ===============================
// TAMBAHAN - PENAWARAN BERHASIL TALENTA
// ===============================
import DashboardPerusahaan from './src/perusahaan/DashboardPerusahaan';
import LengkapiProfilPerusahaan from './src/perusahaan/LengkapiProfilPerusahaan';
import LoginPerusahaanScreen from './src/perusahaan/LoginPerusahaanScreen';
import PenawaranBerhasilTalenta from './src/perusahaan/PenawaranBerhasilTalenta';

// ===============================
// KLIEN
// ===============================
import DashboardKlien from './src/klien/DashboardKlien';
import KlienAjukanRevisiScreen from './src/klien/KlienAjukanRevisiScreen';
import KlienBeriUlasanScreen from './src/klien/KlienBeriUlasanScreen';
import KlienChatScreen from './src/klien/KlienChatScreen';
import KlienDanaDirilisScreen from './src/klien/KlienDanaDirilisScreen';
import KlienDetailPesananScreen from './src/klien/KlienDetailPesananScreen';
import KlienDetailProyekScreen from './src/klien/KlienDetailProyekScreen';
import KlienDetailTalentaScreen from './src/klien/KlienDetailTalentaScreen';
import KlienDetailTransaksiScreen from './src/klien/KlienDetailTransaksiScreen';
import KlienEditInformasiScreen from './src/klien/KlienEditInformasiScreen';
import KlienGantiMetodePembayaranScreen from './src/klien/KlienGantiMetodePembayaranScreen';
import KlienKonfirmasiPencairanScreen from './src/klien/KlienKonfirmasiPencairanScreen';
import KlienLaporanScreen from './src/klien/KlienLaporanScreen';
import KlienNegosiasiKesepakatanScreen from './src/klien/KlienNegosiasiKesepakatanScreen';
import KlienNotifikasiScreen from './src/klien/KlienNotifikasiScreen';
import KlienPembayaranEscrowScreen from './src/klien/KlienPembayaranEscrowScreen';
import KlienPembayaranMidtransScreen from './src/klien/KlienPembayaranMidtransScreen';
import KlienPenawaranKonfirmasiScreen from './src/klien/KlienPenawaranKonfirmasiScreen';
import KlienPesananScreen from './src/klien/KlienPesananScreen';
import KlienProfilScreen from './src/klien/KlienProfilScreen';
import KlienProyekScreen from './src/klien/KlienProyekScreen';
import KlienReviewHasilAkhirScreen from './src/klien/KlienReviewHasilAkhirScreen';
import KlienReviewMilestoneScreen from './src/klien/KlienReviewMilestoneScreen';
import KlienRevisiTerkirimScreen from './src/klien/KlienRevisiTerkirimScreen';
import KlienStatusPembayaranScreen from './src/klien/KlienStatusPembayaranScreen';
import KlienStatusPesananScreen from './src/klien/KlienStatusPesananScreen';
import KlienTalentaScreen from './src/klien/KlienTalentaScreen';
import KlienTambahRekeningScreen from './src/klien/KlienTambahRekeningScreen';
import LoginKlienScreen from './src/klien/LoginKlienScreen';
import LupaPasswordKlien from './src/klien/LupaPasswordKlien';
import PenawaranBerhasilScreen from './src/klien/PenawaranBerhasilScreen';
import RegistrasiKlienScreen from './src/klien/RegistrasiKlienScreen';
import ResetPasswordKlien from './src/klien/ResetPasswordKlien';
import TawarkanProyekScreen from './src/klien/TawarkanProyekScreen';
import VerifikasiOTPLupaPasswordKlien from './src/klien/VerifikasiOTPLupaPasswordKlien';
import VerifikasiOTPRegistrasiKlien from './src/klien/VerifikasiOTPRegistrasiKlien';

// Di dalam <Stack.Navigator>:
const Stack = createNativeStackNavigator();

function AuthenticatedApp() {
  const { initializing, user } = useAuth();

  if (initializing) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <ActivityIndicator size="large" color="#062D47" />
      </View>
    );
  }

  const initialRouteName = user ? getDashboardRoute(user.role) : 'RoleSelection';

  return (
    <NavigationContainer key={user ? `${user.id}-${user.role}` : 'guest'}>
      <Stack.Navigator
        initialRouteName={initialRouteName}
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
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailLowongan"
          component={DetailLowonganScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="KelolaLowongan"
          component={KelolaLowonganScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="EditLowongan"
          component={EditLowonganScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="StatusLowongan"
          component={StatusLowonganScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="KelolaStatusLowongan"
          component={KelolaStatusLowonganScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="NonaktifkanSementara"
          component={NonaktifkanSementaraScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="HapusLowonganBerhasil"
          component={HapusLowonganBerhasilScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Talenta"
          component={Talenta}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailProfileKandidatTalenta"
          component={DetailProfileKandidatTalenta}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="TawarkanLowonganTalenta"
          component={TawarkanLowonganTalenta}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="PenawaranBerhasilTalenta"
          component={PenawaranBerhasilTalenta}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ChatDetail"
          component={ChatDetailScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ProfilPerusahaan"
          component={ProfilPerusahaan}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="EditProfilePerusahaan"
          component={EditProfilePerusahaanScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DataPerusahaan"
          component={DataPerusahaanScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="StatusPengajuanData"
          component={StatusPengajuanDataScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="NotifikasiPerusahaan"
          component={NotifikasiPerusahaanScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailPelamar"
          component={DetailPelamarScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="DetailPelamarDiterima"
          component={DetailPelamarDiterimaScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="ReviewPelamar"
          component={ReviewPelamarScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="VerifikasiPelamar"
          component={VerifikasiPelamarScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="VerifikasiAkademik"
          component={VerifikasiAkademikScreen}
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

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AuthenticatedApp />
      </AuthProvider>
    </SafeAreaProvider>
  );
}