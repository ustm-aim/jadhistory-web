import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

export default function VerifyEmail({ onClose, onSubmit, disabled }) {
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
        <p>
          Isi ruangan di bawah dengan emel kakitangan yang anda gunakan sewaktu
          memohon akses sistem.
        </p>
        <Form
          onSubmit={(e) => {
            e.preventDefault(); // Prevent default form submission
            e.stopPropagation();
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
                      placeholder="Emel kakitangan sewaktu mohon akses."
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
          <Button
            type="submit"
            variant="primary"
            disabled={disabled}
            className="mt-3"
          >
            Sahkan Emel Kakitangan
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
