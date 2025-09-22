import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { Button, Container, Row } from 'react-bootstrap'
import CreateJawatan from './Create'
import EditJawatan from './Edit'
import SearchJawatan from './Search'
import TableComponent from '../../../components/TableComponent'
import showConfirmationDialog from '../showConfirmationDialog'
import ExportButton from '../../../components/functional-buttons/ExportBtn'
import ImportButton from '../../../components/functional-buttons/ImportBtn'
import useJawatanStore from "../../../store/jawatan-store"
import * as FileSaver from 'file-saver'
import * as Papa from 'papaparse'

export default function ShowJawatanList() {
  const { jawatans, fetchJawatans, deleteJawatan } = useJawatanStore();

  // use fetching from jawatan store
  useEffect(() => {
    fetchJawatans();
  }, [fetchJawatans]);

  // handle delete of jawatan
  const handleDeleteJawatan = useCallback(async (jawatanId) => {
    const confirmResult = await showConfirmationDialog();

    if (confirmResult.isConfirmed) {
      await deleteJawatan(jawatanId);
    }
  }, [deleteJawatan, fetchJawatans]);

  // use of tanstack table
  const data = useMemo(() => jawatans, [jawatans]);
  const columns = useMemo(() => [
    {
      header: 'Bil',
      accessorFn: (row, i) =>  i + 1,
      id: 'index',
    },
    {
      header: 'Nama Jawatan',
      accessorKey: 'namaJawatan',
    },
    {
      header: 'Tindakan',
      cell: ({ row }) => (
        <div>
          <EditJawatan jawatan={row.original} onUpdateSuccess={fetchJawatans} />
          <Button onClick={() => handleDeleteJawatan(row.original.id)} className='delete-btn'>Padam</Button>
        </div>
      ),
    },
  ]); 

  // sorting and filtering table
  const [sorting, setSorting] = useState([]);
  const [filtering, setFiltering] = useState('');

  // handle export jawatan
  const handleExportJawatan = () => {
    const csvData = data.map((jawatan, index) => ({
      Bl: index + 1,
      'NAMA JAWATAN': jawatan.namaJawatan,
    }));

    const csv = Papa.unparse(csvData);

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;'});
    FileSaver.saveAs(blob, 'SENARAI JAWATAN.csv');
  };

  return (
    <>
        <Container fluid>
            <SearchJawatan filterValue={filtering} onFilterChange={setFiltering} />
            <div className='table-section'>
                <Row>
                    <div className='col-md-9'>
                      <h3 className='table-title'>Senarai Jawatan</h3>
                    </div>
                    <div className='col-md-3'>
                      <CreateJawatan onAddSuccess={fetchJawatans} />
                    </div>
                </Row>
            </div>
            <hr />
            <TableComponent
              data={data}
              columns={columns}
              sorting={sorting}
              setSorting={setSorting}
              filtering={filtering}
              setFiltering={setFiltering}
            />
            <div className='functional-btns-container'>
              <ExportButton onClick={handleExportJawatan}/>
              <ImportButton disabled={true}/>
            </div>
        </Container>
    </>
  )
}
