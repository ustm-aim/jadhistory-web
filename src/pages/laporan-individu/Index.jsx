import React from "react";
import SearchUntukLaporanIndividu from "./Search";
import SearchByName from "./SearchByName";
import "../../assets/styles/styles_laporan_individu.css";

function LaporanIndividu() {
  return (
    <>
      <div className="page-title">
        <h2>Laporan Individu</h2>
        <hr />
        <h3>Carian Laporan Individu Kakitangan</h3>
      </div>

      <div className="page-content">
        <SearchByName/>
        {/* <SearchUntukLaporanIndividu /> */}
      </div>
    </>
  );
}

export default LaporanIndividu;
