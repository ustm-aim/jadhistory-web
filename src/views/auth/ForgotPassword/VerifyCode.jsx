import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import "../../../assets/styles/styles_modal.css";

export default function VerifyCode({ onClose, onSubmit }) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  return (
    <Modal show={true} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Verifikasi Kod Pengesahan</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation(); // Ensure login submit button doesn't execute when we click submit button in modal
            handleSubmit(onSubmit)(e);
          }}
        >
          <Row>
            <Col>
              <Form.Group>
                <Form.Label>Kod Pengesahan</Form.Label>
                <Controller
                  name="verificationCode"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Kod pengesahan diperlukan",
                    pattern: {
                      value: /^[0-9]{6}$/,
                      message: "Sila masukkan kod pengesahan yang betul",
                    },
                  }}
                  render={({ field: { onChange, value } }) => (
                    <Form.Control
                      type="text"
                      onChange={onChange}
                      value={value}
                      placeholder="Isi ruangan dengan kod pengesahan yang diterima di emel"
                      autoFocus
                    />
                  )}
                />
                {errors.verificationCode && (
                  <p className="text-danger">
                    {errors.verificationCode.message}
                  </p>
                )}
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex justify-content-end mt-3">
            <Button type="submit" variant="primary">
              Sahkan Kod
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
