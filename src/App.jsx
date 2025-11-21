import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/page layout/Layout";
import NotFound from "./pages/http-request/NotFound";

import SignIn from "./views/auth/SignIn";
import SignUp from "./views/auth/SignUp";
import Profile from "./pages/profil/Index";
import Dashboard from "./pages/dashboard/Index";
import IndexTetapanPengguna from "./pages/tetapan-pengguna/Index";

import LaporanIndividu from "./pages/laporan-individu/Index";
import ShowByName from "./pages/laporan-individu/ShowByName";
import TambahKetidakpatuhan from "./pages/laporan-individu/ketidakpatuhan/TambahKetidakpatuhan";
import EditKetidakpatuhan from "./pages/laporan-individu/ketidakpatuhan/EditKetidakpatuhan";
import EditKetidakpatuhanNotisPeringatan from "./pages/laporan-individu/ketidakpatuhan/EditKetidakpatuhanNotisPeringatan";
import TambahRisikoTinggi from "./pages/laporan-individu/risiko-tinggi/TambahRisikoTinggi";
import EditRisikoTinggi from "./pages/laporan-individu/risiko-tinggi/EditRisikoTinggi";
import EditRisikoTinggiNotisPeringatan from "./pages/laporan-individu/risiko-tinggi/EditRisikoTinggiNotisPeringatan";

import LaporanKetidakpatuhan from "./pages/laporan-kumulatif/ketidakpatuhan/Index";
import LaporanRisikoTinggi from "./pages/laporan-kumulatif/risiko-tinggi/Index";

import IndexKakitangan from "./pages/tetapan-kriteria/kakitangan/Index";
import IndexJawatan from "./pages/tetapan-kriteria/jawatan/Index";
import IndexWilayah from "./pages/tetapan-kriteria/wilayah/Index";
import IndexCawangan from "./pages/tetapan-kriteria/cawangan/Index";
import IndexBahagian from "./pages/tetapan-kriteria/bahagian/Index";
import IndexJabatan from "./pages/tetapan-kriteria/jabatan/Index";
import IndexUnit from "./pages/tetapan-kriteria/unit/Index";
import IndexJenisAudit from "./pages/tetapan-kriteria/jenis-audit/Index";
import IndexSkopSemakan from "./pages/tetapan-kriteria/skop-semakan/Index";
import IndexSkopKriteria from "./pages/tetapan-kriteria/skop-kriteria/Index";
import IndexAktivitSemakan from "./pages/tetapan-kriteria/aktiviti-semakan/Index";
import IndexKriteriaKetidakpatuhan from "./pages/tetapan-kriteria/kriteria-ketidakpatuhan/Index";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* ROUTE AUTHENTICATION */}
          <Route index element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />

          {/* ROUTE USER PROFILE */}
          <Route path="/" element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profil" element={<Profile />} />

            {/* ROUTE INDIVIDUAL REPORT */}
            <Route
              path="/laporan-individu/hasil-carian"
              element={<ShowByName />}
            />
            <Route path="/laporan-individu" element={<LaporanIndividu />} />

            {/* Non-compliance report */}
            <Route
              path="/tambah-ketidakpatuhan"
              element={<TambahKetidakpatuhan />}
            />
            <Route
              path="/edit-ketidakpatuhan"
              element={<EditKetidakpatuhan />}
            />
            <Route
              path="/edit-ketidakpatuhan-notis-peringatan"
              element={<EditKetidakpatuhanNotisPeringatan />}
            />
            
            {/* High risk report */}
            <Route
              path="/tambah-risiko-tinggi"
              element={<TambahRisikoTinggi />}
            />
            <Route
              path="/edit-risiko-tinggi"
              element={<EditRisikoTinggi />}
            />
            <Route
              path="/edit-risiko-tinggi-notis-peringatan"
              element={<EditRisikoTinggiNotisPeringatan />}
            />

            {/* ROUTE CUMULATIVE REPORT */}
            <Route 
              path="/laporan-ketidakpatuhan" 
              element={<LaporanKetidakpatuhan />} 
            />
            <Route 
              path="/laporan-risiko-tinggi" 
              element={<LaporanRisikoTinggi />} 
            />

            {/* ROUTE USER SETTING */}
            <Route
              path="/tetapan-pengguna"
              element={<IndexTetapanPengguna />}
            />

            {/* ROUTE CRITERIA SETTING */}
            <Route path="/kakitangan" element={<IndexKakitangan />} />
            <Route path="/jawatan" element={<IndexJawatan/>} />

            <Route path="/wilayah" element={<IndexWilayah />} />
            <Route path="/cawangan" element={<IndexCawangan />} />

            <Route path="/bahagian" element={<IndexBahagian />} />
            <Route path="/jabatan" element={<IndexJabatan />} />
            <Route path="/unit" element={<IndexUnit />} />

            <Route path="/jenis-audit" element={<IndexJenisAudit />} />
            <Route path="/skop-semakan" element={<IndexSkopSemakan />} />
            <Route path="/skop-kriteria" element={<IndexSkopKriteria />} />
            <Route path="/aktiviti-semakan" element={<IndexAktivitSemakan />} />
            <Route
              path="/kriteria-ketidakpatuhan"
              element={<IndexKriteriaKetidakpatuhan />}
            />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
