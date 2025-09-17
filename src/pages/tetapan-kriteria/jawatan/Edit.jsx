import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Button, Modal, Form } from 'react-bootstrap'
import useJawatanStore from "../../../store/jawatan-store"

export default function EditJawatan({ jawatan, onUpdateSuccess }) {
    const [showEditJawatan, setShowEditJawatan] = useState(false);

    const handleCloseEditJawatan = () => setShowEditJawatan(false);
    const handleShowEditJawatan = () => setShowEditJawatan(true);

    const {
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm();

    const { updateJawatan } = useJawatanStore();

    const onSubmit = (jawatanInput) => {
        updateJawatan(jawatan.id, jawatanInput, handleCloseEditJawatan, onUpdateSuccess);
    };

    // To reset the edit form data back to the existing data when modal is opened
    useEffect(() => {
        if (showEditJawatan) {
            reset({
                namaJawatan: jawatan.namaJawatan,
            });
        }
    }, [showEditJawatan, jawatan, reset]);
    
  return (
    <div>
        <Button className='edit-tetapan-btn' onClick={handleShowEditJawatan}>Kemaskini</Button>

        <Modal
            show={showEditJawatan}
            onHide={handleCloseEditJawatan}
            backdrop='static'
            keyboard={false}
        >
            <Modal.Header closeButton>
                <Modal.Title>Kemaskini Jawatan</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Form.Group>
                        <Form.Label>
                            Nama Jawatan
                        </Form.Label>

                        <Controller
                            name='namaJawatan'
                            id='namaJawatan'
                            control={control}
                            defaultValue={jawatan.namaJawatan}
                            rules={{ required: 'Nama jawatan diperlukan'}}
                            render={({ field: { onChange, value }}) => (
                                <>
                                    <Form.Control
                                        type='text'
                                        onChange={onChange}
                                        value={value}
                                        placeholder='Jawatan'
                                    />
                                    {errors.namaJawatan && (
                                        <span className='error-message'>
                                            {errors.namaJawatan.message}
                                        </span>
                                    )}
                                </>
                            )}
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>
            
            <Modal.Footer>
                <Button className='edit-modal-btn' onClick={handleSubmit(onSubmit)}>Kemaskini</Button>
            </Modal.Footer>
        </Modal>
    </div>
  )
}
