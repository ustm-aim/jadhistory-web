import React from 'react'
import { Form, Row, Container } from 'react-bootstrap'

export default function SearchJawatan({ filterValue, onFilterChange }) {
  return (
    <>
        <Container fluid className='search-bar-section'>
            <Form className='search-bar'>
                <Row>
                    <Form.Group className='col-md-12'>
                        <Form.Control
                            type='text'
                            placeholder='Cari melalui nama jawatan'
                            value={filterValue}
                            onChange={(e) => onFilterChange(e.target.value)}
                        />
                    </Form.Group>
                </Row>
            </Form>
        </Container>
    </>
  )
}
