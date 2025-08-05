import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Row, Col, Form, Button, Container } from "react-bootstrap";
import TableComponent from "../../components/TableComponent";
import ExportButton from "../../components/functional-buttons/ExportBtn";
import ImportButton from "../../components/functional-buttons/ImportBtn";
import useLaporanIndividuStore from "../../store/laporan-individu-store";
import { FaFileDownload } from "react-icons/fa";
import "../../assets/styles/styles_laporan_individu.css";
import axiosCustom from "../../axios";
import * as FileSaver from "file-saver";
import * as Papa from "papaparse";

export default function ShowByName() {
  /* ************************************************************************/
  /* *************************** FRONTEND ***********************************/
  /* ************************************************************************/
  // Retrieve kakitangan from state, or undefined if not passed
  const location = useLocation();
  const kakitangan = location.state?.kakitangan;

  const navigate = useNavigate();
  
  /* ************************************************************************/
  /* **************************** BACKEND ***********************************/
  /* ************************************************************************/
  const { handleDeleteLaporanIndividu } = useLaporanIndividuStore();

  // SORTING AND FILTERING
  const [sorting, setSorting] = useState([]);
  const [filterValue, setFilterValue] = useState("");

  useEffect(() => {
    const fetchAudits = async () => {
      try {
        const idKakitangan = kakitangan?.idKakitangan; // Check if kakitangan is defined
        if (!idKakitangan) return;

        const response = await axiosCustom.get(
          `laporan-individu/hasil-carian/kesalahan-berulang/${idKakitangan}`
        );
        setAudits(response.data);
      } catch (error) {
        console.error("Failed to fetch audits:", error);
      }
    };

    if (kakitangan) fetchAudits();
  }, [kakitangan]);

  const [audits, setAudits] = useState({ senaraiKetidakpatuhanKakitangan: [] });
  
  const data = useMemo(
    () => audits.senaraiKetidakpatuhanKakitangan || [],
    [audits]
  );

  const filteredData = useMemo(() => {
    return data.filter((row) =>
      Object.values(row).some((value) =>
        value?.toString().toLowerCase().includes(filterValue.toLowerCase())
      )
    );
  }, [data, filterValue]);

  // Table Laporan Ketidakpatuhan
  const columnsLaporanKetidakpatuhan = useMemo(
    () => [
      {
        header: "Bil",
        accessorFn: (row, i) => i + 1,
        id: "index",
      },
      {
        header: "Risiko",
        accessorKey: "tahapRisikoAudit",
      },
      {
        header: "Kesalahan Berulang",
        accessorKey: "kesalahanBerulang",
      },
      {
        header: "Tarikh Mesyuarat Penutup",
        accessorKey: "tarikhAudit",
      },
      {
        header: "Wilayah",
        accessorKey: "wilayah.namaWilayah",
      },
      {
        header: "Cawangan",
        accessorKey: "cawangan.namaCawangan",
      },
      {
        header: "Jawatan",
        accessorKey: "jawatanKakitangan",
      },
      {
        header: "Bahagian",
        accessorKey: "bahagian.namaBahagian",
      },
      {
        header: "Jabatan",
        accessorKey: "jabatan.namaJabatan",
      },
      {
        header: "Unit",
        accessorKey: "unit.namaUnit",
      },
      {
        header: "Jenis Audit",
        accessorKey: "jenis_audit.namaJenisAudit",
      },
      {
        header: "Skop Semakan",
        accessorKey: "skop_semakan.namaSkopSemakan",
      },
      {
        header: "Skop Kriteria",
        accessorKey: "skop_kriteria.namaSkopKriteria",
      },
      {
        header: "Aktiviti Semakan",
        accessorKey: "aktiviti_semakan.namaAktivitiSemakan",
      },
      {
        header: "Kriteria Ketidakpatuhan",
        accessorKey: "kriteria_ketidakpatuhan.namaKriteriaKetidakpatuhan",
      },
      {
        header: "Catatan",
        accessorKey: "catatanAudit",
      },
      {
        header: "Surat Dikeluarkan",
        accessorKey: "",
      },
      {
        header: "Peringkat",
        accessorKey: "",
      },
      {
        header: "Notis Peringatan",
        cell: ({ row }) => (
          <>
            <a 
              href="/files/12345_Notis_Peringatan.pdf" 
              className="file-download-link d-inline-flex align-items-center gap-2"
              download
            >
              <FaFileDownload size={35} />
              12345_Notis Peringatan.pdf
            </a>
          </>
        ),
      },
      {
        header: "Tindakan",
        cell: ({ row }) => (
          <>
            <Link
              to="/edit-ketidakpatuhan"
              state={{
                id: audits.id,
                namaKakitangan: kakitangan?.namaKakitangan,
                idKakitangan: kakitangan?.idKakitangan,
                audits: row.original,
              }}
            >
              <Button className="edit-ketidakpatuhan-btn">Edit</Button>
            </Link>
            
            <Button
              onClick={() => handleDeleteLaporanIndividu(row.original.id)}
              className="delete-btn"
            >
              Padam
            </Button>
          </>
        ),
      },
    ],
    [
      handleDeleteLaporanIndividu,
      audits.id,
      kakitangan?.namaKakitangan,
      kakitangan?.idKakitangan,
    ]
  );

  // Table Laporan Risiko Tinggi
  const columnsLaporanRisikoTinggi = useMemo(
    () => [
      {
        header: "Bil",
        accessorFn: (row, i) => i + 1,
        id: "index",
      },
      {
        header: "Tarikh Mesyuarat Penutup",
        accessorKey: "tarikhAudit",
      },
      {
        header: "Wilayah",
        accessorKey: "wilayah.namaWilayah",
      },
      {
        header: "Cawangan",
        accessorKey: "cawangan.namaCawangan",
      },
      {
        header: "Jawatan",
        accessorKey: "jawatanKakitangan",
      },
      {
        header: "Bahagian",
        accessorKey: "bahagian.namaBahagian",
      },
      {
        header: "Jabatan",
        accessorKey: "jabatan.namaJabatan",
      },
      {
        header: "Unit",
        accessorKey: "unit.namaUnit",
      },
      {
        header: "Jenis Audit",
        accessorKey: "jenis_audit.namaJenisAudit",
      },
      {
        header: "Skop Semakan",
        accessorKey: "skop_semakan.namaSkopSemakan",
      },
      {
        header: "Penemuan / Perkara",
        accessorKey: "catatanAudit",
      },
{
        header: "Surat Dikeluarkan",
        accessorKey: "",
      },
      {
        header: "Peringkat",
        accessorKey: "",
      },
      {
        header: "Notis Peringatan",
        cell: ({ row }) => (
          <>
            <a 
              href="/files/12345_Notis_Peringatan.pdf" 
              className="file-download-link d-inline-flex align-items-center gap-2"
              download
            >
              <FaFileDownload size={35} />
              12345_Notis Peringatan.pdf
            </a>
          </>
        ),
      },
      {
        header: "Tindakan",
        cell: ({ row }) => (
          <>
            <Link
              to="/edit-risiko-tinggi"
              state={{
                id: audits.id,
                namaKakitangan: kakitangan?.namaKakitangan,
                idKakitangan: kakitangan?.idKakitangan,
                audits: row.original,
              }}
            >
              <Button className="edit-ketidakpatuhan-btn">Edit</Button>
            </Link>
            
            <Button
              onClick={() => handleDeleteLaporanIndividu(row.original.id)}
              className="delete-btn"
            >
              Padam
            </Button>
          </>
        ),
      },
    ],
    [
      handleDeleteLaporanIndividu,
      audits.id,
      kakitangan?.namaKakitangan,
      kakitangan?.idKakitangan,
    ]
  );

  // HANDLE FILTER CHANGE
  const onFilterChange = (value) => {
    setFilterValue(value); // UPDATE THE STATE
  };

  // HANDLE EXPORT UNIT
  const handleExportReportIndividu = () => {
    // Use filteredData for export if there's a filter value (i.e., search term)
    const dataToExport = filterValue ? filteredData : data;

    // Prepare CSV data from filtered or all data
    const csvData = dataToExport.map((reportIndividu, index) => ({
      Bil: index + 1,
      Risiko: reportIndividu.tahapRisikoAudit,
      "Kesalahan Berulang": reportIndividu.kesalahanBerulang,
      "Tarikh Mesyuarat Penutup": reportIndividu.tarikhAudit,
      Wilayah: reportIndividu.wilayah?.namaWilayah || "",
      Cawangan: reportIndividu.cawangan?.namaCawangan || "",
      Jawatan: reportIndividu.jawatanKakitangan,
      Bahagian: reportIndividu.bahagian?.namaBahagian || "",
      Jabatan: reportIndividu.jabatan?.namaJabatan || "",
      Unit: reportIndividu.unit?.namaUnit || "",
      "Jenis Audit": reportIndividu.jenis_audit?.namaJenisAudit || "",
      "Skop Semakan": reportIndividu.skop_semakan?.namaSkopSemakan || "",
      "Skop Kriteria": reportIndividu.skop_kriteria?.namaSkopKriteria || "",
      "Aktiviti Semakan":
        reportIndividu.aktiviti_semakan?.namaAktivitiSemakan || "",
      "Kriteria Ketidakpatuhan":
        reportIndividu.kriteria_ketidakpatuhan?.namaKriteriaKetidakpatuhan ||
        "",
      Catatan: reportIndividu.catatanAudit,
    }));

    // Convert to CSV format
    const csv = Papa.unparse(csvData);

    // Create a Blob and save as CSV file
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    FileSaver.saveAs(blob, "SENARAI KETIDAKPATUHAN KAKITANGAN.csv");
  };

  return (
    <>
      <div className="page-title">
        <h2>Laporan Individu</h2>
        <hr />
        
        <h3>Carian Laporan Individu Kakitangan</h3>
      </div>

      <div className="page-content">
        {/* Info Kakitangan */}
        <div className="kakitangan-info-container">
          <div className="kakitangan-info">
            <Row>
              <Col xs={12}>
                <Form.Group>
                  <Form.Label>Nama Kakitangan</Form.Label>

                  <Form.Control
                    type="text"
                    value={kakitangan.namaKakitangan}
                    disabled
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col xs={12}>
                <Form.Group>
                  <Form.Label>ID Kakitangan</Form.Label>

                  <Form.Control
                    type="text"
                    value={kakitangan.idKakitangan}
                    disabled
                  />
                </Form.Group>
              </Col>
            </Row>
          </div>
        </div>

        {/* Repeated Misdemeanour Indivdual Report */}
        <div className="mt-4">
          <Container fluid>
            <div className="laporan-individu-table">
              <Row className="align-items-center">
                <Col xs={12} md={8}>
                  <h3 className="laporan-individu-table-title">
                    Senarai Laporan Kesalahan Berulang
                  </h3>
                </Col>

                <Col xs={12} md={4} className="mt-2 mt-md-0 text-md-end">
                  <Link
                    to="/tambah-kesalahan-berulang"
                    state={{
                      id: kakitangan.id,
                      namaKakitangan: kakitangan.namaKakitangan,
                      idKakitangan: kakitangan.idKakitangan,
                    }}
                  >
                    <Button className="to-page-tambah-kesalahan-berulang-btn">
                      Tambah Kesalahan Berulang
                    </Button>
                  </Link>
                </Col>
              </Row>
            </div>

            <hr />

            <Container fluid className="search-bar-section mb-4">
              <Form className="search-bar">
                <Row>
                  <Form.Group className="col-md-12">
                    <Form.Control
                      type="text"
                      placeholder="Carian melalui data kesalahan berulang kakitangan . . ."
                      value={filterValue}
                      onChange={(e) => onFilterChange(e.target.value)}
                    />
                  </Form.Group>
                </Row>
              </Form>
            </Container>

            <TableComponent
              data={filteredData}
              columns={columnsLaporanKetidakpatuhan}
              sorting={sorting}
              setSorting={setSorting}
            />

            <div className="functional-btns-container mt-3">
              <ExportButton onClick={handleExportReportIndividu} />
              <ImportButton disabled={true} />
            </div>
          </Container>
        </div>

        {/* High Risk Individual Report */}
        <div className="mt-5 pt-5">
          <Container fluid>
            <Row className="align-items-center">
              <Col xs={12} md={8}>
                <h3 className="laporan-individu-table-title">
                  Senarai Laporan Risiko Tinggi Kakitangan
                </h3>
              </Col>
              
              <Col xs={12} md={4} className="mt-2 mt-md-0 text-md-end">
                <Link
                  to="/tambah-risiko-tinggi"
                  state={{
                    id: kakitangan.id,
                    namaKakitangan: kakitangan.namaKakitangan,
                    idKakitangan: kakitangan.idKakitangan,
                  }}
                >
                  <Button className="to-page-tambah-risiko-tinggi-btn">
                    Tambah Risiko Tinggi
                  </Button>
                </Link>
              </Col>
            </Row>

            <hr />

            <Container fluid className="search-bar-section mb-4">
              <Form className="search-bar">
                <Row>
                  <Form.Group className="col-md-12">
                    <Form.Control
                      type="text"
                      placeholder="Carian melalui data risiko tinggi kakitangan . . ."
                      value={filterValue}
                      onChange={(e) => onFilterChange(e.target.value)}
                    />
                  </Form.Group>
                </Row>
              </Form>
            </Container>

            <TableComponent
              data={filteredData}
              columns={columnsLaporanRisikoTinggi}
              sorting={sorting}
              setSorting={setSorting}
            />

            <div className="functional-btns-container mt-4">
              <div>
                <ExportButton onClick={handleExportReportIndividu} />
                
                <ImportButton disabled={true} />
              </div>

              <div className="mt-4 text-end">
                <Button
                  className="ms-1 functional-btn"
                  onClick={() => navigate(-1)}
                >
                  Kembali
                </Button>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}
