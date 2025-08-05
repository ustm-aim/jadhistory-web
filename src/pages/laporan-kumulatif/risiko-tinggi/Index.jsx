import SearchResultLaporanKumulatifRisikoTinggi from "./SearchResult";
import "../../../assets/styles/styles_laporan_kumulatif.css"

function LaporanRisikoTinggi() {
  return (
    <>
      <div className="page-title">
        <h2>Laporan Kumulatif Risiko Tinggi</h2>
        <hr />
        <h3>Tapis Laporan Kumulatif Risiko Tinggi</h3>
      </div>

      <div className="page-content">
        <SearchResultLaporanKumulatifRisikoTinggi />
      </div>
    </>
  );
}

export default LaporanRisikoTinggi;
