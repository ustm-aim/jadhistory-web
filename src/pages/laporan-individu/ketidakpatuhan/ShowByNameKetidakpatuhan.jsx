import { useEffect, useMemo, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Row, Col, Form, Button, ButtonGroup, Dropdown, Container } from "react-bootstrap";
import TableComponent from "../../../components/TableComponent";
import ExportButton from "../../../components/functional-buttons/ExportBtn";
import ImportButton from "../../../components/functional-buttons/ImportBtn";
import useLaporanIndividuStore from "../../../store/laporan-individu-store";
import { FaFilePdf } from "react-icons/fa";
import "../../../assets/styles/styles_laporan_individu.css";
import axiosCustom from "../../../axios";
import Swal from "sweetalert2";
import * as FileSaver from "file-saver";
import * as Papa from "papaparse";

export default function ShowByNameKetidakpatuhan() {
  /* ************************************************************************/
  /* *************************** FRONTEND ***********************************/
  /* ************************************************************************/
  // Retrieve kakitangan from state, or undefined if not passed
  const location = useLocation();
  const kakitangan = location.state?.kakitangan;
  
  /* ************************************************************************/
  /* **************************** BACKEND ***********************************/
  /* ************************************************************************/
  // Delete ketidakpatuhan
  const { handleDeleteKetidakpatuhan } = useLaporanIndividuStore();

  // Fetch ketidakpatuhan list
  useEffect(() => {
    const fetchAudits = async () => {
      try {
        const idKakitangan = kakitangan?.idKakitangan; // Check if kakitangan is defined
        if (!idKakitangan) return;

        const response = await axiosCustom.get(
          `laporan-individu/hasil-carian/ketidakpatuhan/${idKakitangan}`
        );

        setAudits(response.data);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Gagal",
          text: "Ralat dalam mengambil maklumat audit",
        });
      }
    };

    if (kakitangan) fetchAudits();
  }, [kakitangan]);

  const [audits, setAudits] = useState({ senaraiKetidakpatuhan: [] });
  
  const data = useMemo(
    () => audits.senaraiKetidakpatuhan || [],
    [audits]
  );

  // Table laporan ketidakpatuhan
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
        accessorFn: (row) => row.jawatan?.namaJawatan ?? row.jawatanKakitangan,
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

          if (peringatans.length === 0) {
            return "N/A";
          }

          return (
            <div className="flex flex-col gap-1">
              {peringatans.map((peringatan, index) => (
                <div key={index}>
                  <span>[{index + 1}] </span>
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

          if (peringatans.length === 0) {
            return <div>N/A</div>;
          }

          return (
            <div className="flex flex-col gap-1">
              {peringatans.map((peringatan, index) => (
                <div key={index} className="border-b border-gray-300 pb-1">
                  <span>[{ index + 1}] </span>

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
          const baseURL = "http://jad1.aim.gov.my/storage";

          if (files.length === 0) {
            return <div>N/A</div>;
          }

          return (
            <div className="flex flex-col gap-1">
              {files.map((file, index) => (
                <div key={index} className="border-b border-gray-300 pb-1">
                  <span>[{ index + 1}] </span>

                  {file.notisPeringatanPath ? (
                    <a
                      href={`${baseURL}/${file.notisPeringatanPath
                        .replace(/^storage[\\/]/, "")
                        .replace(/\\/g, "/")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      <FaFilePdf size={30} /> <br></br>
                      
                      {file.notisPeringatanFile || "N/A"}
                    </a>
                  ) : (
                    <span>N/A</span>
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
            <Dropdown className="edit-dropdown">
              <Dropdown.Toggle className="edit-ketidakpatuhan-btn">
                Edit
              </Dropdown.Toggle>

              <Dropdown.Menu className="edit-dropdown-menu">
                <Dropdown.Item
                  as={Link}
                  to="/edit-ketidakpatuhan"
                  state={{
                    id: audits.id,
                    namaKakitangan: kakitangan?.namaKakitangan,
                    idKakitangan: kakitangan?.idKakitangan,
                    audits: row.original,
                  }}
                >
                  Ketidakpatuhan
                </Dropdown.Item>

                <Dropdown.Item
                  as={Link}
                  to="/edit-ketidakpatuhan-notis-peringatan"
                  state={{
                    id: audits.id,
                    namaKakitangan: kakitangan?.namaKakitangan,
                    idKakitangan: kakitangan?.idKakitangan,
                    audits: row.original,
                  }}
                >
                  Notis Peringatan
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Button
              onClick={() => handleDeleteKetidakpatuhan(row.original.id)}
              className="delete-btn"
            >
              Padam
            </Button>
          </>
        ),
      },
    ],
    [
      handleDeleteKetidakpatuhan,
      audits.id,
      kakitangan?.namaKakitangan,
      kakitangan?.idKakitangan,
    ]
  );

  // Sorting & filtering
  const [sorting, setSorting] = useState([]);
  const [filterValue, setFilterValue] = useState("");

  const filteredData = useMemo(() => {
    return data.filter((row) => {
      // Flatten nested objects into strings
      const flatValues = [];

      Object.values(row).forEach((value) => {
        if (value && typeof value === "object") {
          // If nested object, take its values too
          flatValues.push(...Object.values(value));
        } else {
          flatValues.push(value);
        }
      });

      return flatValues.some((value) =>
        value?.toString().toLowerCase().includes(filterValue.toLowerCase())
      );
    });
  }, [data, filterValue]);


  // Handle filter change
  const onFilterChange = (value) => {
    setFilterValue(value);
  };

  // Handle export
  const handleExportKetidakpatuhanReport = () => {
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

    FileSaver.saveAs(blob, "SENARAI KETIDAKPATUHAN.csv");
  };

  return (
    <>
      <div className="page-content">
        {/* Non-compliance indivdual report */}
        <div className="mt-4">
          <Container fluid>
            {/* Table title and add button */}
            <div className="laporan-individu-table">
              <Row className="align-items-center">
                <Col xs={12} md={8}>
                  <h3 className="laporan-individu-table-title">
                    Senarai Laporan Ketidakpatuhan
                  </h3>
                </Col>

                {/* Tambah ketidakpatuhan button */}
                <Col xs={12} md={4} className="mt-2 mt-md-0 text-md-end">
                  <Link
                    to="/tambah-ketidakpatuhan"
                    state={{
                      id: kakitangan.id,
                      namaKakitangan: kakitangan.namaKakitangan,
                      idKakitangan: kakitangan.idKakitangan,
                    }}
                  >
                    <Button className="to-page-tambah-ketidakpatuhan-btn">
                      Tambah Ketidakpatuhan
                    </Button>
                  </Link>
                </Col>
              </Row>
            </div>

            <hr />

            {/* Search input */}
            <Container fluid className="search-bar-section mb-4">
              <Form className="search-bar">
                <Row>
                  <Form.Group className="col-md-12">
                    <Form.Control
                      type="text"
                      placeholder="Carian melalui data ketidakpatuhan kakitangan . . ."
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

            {/* Eksport & import buttons */}
            <div className="functional-btns-container mt-3">
              <ExportButton onClick={handleExportKetidakpatuhanReport} />
              
              <ImportButton disabled={true} />
            </div>
          </Container>
        </div>
      </div>
    </>
  );
}
