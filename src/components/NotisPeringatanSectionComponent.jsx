import { Form, Button, Row, Col } from "react-bootstrap";
import { Controller } from "react-hook-form";
import { FaFilePdf, FaUpload } from "react-icons/fa";

export const NotisPeringatanSectionComponent = ({ 
  index, 
  control, 
  remove, 
  errors, 
  existingData
}) => {
  return (
    <div className="dashed-border p-3 mb-3">
      {/* Notis peringatan file */}
      <Form.Group className="mb-3">
        <Form.Label>{`Notis Peringatan ${index + 1}`}</Form.Label>

        {/* Show existing file if available */}
        {existingData?.fileUrl && (
          <div className="d-flex align-items-center mb-3">
            <Form.Label className="mb-0 me-2">Fail Terkini:</Form.Label>

            <Button
              as="a"
              href={existingData.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline-secondary"
              size="sm"
              className="d-flex align-items-center"
            >
              <FaFilePdf className="me-2 text-danger" /> {existingData.notisPeringatanFile}
            </Button>
          </div>
        )}

        {/* Upload new file (works for add & edit) */}
        <Controller
          name={`notisPeringatan.${index}.notisPeringatan`}
          control={control}
          defaultValue={[]}
          rules={{
            validate: (files) => {
              // ✅ If editing and no new file is uploaded → keep existing one
              if ((!files || files.length === 0) && existingData?.fileUrl) {
                return true;
              }
              if (!files || files.length === 0) {
                return "Sila pilih fail";
              }

              const allowedTypes = ["application/pdf", "image/jpg", "image/jpeg", "image/png"];
              const maxSize = 10 * 1024 * 1024;

              for (const file of files) {
                if (!allowedTypes.includes(file.type)) {
                  return "Hanya fail PDF, JPG, JPEG atau PNG dibenarkan";
                }
                if (file.size > maxSize) {
                  return `Fail "${file.name}" terlalu besar (${(file.size / 1024 / 1024).toFixed(
                    2
                  )} MB). Had maksimum ialah 10 MB.`;
                }
              }
              return true;
            },
          }}
          render={({ field: { onChange } }) => (
            <Form.Control
              type="file"
              onChange={(e) => onChange([...e.target.files])}
              multiple
            />
          )}
        />

        {errors.notisPeringatan?.[index]?.notisPeringatan && (
          <span className="error-message">
            {errors.notisPeringatan[index].notisPeringatan.message}
          </span>
        )}
      </Form.Group>

      <Row>
        {/* Tarikh Surat Dikeluarkan */}
        <Col>
          <Form.Group className="mb-3">
            <Form.Label>{`Tarikh Surat Dikeluarkan ${index + 1}`}</Form.Label>

            <Controller
              name={`notisPeringatan.${index}.tarikhSuratDikeluarkan`}
              control={control}
              defaultValue={existingData?.tarikhSuratDikeluarkan || ""}
              rules={{ required: "Sila sertakan tarikh surat dikeluarkan" }}
              render={({ field }) => (
                <Form.Control type="date" {...field} placeholder="Tarikh" />
              )}
            />

            {errors.notisPeringatan?.[index]?.tarikhSuratDikeluarkan && (
              <span className="error-message">
                {errors.notisPeringatan[index].tarikhSuratDikeluarkan.message}
              </span>
            )}
          </Form.Group>
        </Col>

        {/* Peringkat */}
        <Col>
          <Form.Group className="mb-3">
            <Form.Label>{`Peringkat ${index + 1}`}</Form.Label>

            <Controller
              name={`notisPeringatan.${index}.peringkat`}
              control={control}
              defaultValue={existingData?.peringkat || ""}
              rules={{ validate: (val) => val !== "" || "Sila pilih peringkat" }}
              render={({ field }) => (
                <Form.Select {...field}>
                  <option value="">Pilih peringkat</option>
                  <option value="WILAYAH">Wilayah</option>
                  <option value="CAWANGAN">Cawangan</option>
                  <option value="OPERASI">Operasi</option>
                </Form.Select>
              )}
            />

            {errors.notisPeringatan?.[index]?.peringkat && (
              <span className="error-message">
                {errors.notisPeringatan[index].peringkat.message}
              </span>
            )}
          </Form.Group>
        </Col>
      </Row>

      {/* Remove Button */}
      <div className="mt-3 text-end">
        <Button variant="danger" onClick={() => remove(index)}>
          - Padam Notis
        </Button>
      </div>
    </div>
  );
};
