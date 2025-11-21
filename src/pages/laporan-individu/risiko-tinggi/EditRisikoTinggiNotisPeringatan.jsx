import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button, Table } from "react-bootstrap";
import useLaporanIndividuStore from "../../../store/laporan-individu-store";
import { NotisPeringatanSectionComponent } from "../../../components/NotisPeringatanSectionComponent";
import "../../../assets/styles/styles_laporan_individu.css";
import Swal from "sweetalert2";

function EditRisikoTinggiNotisPeringatan() {
  const location = useLocation();
  const { risikos } = location.state || {};

  const navigate = useNavigate();

  const { 
    handleEditLaporanIndividu, 
    handleCreateRisikoTinggiNotisPeringatan, 
    handleDeleteRisikoTinggiNotisPeringatan, 
  } = useLaporanIndividuStore();

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      notisPeringatan: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "notisPeringatan",
  });

  // Load existing risiko data into form
  useEffect(() => {
    if (risikos) {
      const existing = risikos.risiko_peringatans?.map((item) => ({
        tarikhSuratDikeluarkan: item.tarikhSuratDikeluarkan || "",
        peringkat: item.peringkat || "",
        notisPeringatan: [],
        existingFile: {
          fileUrl: item.fileUrl,
          notisPeringatanFile: item.notisPeringatanFile,
        },
      })) || [];

      reset({ notisPeringatan: existing });
    }
  }, [risikos, reset]);

  const handleCancel = () => navigate(-1);

  const existingFields = fields.filter((_, i) => risikos?.risiko_peringatans?.[i]);
  const newFields = fields.filter((_, i) => !risikos?.risiko_peringatans?.[i]);

  const onSubmitDeleteNotisPeringatan = (data) => {
    handleEditLaporanIndividu(risikos.id, { notisPeringatan: data.notisPeringatan });
  };

  const onSubmitCreateNotisPeringatan = (data) => {
    // Filter only the new fields (without existingFile)
    const newNotices = data.notisPeringatan.filter(
      (item) => !item.existingFile && item.notisPeringatan?.length > 0
    );

    if (newNotices.length === 0) {
      Swal.fire({
        icon: "info",
        title: "Tiada Notis Baharu",
        text: "Tiada notis peringatan baharu",
      });     
      
      return;
    }

    handleCreateRisikoTinggiNotisPeringatan(risikos.id, { notisPeringatan: newNotices });
  };

  return (
    <>
      <div className="page-title">
        <h2>Laporan Individu</h2>
        <hr />
        <h3>Edit Notis Peringatan</h3>
      </div>

      <div className="edit-ketidakpatuhan-form-container">
        <Container>
          <Form onSubmit={handleSubmit(onSubmitDeleteNotisPeringatan)}>
            <div>
              <h4>Senarai Notis Peringatan Sedia Ada</h4>
              <hr />

              <Table responsive>
                <thead>
                  <tr>
                    <th>Bil.</th>
                    <th>Fail</th>
                    <th>Tarikh Surat Dikeluarkan</th>
                    <th>Peringkat</th>
                    <th>Tindakan</th>
                  </tr>
                </thead>

                <tbody>
                  {existingFields.length > 0 ? (
                    existingFields.map((field, index) => {
                      const existingData = risikos.risiko_peringatans[index];

                      return (
                        <tr key={field.id}>
                          <td>{index + 1}</td>
                          <td>
                            <a
                              href={existingData.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {existingData.notisPeringatanFile}
                            </a>
                          </td>
                          <td>{existingData.tarikhSuratDikeluarkan}</td>
                          <td>{existingData.peringkat}</td>
                          <td>
                            <Button
                              variant="danger"
                              onClick={() => handleDeleteRisikoTinggiNotisPeringatan(existingData.id)}
                            >
                              Padam
                            </Button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center text-muted">
                        Tiada Notis Peringatan
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </Form>
        </Container>
      </div>

      <div className="edit-ketidakpatuhan-form-container">
        <Container>
          <Form onSubmit={handleSubmit(onSubmitCreateNotisPeringatan)}>
            <div className="notis-peringatan-baharu mt-4">
              <h4>Notis Peringatan Baharu</h4>
              <hr />

              {newFields.map((field, index) => (
                <Row key={field.id} className="mb-3">
                  <Col>
                    <NotisPeringatanSectionComponent
                      index={existingFields.length + index}
                      control={control}
                      remove={remove}
                      errors={errors}
                    />
                  </Col>
                </Row>
              ))}

              {/* Instructional Label (if no notice yet) */}
              {fields.length === 0 && (
                <Row>
                  <Col>
                    <div className="mt-4 mb-2 text-muted">
                      **Sekiranya anda ingin menambah <strong>Notis Peringatan</strong>, sila klik butang <strong>"+ Tambah Notis"</strong> di bawah.
                      Maksimum <strong>5 notis</strong> dibenarkan.
                    </div>
                  </Col>
                </Row>
              )}

              {/* Warning when max is reached */}
              {fields.length >= 5 && (
                <Row>
                  <Col>
                    <div className="mb-2 text-muted">
                      Maksimum 5 notis peringatan sahaja dibenarkan.
                    </div>
                  </Col>
                </Row>
              )}

              {/* Add button notis peringatan */}
              <Row>
                <Col>
                  <Button
                    type="button"
                    className="my-2"
                    onClick={() => {
                      if (fields.length < 5) append({ notisPeringatan: [], peringkat: "" });
                    }}
                    disabled={fields.length >= 5}
                  >
                    + Tambah Notis
                  </Button>
                </Col>
              </Row>

              <div className="edit-ketidakpatuhan-actions mt-4">
                <Button type="submit" className="tambah-ketidakpatuhan-btn">
                  Simpan
                </Button>{" "}

                <Button onClick={handleCancel} className="cancel-btn">
                  Kembali
                </Button>
              </div>
            </div>

          </Form>
        </Container>
      </div>
    </>
  );
}

export default EditRisikoTinggiNotisPeringatan;
