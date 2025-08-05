import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form';
import { Button, Modal, Form } from 'react-bootstrap';
import useJawatanStore from '../../../store/jawatan-store';

export default function CreateJawatan({ onAddSuccess }) {
    const [showCreateJawatan, setShowCreateJawatan] = useState(false);
    
    const handleShowCreateJawatan = () => setShowCreateJawatan(true);
    const handleCloseCreateJawatan = () => {
        setShowCreateJawatan(false);
        reset();
    };

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm();

    const createJawatan = useJawatanStore((state) => state.createJawatan);

    const onSubmit = (data) => {
        createJawatan(data, () => {
            handleCloseCreateJawatan();
            if (onAddSuccess) onAddSuccess();
        });
    };

  return (
    <div>
        <Button className='create-new-btn' onClick={handleShowCreateJawatan}>Tambah jawatan</Button>

        <Modal
            show={showCreateJawatan}
            onHide={handleCloseCreateJawatan}
            backdrop='static'
            keyboard={false}
        >
            <Modal.Header closeButton>
                <Modal.Title>Tambah Jawatan</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onReset={reset}>
                    <Form.Group>
                        <Form.Label>Nama Jawatan</Form.Label>
                        <Controller
                            name="namaJawatan"
                            id="namaJawatan"
                            control={control}
                            defaultValue=""
                            rules={{ required: 'Jawatan baru diperlukan'}}
                            render={({ field: {onChange, value }}) => (
                                <Form.Control
                                    type="text"
                                    onChange={onChange}
                                    value={value}
                                    placeholder='Masukkan nama jawatan'
                                    autoFocus
                                />
                            )}
                        />
                        {errors.namaJawatan && (
                            <span className='error-message'>
                                {errors.namaJawatan.message}
                            </span>
                        )}
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button className='create-new-modal-btn' onClick={handleSubmit(onSubmit)}>
                    Tambah
                </Button>
            </Modal.Footer>
        </Modal>
    </div>
  )
}
