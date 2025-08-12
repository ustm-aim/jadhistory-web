import React, { useEffect, useMemo, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Row, Col, Form, Button, Container } from "react-bootstrap";
import TableComponent from "../../../components/TableComponent";
import ExportButton from "../../../components/functional-buttons/ExportBtn";
import ImportButton from "../../../components/functional-buttons/ImportBtn";
import useLaporanIndividuStore from "../../../store/laporan-individu-store";
import { FaFileDownload } from "react-icons/fa";
import "../../../assets/styles/styles_laporan_individu.css";
import axiosCustom from "../../../axios";
import * as FileSaver from "file-saver";
import * as Papa from "papaparse";

export default function ShowByNameKesalahanBerulang() {
  /* ************************************************************************/
  /* *************************** FRONTEND ***********************************/
  /* ************************************************************************/
  // Retrieve kakitangan from state, or undefined if not passed
  const location = useLocation();
  const kakitangan = location.state?.kakitangan;
  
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

  const [audits, setAudits] = useState({ senaraiKesalahanBerulang: [] });
  
  const data = useMemo(
    () => audits.senaraiKesalahanBerulang || [],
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
        accessorKey: "jawatan.namaJawatan",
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
        header: "Tarikh Surat Dikeluarkan",
        cell: ({ row }) => {
          const peringatans = row.original.audit_peringatans || [];
          return (
            <div className="flex flex-col gap-1">
              {peringatans.map((peringatan, index) => (
                <div key={index} className="border-b border-gray-300 pb-1">
                  {peringatan.tarikhSuratDikeluarkan || "N/A"}
                </div>
              ))}
            </div>
          );
        },
      },
      {
        header: "Peringkat",
        cell: ({ row }) => {
          const peringatans = row.original.audit_peringatans || [];
          return (
            <div className="flex flex-col gap-1">
              {peringatans.map((peringatan, index) => (
                <div key={index} className="border-b border-gray-300 pb-1">
                  {peringatan.peringkat || "N/A"}
                </div>
              ))}
            </div>
          );
        },
      },
      {
        header: "Notis Peringatan",
        cell: ({ row }) => {
          const files = row.original.audit_peringatans || [];
          const baseURL = "http://127.0.0.1:8000/storage";

          return (
            <div className="flex flex-col gap-1">
              {files.map((file, index) => (
                <div key={index} className="border-b border-gray-300 pb-1">
                  {file.notisPeringatanPath ? (
                    <a
                      href={`${baseURL}/${file.notisPeringatanPath.replace(/^storage[\\/]/, '').replace(/\\/g, '/')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline flex items-center gap-2"
                    >
                      <FaFileDownload size={20} />
                      {file.notisPeringatanFile}
                    </a>
                  ) : (
                    <span>-</span>
                  )}
                </div>
              ))}
            </div>
          );
        },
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
      "Tarikh Surat Dikeluarkan": reportIndividu.audit_peringatans?.map(p => p.tarikhSuratDikeluarkan).join("; ") || "",
      "Peringkat": reportIndividu.audit_peringatans?.map(p => p.peringkat).join("; ") || "",
    }));

    // Convert to CSV format
    const csv = Papa.unparse(csvData);

    // Create a Blob and save as CSV file
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    FileSaver.saveAs(blob, "SENARAI KESALAHAN BERULANG.csv");
  };

  return (
    <>
      <div className="page-content">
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
      </div>
    </>
  );
}
