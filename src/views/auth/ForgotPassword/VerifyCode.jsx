import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import "../../../assets/styles/styles_modal.css";

export default function VerifyCode({ onClose, onSubmit, disabled }) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  return (
    <Modal show={true} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Masukkan Kod Pengesahan Yang Diterima</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>
          Isi ruangan di bawah dengan kod yang dinyatakan dalam emel yang baru
          dihantar ke emel kakitangan anda.
        </p>
        <Form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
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
                      message: "Sila masukkan kod pengesahan yang betul.",
                    },
                  }}
                  render={({ field: { onChange, value } }) => (
                    <Form.Control
                      type="text"
                      onChange={onChange}
                      value={value}
                      placeholder="Kod pengesahan sewaktu mohon akses."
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
          <Button
            type="submit"
            variant="primary"
            disabled={disabled}
            className="mt-3"
          >
            Sahkan Kod Verifikasi
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
