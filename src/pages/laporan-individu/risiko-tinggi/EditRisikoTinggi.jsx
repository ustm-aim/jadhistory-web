import { useEffect } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import useLaporanIndividuStore from "../../../store/laporan-individu-store";
import { useOptionStore } from "../../../store/option-store";
import { NotisPeringatanSectionComponent } from "../../../components/NotisPeringatanSectionComponent";
import "../../../assets/styles/styles_laporan_individu.css";

function EditRisikoTinggi() {
  /* ************************************************************************/
  /* *************************** FRONTEND ***********************************/
  /* ************************************************************************/

  // Display staff info
  const location = useLocation();
  const { namaKakitangan, idKakitangan, risikos } = location.state || {};
  console.log(risikos);

  // Form validation
  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    reset
  } = useForm();

  // Notis peringatan inputs sections
  const { fields, append, remove } = useFieldArray({
    control,
    name: "notisPeringatanInputs",
  });

  // Navigate to the previous page
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate(-1);
  };

  /* ************************************************************************/
  /* **************************** BACKEND ***********************************/
  /* ************************************************************************/

  const {
    jawatanOptions,
    displayJawatans,

    wilayahOptions,
    displayWilayahs,

    displayCawangans,
    filteredCawanganOptions,
    filterCawangansByWilayah,

    bahagianOptions,
    displayBahagians,

    jabatanOptions,
    displayJabatans,

    unitOptions,
    displayUnits,

    filteredJabatanOptions,
    filterJabatansByBahagian,

    filteredUnitOptions,
    filterUnitsByJabatan,

    jenisAuditOptions,
    displayJenisAudits,

    skopSemakanOptions,
    displaySkopSemakans,

    skopKriteriaOptions,
    displaySkopKriterias,

    aktivitiSemakanOptions,
    displayAktivitiSemakans,

    kriteriaKetidakpatuhanOptions,
    displayKriteriaKetidakpatuhans,

    filteredSkopKriteriaOptions,
    filterSkopKriteriasBySkopSemakan,

    filteredAktivitiSemakanOptions,
    filterAktivitiSemakansBySkopKriteria,

    filteredKriteriaKetidakpatuhanOptions,
    filterKriteriaKetidakpatuhansByAktivitiSemakan,
  } = useOptionStore((state) => ({
    jawatanOptions: state.jawatanOptions,
    displayJawatans: state.displayJawatans,

    wilayahOptions: state.wilayahOptions,
    displayWilayahs: state.displayWilayahs,

    displayCawangans: state.displayCawangans,
    filteredCawanganOptions: state.filteredCawanganOptions,
    filterCawangansByWilayah: state.filterCawangansByWilayah,

    bahagianOptions: state.bahagianOptions,
    displayBahagians: state.displayBahagians,

    jabatanOptions: state.jabatanOptions,
    displayJabatans: state.displayJabatans,

    unitOptions: state.unitOptions,
    displayUnits: state.displayUnits,

    filteredJabatanOptions: state.filteredJabatanOptions,
    filterJabatansByBahagian: state.filterJabatansByBahagian,

    filteredUnitOptions: state.filteredUnitOptions,
    filterUnitsByJabatan: state.filterUnitsByJabatan,

    jenisAuditOptions: state.jenisAuditOptions,
    displayJenisAudits: state.displayJenisAudits,

    skopSemakanOptions: state.skopSemakanOptions,
    displaySkopSemakans: state.displaySkopSemakans,

    skopKriteriaOptions: state.skopKriteriaOptions,
    displaySkopKriterias: state.displaySkopKriterias,

    aktivitiSemakanOptions: state.aktivitiSemakanOptions,
    displayAktivitiSemakans: state.displayAktivitiSemakans,

    kriteriaKetidakpatuhanOptions: state.kriteriaKetidakpatuhanOptions,
    displayKriteriaKetidakpatuhans: state.displayKriteriaKetidakpatuhans,

    filteredSkopKriteriaOptions: state.filteredSkopKriteriaOptions,
    filterSkopKriteriasBySkopSemakan: state.filterSkopKriteriasBySkopSemakan,

    filteredAktivitiSemakanOptions: state.filteredAktivitiSemakanOptions,
    filterAktivitiSemakansBySkopKriteria:
      state.filterAktivitiSemakansBySkopKriteria,

    filteredKriteriaKetidakpatuhanOptions:
      state.filteredKriteriaKetidakpatuhanOptions,
    filterKriteriaKetidakpatuhansByAktivitiSemakan:
      state.filterKriteriaKetidakpatuhansByAktivitiSemakan,
  }));

  // Fetch initial display data
  useEffect(() => {
    displayJawatans();
    displayWilayahs();
    displayCawangans();
    displayBahagians();
    displayJabatans();
    displayUnits();
    displayJenisAudits();
    displaySkopSemakans();
    displaySkopKriterias();
    displayAktivitiSemakans();
    displayKriteriaKetidakpatuhans();
  }, [
    displayJawatans,
    displayWilayahs,
    displayCawangans,
    displayBahagians,
    displayJabatans,
    displayUnits,
    displayJenisAudits,
    displaySkopSemakans,
    displaySkopKriterias,
    displayAktivitiSemakans,
    displayKriteriaKetidakpatuhans,
  ]);

  /* **

    Fetch dependent data when `audits` is provided
  
  ** */
  // Wilayah and Cawangan
  useEffect(() => {
    const fetchAndFilterCawangans = async () => {
      if (risikos?.wilayah?.id) {
        await displayCawangans(); // Fetch cawangan data

        filterCawangansByWilayah(risikos.wilayah.id); // Filter based on wilayah
      }
    };

    fetchAndFilterCawangans();
  }, [risikos?.wilayah?.id, displayCawangans, filterCawangansByWilayah]);

  // Bahagian, Jabatan and Unit
  useEffect(() => {
    const fetchAndFilterJabatans = async () => {
      if (risikos?.bahagian?.id) {
        await displayJabatans(); // Fetch jabatan data

        filterJabatansByBahagian(risikos.bahagian.id); // Filter based on wilayah
      }
    };

    fetchAndFilterJabatans();
  }, [risikos?.bahagian?.id, displayJabatans, filterJabatansByBahagian]);

  useEffect(() => {
    const fetchAndFilterUnits = async () => {
      if (risikos?.jabatan?.id) {
        await displayUnits(); // Fetch unit data

        filterUnitsByJabatan(risikos.jabatan.id); // Filter based on wilayah
      }
    };

    fetchAndFilterUnits();
  }, [risikos?.jabatan?.id, displayUnits, filterUnitsByJabatan]);

  // Skop Semakan, Skop Kriteria, Aktiviti Semakan, Kriteria Ketidakpatuhan
  // useEffect(() => {
  //   const fetchAndFilterSkopKriterias = async () => {
  //     if (risikos?.skop_semakan?.id) {
  //       await displaySkopKriterias(); // Fetch cawangan data

  //       filterSkopKriteriasBySkopSemakan(riskos.skop_semakan.id); // Filter based on wilayah
  //     }
  //   };

  //   fetchAndFilterSkopKriterias();
  // }, [
  //   risikos?.skop_semakan?.id,
  //   displaySkopKriterias,
  //   filterSkopKriteriasBySkopSemakan,
  // ]);

  useEffect(() => {
    const fetchAndFilterAktivitiSemakans = async () => {
      if (risikos?.skop_kriteria?.id) {
        await displayAktivitiSemakans(); // Fetch cawangan data
        
        filterAktivitiSemakansBySkopKriteria(risikos.skop_kriteria.id); // Filter based on wilayah
      }
    };

    fetchAndFilterAktivitiSemakans();
  }, [risikos?.skop_kriteria?.id, displayAktivitiSemakans, filterAktivitiSemakansBySkopKriteria]);

  useEffect(() => {
    const fetchAndFilterKriteriaKetidakpatuhans = async () => {
      if (risikos?.aktiviti_semakan?.id) {
        await displayKriteriaKetidakpatuhans(); // Fetch cawangan data

        filterKriteriaKetidakpatuhansByAktivitiSemakan(risikos.aktiviti_semakan.id); // Filter based on Wilayah
      }
    };

    fetchAndFilterKriteriaKetidakpatuhans();
  }, [risikos?.aktiviti_semakan?.id, displayKriteriaKetidakpatuhans, filterKriteriaKetidakpatuhansByAktivitiSemakan]);

  // Fetch dependent options for `Cawangans` when `audits.wilayah?.id` changes
  useEffect(() => {
    if (risikos) {
      reset({
        wilayahId: risikos.wilayah?.id || "",
        cawanganId: risikos.cawangan?.id || "",
        jawatanId: risikos.jawatan?.id || "",
        bahagianId: risikos.bahagian?.id || "",
        jabatanId: risikos.jabatan?.id || "",
        unitId: risikos.unit?.id || "",
        tarikhRisiko: risikos.tarikhRisiko || "",
        jenisAuditId: risikos.jenis_audit?.id || "",
        skopSemakanId: risikos.skop_semakan?.id || "",
        skopKriteriaId: risikos.skop_kriteria?.id || "",
        aktivitiSemakanId: risikos.aktiviti_semakan?.id || "",
        kriteriaKetidakpatuhanId: risikos.kriteria_ketidakpatuhan?.id || "",
        tahapRisikoAudit: risikos.tahapRisikoAudit || "",
        kesalahanBerulang: risikos.kesalahanBerulang || "",
        penemuanPerkara: risikos.penemuanPerkara || "",

        // Array field
        notisPeringatanInputs: risikos.risiko_peringatans?.map((notisPeringatan) => ({
          tarikhSuratDikeluarkan: notisPeringatan.tarikhSuratDikeluarkan || "",
          peringkat: notisPeringatan.peringkat || "",
          notisPeringatan: [],
          existingFile: {
            fileUrl: notisPeringatan.fileUrl,
            notisPeringatanFile: notisPeringatan.notisPeringatanFile,
          },
        })) || [],
      });
    }
  }, [risikos, setValue, reset]);

  const handleWilayahChange = (e) => {
    const selectedWilayahId = e.target.value;
    setValue("wilayahId", selectedWilayahId);
    filterCawangansByWilayah(selectedWilayahId);
  };

  const handleBahagianChange = (e) => {
    const selectedBahagianId = e.target.value;
    setValue("bahagianId", selectedBahagianId);
    filterJabatansByBahagian(selectedBahagianId);
  };

  const handleJabatanChange = (e) => {
    const selectedJabatanId = e.target.value;
    setValue("jabatanId", selectedJabatanId);
    filterUnitsByJabatan(selectedJabatanId);
  };

  const handleSkopSemakanChange = (e) => {
    const selectedSkopSemakanId = e.target.value;
    setValue("skopSemakanId", selectedSkopSemakanId);
    filterSkopKriteriasBySkopSemakan(selectedSkopSemakanId);
  };

  // Handle edit of ketidakpatuhan kakitangan
  const { handleEditRisikoTinggi } = useLaporanIndividuStore();


  const onSubmit = (data) => {
    handleEditRisikoTinggi(data, risikos.id);
  };

  return (
    <>
      <div className="page-title">
        <h2>Laporan Individu</h2>
        <hr />

        <h3>Edit Risiko Tinggi Kakitangan</h3>
      </div>

      <div className="edit-risiko-tinggi-form-container">
        <Container>
          <div>
            <h4>Maklumat Kakitangan</h4>
            <hr />

            <div className="kakitangan-info">
              <Row>
                <Col xs={12}>
                  <Form.Group>
                    <Form.Label>Nama</Form.Label>

                    <Form.Control type="text" value={namaKakitangan} disabled />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col xs={12}>
                  <Form.Group>
                    <Form.Label>ID Kakitangan</Form.Label>

                    <Form.Control type="text" value={idKakitangan} disabled />
                  </Form.Group>
                </Col>
              </Row>
            </div>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <h4>Lokasi</h4>
              <hr />

              <Row>
                <Col xs={12} xl={6}>
                  <Form.Group>
                    <Form.Label>Wilayah</Form.Label>

                    <Controller
                      id="wilayahId"
                      name="wilayahId"
                      control={control}
                      rules={{ required: "Sila pilih wilayah" }}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Form.Select
                            onChange={(e) => {
                              onChange(e);
                              handleWilayahChange(e);
                            }}
                            value={value}
                          >
                            <option value="">Pilih wilayah</option>
                            {wilayahOptions
                              .sort((a, b) =>
                                a.namaWilayah.localeCompare(b.namaWilayah)
                              )
                              .map((wilayah) => (
                                <option key={wilayah.id} value={wilayah.id}>
                                  {wilayah.namaWilayah}
                                </option>
                              ))}
                          </Form.Select>
                          {errors.wilayahId && (
                            <span className="error-message">
                              {errors.wilayahId.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>

                <Col xs={12} xl={6}>
                  <Form.Group>
                    <Form.Label>Cawangan</Form.Label>

                    <Controller
                      id="cawanganId"
                      name="cawanganId"
                      control={control}
                      rules={{ required: "Sila pilih cawangan" }}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Form.Select
                            onChange={(e) => {
                              onChange(e);
                              setValue("cawanganId", e.target.value);
                            }}
                            value={value}
                          >
                            <option value="">Pilih cawangan</option>
                            {filteredCawanganOptions
                              .sort((a, b) =>
                                a.namaCawangan.localeCompare(b.namaCawangan)
                              )
                              .map((cawangan) => (
                                <option key={cawangan.id} value={cawangan.id}>
                                  {cawangan.namaCawangan}
                                </option>
                              ))}
                          </Form.Select>
                          {errors.cawanganId && (
                            <span className="error-message">
                              {errors.cawanganId.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </div>
            
            <div className="maklumat-terperinci-container">
              <h4>Maklumat Kakitangan Terperinci</h4>
              <hr />

              <Row>
                <Col>
                  <Form.Group>
                    <Form.Label>Jawatan Kakitangan Waktu Audit</Form.Label>

                      <Controller
                        id="jawatanId"
                        name="jawatanId"
                        control={control}
                        rules={{ required: "Sila pilih jawatan" }}
                        render={({ field: { onChange, value } }) => (
                          <>
                            <Form.Select
                              onChange={(e) => {
                                onChange(e);
                                setSelectedJawatan(e.target.value);
                              }}
                              value={value}
                            >
                              <option value="">Pilih jawatan</option>
                              {jawatanOptions
                                .sort((a, b) =>
                                  a.namaJawatan.localeCompare(b.namaJawatan)
                                )
                                .map((jawatan) => (
                                  <option key={jawatan.id} value={jawatan.id}>
                                    {jawatan.namaJawatan}
                                  </option>
                                ))}
                            </Form.Select>
                            {errors.jawatanId && (
                              <span className="error-message">
                                {errors.jawatanId.message}
                              </span>
                            )}
                          </>
                        )}
                      />
                  </Form.Group>
                </Col>

                <Col>
                  <Form.Group>
                    <Form.Label>Bahagian</Form.Label>

                    <Controller
                      id="bahagianId"
                      name="bahagianId"
                      control={control}
                      rules={{ required: "Sila pilih bahagian" }}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Form.Select
                            onChange={(e) => {
                              onChange(e);
                              handleBahagianChange(e);
                            }}
                            value={value}
                          >
                            <option value="">Pilih bahagian</option>
                            {bahagianOptions
                              .sort((a, b) =>
                                a.namaBahagian.localeCompare(b.namaBahagian)
                              )
                              .map((bahagian) => (
                                <option key={bahagian.id} value={bahagian.id}>
                                  {bahagian.namaBahagian}
                                </option>
                              ))}
                          </Form.Select>
                          {errors.bahagianId && (
                            <span className="error-message">
                              {errors.bahagianId.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col>
                  <Form.Group>
                    <Form.Label>Jabatan</Form.Label>

                    <Controller
                      id="jabatanId"
                      name="jabatanId"
                      control={control}
                      rules={{ required: "Sila pilih jabatan" }}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Form.Select
                            onChange={(e) => {
                              onChange(e);
                              handleJabatanChange(e);
                            }}
                            value={value}
                          >
                            <option value="">Pilih jabatan</option>
                            {filteredJabatanOptions
                              .sort((a, b) =>
                                a.namaJabatan.localeCompare(b.namaJabatan)
                              )
                              .map((jabatan) => (
                                <option key={jabatan.id} value={jabatan.id}>
                                  {jabatan.namaJabatan}
                                </option>
                              ))}
                          </Form.Select>
                          {errors.jabatanId && (
                            <span className="error-message">
                              {errors.jabatanId.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>

                <Col>
                  <Form.Group>
                    <Form.Label>Unit</Form.Label>

                    <Controller
                      id="unitId"
                      name="unitId"
                      control={control}
                      rules={{ required: "Sila pilih unit" }}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Form.Select
                            onChange={(e) => {
                              onChange(e);
                              setValue("unitId", e.target.value);
                            }}
                            value={value}
                          >
                            <option value="">Pilih unit</option>
                            {filteredUnitOptions
                              .sort((a, b) =>
                                a.namaUnit.localeCompare(b.namaUnit)
                              )
                              .map((unit) => (
                                <option key={unit.id} value={unit.id}>
                                  {unit.namaUnit}
                                </option>
                              ))}
                          </Form.Select>
                          {errors.unitId && (
                            <span className="error-message">
                              {errors.unitId.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>
              </Row>
            </div>

            <div className="audit-terperinci-container">
              <h4>Perincian Audit</h4>
              <hr />

              <Row>
                <Col>
                  <Form.Group>
                    <Form.Label>Tarikh Mesyuarat Penutup</Form.Label>

                    <Controller
                      name="tarikhRisiko"
                      control={control}
                      defaultValue=""
                      rules={{
                        required: "Sila sertakan tarikh mesyuarat penutup",
                      }}
                      render={({ field }) => (
                        <>
                          <Form.Control
                            type="date"
                            placeholder="Tarikh audit"
                            {...field}
                            isInvalid={!!errors.tarikhRisiko}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.tarikhRisiko &&
                              errors.tarikhRisiko.message}
                          </Form.Control.Feedback>
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>
                
                <Col>
                  <Form.Group>
                    <Form.Label>Jenis Audit</Form.Label>

                    <Controller
                      id="jenisAuditId"
                      name="jenisAuditId"
                      control={control}
                      rules={{ required: "Sila pilih jenisAudit" }}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Form.Select
                            onChange={(e) => {
                              onChange(e);
                              setValue("jenisAuditId", e.target.value);
                            }}
                            value={value}
                          >
                            <option value="">Pilih jenis audit</option>
                            {jenisAuditOptions
                              .sort((a, b) =>
                                a.namaJenisAudit.localeCompare(
                                  b.namaJenisAudit
                                )
                              )
                              .map((jenisAudit) => (
                                <option
                                  key={jenisAudit.id}
                                  value={jenisAudit.id}
                                >
                                  {jenisAudit.namaJenisAudit}
                                </option>
                              ))}
                          </Form.Select>
                          {errors.jenisAuditId && (
                            <span className="error-message">
                              {errors.jenisAuditId.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col>
                  <Form.Group>
                    <Form.Label>Skop Semakan</Form.Label>

                    <Controller
                      id="skopSemakanId"
                      name="skopSemakanId"
                      control={control}
                      rules={{ required: "Sila pilih skop semakan" }}
                      render={({ field: { onChange, value } }) => (
                        <>
                          <Form.Select
                            onChange={(e) => {
                              onChange(e);
                              handleSkopSemakanChange(e);
                            }}
                            value={value}
                          >
                            <option value="">Pilih skop semakan</option>
                            {skopSemakanOptions
                              .sort((a, b) =>
                                a.namaSkopSemakan.localeCompare(
                                  b.namaSkopSemakan
                                )
                              )
                              .map((skopSemakan) => (
                                <option
                                  key={skopSemakan.id}
                                  value={skopSemakan.id}
                                >
                                  {skopSemakan.namaSkopSemakan}
                                </option>
                              ))}
                          </Form.Select>
                          {errors.skopSemakanId && (
                            <span className="error-message">
                              {errors.skopSemakanId.message}
                            </span>
                          )}
                        </>
                      )}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Form.Group>
                  <Form.Label>Penemuan/Perkara</Form.Label>

                  <Controller
                    name="penemuanPerkara"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <>
                        <Form.Control
                          as="textarea"
                          placeholder="Penemuan / Perkara"
                          {...field}
                        />
                      </>
                    )}
                  />
                </Form.Group>
              </Row>

              {/* Dynamic Notis Peringatan Sections */}
              {fields.map((field, index) => (
                <Row key={field.id} className="mb-3">
                  <Col>
                    <NotisPeringatanSectionComponent
                      index={index}
                      control={control}
                      remove={remove}
                      errors={errors}
                      existingData={risikos?.risiko_peringatans?.[index]}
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

              {/* Add Button */}
              <Row>
                <Col>
                  <Button
                    type="button"
                    className="my-2"
                    onClick={() => {
                      if (fields.length < 5) {
                        append({ notisPeringatan: [], peringkat: "" });
                      }
                    }}
                    disabled={fields.length >= 5}
                  >
                    + Tambah Notis
                  </Button>
                </Col>
              </Row>
            </div>

            <div className="edit-risiko-tinggi-actions">
              <Button type="submit" className="tambah-risiko-tinggi-btn">
                Simpan
              </Button>{" "}

              <Button onClick={handleCancel} className="cancel-btn">
                Kembali
              </Button>{" "}
            </div>
          </Form>
        </Container>
      </div>
    </>
  );
}

export default EditRisikoTinggi;
