import React from 'react'
import { Modal, Button, Form } from 'react-bootstrap';

function ResetPassword({ show, handleClose }) {
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Set Semula Kata Laluan Anda</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <div>
              <p>Anda kini boleh menetapkan semula kata laluan anda. Masukkan kata laluan baharu yang akan anda gunakan.</p>
              <input
                type="password"
                className="forgot-password-input"
                placeholder="Masukkan kata laluan baru . . ."
              />
              <Button className="forgot-password-btn">Set Semula</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default ResetPassword
