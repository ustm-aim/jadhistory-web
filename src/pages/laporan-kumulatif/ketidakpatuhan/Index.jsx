import SearchResultLaporanKetidakpatuhan from "./SearchResult";
import "../../../assets/styles/styles_laporan_kumulatif.css"

function LaporanKetidakpatuhan() {
  return (
    <>
      <div className="page-title">
        <h2>Laporan Kumulatif Ketidakpatuhan</h2>
        <hr />
        
        <h3>Tapis Laporan Kumulatif Ketidakpatuhan</h3>
      </div>

      <div className="page-content">
        <SearchResultLaporanKumulatifKesalahanBerulang />
      </div>
    </>
  );
}

export default LaporanKetidakpatuhan;
