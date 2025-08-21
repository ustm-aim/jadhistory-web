import { useLocation, useNavigate } from "react-router-dom";
import { Row, Col, Form, Button } from "react-bootstrap";
import ShowByNameKetidakpatuhan from "./ketidakpatuhan/ShowByNameKetidakpatuhan";
import ShowByNameRisikoTinggi from "./risiko-tinggi/ShowByNameRisikoTinggi";
import "../../assets/styles/styles_laporan_individu.css";

export default function ShowByName() {
  /* ************************************************************************/
  /* *************************** FRONTEND ***********************************/
  /* ************************************************************************/
  // Retrieve kakitangan from state, or undefined if not passed
  const location = useLocation();
  const kakitangan = location.state?.kakitangan;

  // Navigate to the previous page
  const navigate = useNavigate();
  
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

        {/* Repeated misdemeanour individual report */}
        <ShowByNameKetidakpatuhan />

        {/* High risk individual report */}
        <ShowByNameRisikoTinggi />

        {/* Kembali button */}
        <div className="back-btn-container">
          <Button
            className="functional-btn"
            onClick={() => navigate(-1)}
          >
            Kembali
          </Button>
        </div>
      </div>
    </>
  );
}
