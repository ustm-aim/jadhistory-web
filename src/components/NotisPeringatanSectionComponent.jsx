import { Form, Button, Row, Col } from "react-bootstrap";
import { Controller } from "react-hook-form";

export const NotisPeringatanSectionComponent = ({ index, control, remove, errors }) => {
  return (
    <div className="dashed-border p-3 mb-3">
      <Form.Group className="mb-3">
        <Form.Label>{`Notis Peringatan ${index + 1}`}</Form.Label>

        <Controller
          name={`notisPeringatan.${index}.notisPeringatan`}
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
              defaultValue=""
              rules={{
                validate: (val) => val !== "" || "Sila pilih peringkat",
              }}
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
