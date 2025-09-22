import React from 'react'
import ShowJawatanList from './Show'
import "../../../assets/styles/styles_tetapan_kriteria.css"

export default function IndexJawatan() {
  return (
    <>
      <div className='page-title'>
        <h2>Tetapan Jawatan</h2>
        <hr />
        <h3>Cari Jawatan</h3>
      </div>

      <div className='page-content'>
        <ShowJawatanList />
      </div>
    </>
  )
}
