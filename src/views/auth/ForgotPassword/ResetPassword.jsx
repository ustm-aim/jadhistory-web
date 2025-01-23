import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import "../../../assets/styles/styles_modal.css";

export default function ResetPassword({ onClose, onSubmit }) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  return (
    <Modal show={true} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Set Semula Kata Laluan</Modal.Title>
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
                <Form.Label>Kata Laluan Baharu</Form.Label>
                <Controller
                  name="kataLaluanAuditor"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Kata laluan baharu diperlukan",
                    pattern: {
                      value:
                        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
                      message:
                        "Kata laluan mesti mengandungi sekurang-kurangnya 8 aksara, huruf besar, huruf kecil, nombor, dan simbol unik",
                    },
                  }}
                  render={({ field: { onChange, value } }) => (
                    <Form.Control
                      type="password"
                      onChange={onChange}
                      value={value}
                      placeholder="Isi ruangan dengan kata laluan baharu"
                      autoFocus
                    />
                  )}
                />
                {errors.kataLaluanAuditor && (
                  <p className="text-danger">
                    {errors.kataLaluanAuditor.message}
                  </p>
                )}
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex justify-content-end mt-3">
            <Button type="submit" variant="primary">
              Set Semula Kata Laluan
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
