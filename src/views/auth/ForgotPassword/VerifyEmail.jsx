import React from "react";
import { Modal, Button, Form } from 'react-bootstrap';
import "../../../assets/styles/styles_modal.css";

function VerifyEmail({ show, handleClose, openNextModal }) {
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Sahkan Emel Anda</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Label>Masukkan e-mel yang anda gunakan untuk sistem ini.</Form.Label>
            <Form.Control type="email" className="forgot-password-input" placeholder="Emel anda . . ."/>
            <Button className="forgot-password-btn" onClick={openNextModal}>Sahkan</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default VerifyEmail;
