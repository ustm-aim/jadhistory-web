import { Form, Button, Row, Col } from "react-bootstrap";
import { Controller } from "react-hook-form";

export const NotisPeringatanSectionComponent = ({
  index,
  control,
  remove,
  errors,
  existingData,
  isExisting = false,
}) => {
  return (
    <div className="dashed-border p-3 mb-3">
      <Form.Group className="mb-3">
        <Form.Label>{`Notis Peringatan ${index + 1}`}</Form.Label>
        <Controller
          name={`notisPeringatan.${index}.notisPeringatan`}
          control={control}
          defaultValue={[]}
          rules={
            isExisting
              ? {}
              : { required: "Sila pilih fail" }
          }
          render={({ field: { onChange } }) => (
            <Form.Control
              type="file"
              disabled={isExisting}
              onChange={(e) => onChange([...e.target.files])}
              multiple
            />
          )}
        />
        
        {!isExisting &&
          errors.notisPeringatan?.[index]?.notisPeringatan && (
            <span className="error-message">
              {errors.notisPeringatan[index].notisPeringatan.message}
            </span>
          )}
      </Form.Group>

      <Row>
        <Col>
          <Form.Group className="mb-3">
            <Form.Label>{`Tarikh Surat ${index + 1}`}</Form.Label>
            <Controller
              name={`notisPeringatan.${index}.tarikhSuratDikeluarkan`}
              control={control}
              defaultValue={existingData?.tarikhSuratDikeluarkan || ""}
              rules={isExisting ? {} : { required: "Sila pilih tarikh" }}
              render={({ field }) => (
                <Form.Control type="date" {...field} disabled={isExisting} />
              )}
            />

        {!isExisting &&
          errors.notisPeringatan?.[index]?.tarikhSuratDikeluarkan && (
            <span className="error-message">
              {errors.notisPeringatan[index].tarikhSuratDikeluarkan.message}
            </span>
          )}

          </Form.Group>
        </Col>

        <Col>
          <Form.Group className="mb-3">
            <Form.Label>{`Peringkat ${index + 1}`}</Form.Label>
            <Controller
              name={`notisPeringatan.${index}.peringkat`}
              control={control}
              defaultValue={existingData?.peringkat || ""}
              rules={isExisting ? {} : { required: "Sila pilih peringkat" }}
              render={({ field }) => (
                <Form.Select {...field} disabled={isExisting}>
                  <option value="">Pilih peringkat</option>
                  <option value="WILAYAH">Wilayah</option>
                  <option value="CAWANGAN">Cawangan</option>
                  <option value="OPERASI">Operasi</option>
                </Form.Select>
              )}
            />

            {!isExisting &&
              errors.notisPeringatan?.[index]?.peringkat && (
                <span className="error-message">
                  {errors.notisPeringatan[index].peringkat.message}
                </span>
              )}
          </Form.Group>
        </Col>
      </Row>

      <div className="mt-3 text-end">
        <Button variant="danger" onClick={() => remove(index)}>
          - Padam Notis
        </Button>
      </div>
    </div>
  );
};
