import React from "react";
import ShowWilayahList from "./Show";
import "../../../assets/styles/styles_tetapan_kriteria.css";

function IndexWilayah() {
  return (
    <>
      <div className="page-title">
        <h2>Tetapan Wilayah</h2>
        <hr />
        <h3>Cari Wilayah</h3>
      </div>

      <div className="page-content">
        <ShowWilayahList />
      </div>
    </>
  );
}

export default IndexWilayah;
