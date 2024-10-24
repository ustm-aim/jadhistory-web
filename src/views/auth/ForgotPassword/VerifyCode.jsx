import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

function VerifyCode({ show, handleClose, openNextModal }) {
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Sahkan Kod dari Emel</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Form>
            <Form.Label>Semak peti masuk emel anda. Masukkan kod dari emel yang baru diterima.</Form.Label>
            <Form.Control type="email" className="forgot-password-input" placeholder="Kod dari emel . . ."/>
            <Button className="forgot-password-btn" onClick={openNextModal}>Sahkan</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default VerifyCode
