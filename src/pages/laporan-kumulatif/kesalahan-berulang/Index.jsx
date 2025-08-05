import SearchResultLaporanKumulatifKesalahanBerulang from "./SearchResult";
import "../../../assets/styles/styles_laporan_kumulatif.css"

function LaporanKesalahanBerulang() {
  return (
    <>
      <div className="page-title">
        <h2>Laporan Kumulatif Kesalahan Berulang</h2>
        <hr />
        <h3>Tapis Laporan Kumulatif Kesalahan Berulang</h3>
      </div>

      <div className="page-content">
        <SearchResultLaporanKumulatifKesalahanBerulang />
      </div>
    </>
  );
}

export default LaporanKesalahanBerulang;
