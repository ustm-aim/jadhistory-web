import { Form, Button, Row, Col } from "react-bootstrap";
import { Controller } from "react-hook-form";

export const NotisPeringatanSectionComponent = ({ index, control, remove, errors }) => {
  return (
    <div className="dashed-border p-3 mb-3">
      {/* Notis Peringatan File Upload */}
      <Form.Group className="mb-3">
        <Form.Label>{`Notis Peringatan ${index + 1}`}</Form.Label>

        <Controller
          name={`sections.${index}.notisPeringatan`}
          control={control}
          defaultValue={[]}
          rules={{
            validate: (files) =>
              files && files.length > 0 || "Sila pilih fail",
          }}
          render={({ field: { onChange } }) => (
            <Form.Control
              type="file"
              onChange={(e) => onChange([...e.target.files])}
              multiple
            />
          )}
        />

        {errors.sections?.[index]?.notisPeringatan && (
          <span className="error-message">
            {errors.sections[index].notisPeringatan.message}
          </span>
        )}
      </Form.Group>

      <Row>
        {/* Tarikh Surat Dikeluarkan */}
        <Col>
          <Form.Group className="mb-3">
            <Form.Label>{`Tarikh Surat Dikeluarkan ${index + 1}`}</Form.Label>

            <Controller
              name={`sections.${index}.tarikhSuratDikeluarkan`}
              control={control}
              defaultValue=""
              rules={{
                required: "Sila sertakan tarikh surat dikeluarkan",
              }}
              render={({ field: { onChange, value } }) => (
                <Form.Control
                  type="date"
                  onChange={onChange}
                  value={value}
                  placeholder="Tarikh"
                />
              )}
            />

            {errors.sections?.[index]?.tarikhSuratDikeluarkan && (
              <span className="error-message">
                {errors.sections[index].tarikhSuratDikeluarkan.message}
              </span>
            )}
          </Form.Group>
        </Col>

        {/* Peringkat */}
        <Col>
          <Form.Group className="mb-3">
            <Form.Label>{`Peringkat ${index + 1}`}</Form.Label>
            
            <Controller
              name={`sections.${index}.peringkat`}
              control={control}
              defaultValue=""
              rules={{
                validate: (val) => val !== "" || "Sila pilih peringkat",
              }}
              render={({ field }) => (
                <Form.Select {...field}>
                  <option value="">Pilih peringkat</option>
                  <option value="wilayah">Wilayah</option>
                  <option value="cawangan">Cawangan</option>
                  <option value="operasi">Operasi</option>
                </Form.Select>
              )}
            />
            
            {errors.sections?.[index]?.peringkat && (
              <span className="error-message">
                {errors.sections[index].peringkat.message}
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
