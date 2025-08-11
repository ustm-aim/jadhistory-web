import { useLocation, useNavigate } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import ShowByNameKesalahanBerulang from "./kesalahan-berulang/ShowByNameKesalahanBerulang";
import "../../assets/styles/styles_laporan_individu.css";

export default function ShowByName() {
  /* ************************************************************************/
  /* *************************** FRONTEND ***********************************/
  /* ************************************************************************/
  // Retrieve kakitangan from state, or undefined if not passed
  const location = useLocation();
  const kakitangan = location.state?.kakitangan;
  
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
        <ShowByNameKesalahanBerulang />

        {/* <div className="mt-4">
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
        </div> */}

        {/* High Risk Individual Report */}
        {/* <div className="mt-5 pt-5">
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
        </div> */}
      </div>
    </>
  );
}
