import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

export default function VerifyEmail({ onClose, onSubmit }) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  return (
    <Modal show={true} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Sahkan Emel Kakitangan Anda</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form
          onSubmit={(e) => {
            e.preventDefault(); 
            e.stopPropagation(); // Ensure login submit button doesn't execute when we click submit button in modal
            handleSubmit(onSubmit)(e); // Use react-hook-form's submit handler
          }}
        >
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>Emel Kakitangan</Form.Label>
                <Controller
                  name="emelAuditor"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Emel kakitangan diperlukan",
                    pattern: {
                      value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: "Sila masukkan emel yang sah",
                    },
                  }}
                  render={({ field: { onChange, value } }) => (
                    <Form.Control
                      type="email"
                      onChange={onChange}
                      value={value}
                      placeholder="Isi ruangan dengan emel kakitangan sewaktu mohon akses"
                      autoFocus
                    />
                  )}
                />
                {errors.emelAuditor && (
                  <p className="text-danger">{errors.emelAuditor.message}</p>
                )}
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex justify-content-end mt-3">
            <Button type="submit" variant="primary">
              Sahkan Emel
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
