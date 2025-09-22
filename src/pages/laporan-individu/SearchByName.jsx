import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Row, Container, Button } from "react-bootstrap";
import TableComponent from "../../components/TableComponent"; 
import CreateKakitangan from "../tetapan-kriteria/kakitangan/Create";
import useKakitanganStore from "../../store/kakitangan-store";
import "../../assets/styles/styles_laporan_individu.css";
import ShowByName from "./ShowByName";

export default function SearchByName() {
  const { kakitangans, fetchKakitangans } = useKakitanganStore();

  useEffect(() => {
    fetchKakitangans();
  }, [fetchKakitangans]);

  const navigate = useNavigate();

  const handleView = (row) => {
    navigate("/laporan-individu/hasil-carian", { state: { kakitangan: row.original } });
  };

  const data = useMemo(() => kakitangans, [kakitangans]);

  const [selectedKakitangan, setSelectedKakitangan] = useState(null);

  const columns = useMemo(() => [
    {
      header: "Bil",
      accessorFn: (row, i) => i + 1,
      id: "index",
    },
    {
      header: "ID Kakitangan",
      accessorKey: "idKakitangan",
    },
    {
      header: "Nama Kakitangan",
      accessorKey: "namaKakitangan",
    },
    {
      header: "Tindakan",
      cell: ({ row }) => (
        <Button className="view-btn" onClick={() => handleView(row)}>Lihat</Button>
      ),
    },
  ]);

  const [sorting, setSorting] = useState([]);
  const [filterValue, setFilterValue] = useState("");

  const onFilterChange = (value) => {
    setFilterValue(value);
    setFiltering(value);
  };

  return (
    <>
      {selectedKakitangan ? (
        <ShowByName
          kakitangan={selectedKakitangan}
          goBack={() => setSelectedKakitangan(null)}
        />
      ) : (
        <>
          <Container fluid className="search-bar-section">
            <Row>
              <div className="col-md-9">
                <Form className="search-bar">
                  <Row>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder="Cari melalui ID atau nama kakitangan"
                        value={filterValue}
                        onChange={(e) => onFilterChange(e.target.value)}
                      />
                    </Form.Group>
                  </Row>
                </Form>
              </div>
              <div className="col-md-3 searchbar-m">
                <CreateKakitangan onAddSuccess={fetchKakitangans} />
              </div>
            </Row>
          </Container>

          <Container fluid>
            <div className="table-section">
              <Row>
                <div className="col-md-9">
                  <h3 className="table-title">Senarai Kakitangan</h3>
                </div>
              </Row>
            </div>
            <hr />
            <TableComponent
              data={data}
              columns={columns}
              sorting={sorting}
              setSorting={setSorting}
              filtering={filterValue}
            />
          </Container>
        </>
      )}
    </>
  );
}
