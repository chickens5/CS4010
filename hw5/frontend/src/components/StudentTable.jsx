// Gabriel J 12/6/26 ~ 1600

import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Snackbar from '@mui/material/Snackbar';

import { DataGrid, GridToolbar } from '@mui/x-data-grid';

import { useEffect, useState } from "react";
import axios from "axios";

import { STUD_URL } from "../api/APIs";

import AddStudent from "./AddStudent";
import EditStudent from "./EditStudent";
import SearchBox, { useStudentSearch } from "./SearchBox";
import "./StudentTable.css";

function StudentTable({ logOut }) {
  const [students, setStudents] = useState([]);
  const search = useStudentSearch(students);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleSignOut = () => {
  setLoggingOut(true);
  setTimeout(logOut, 1500);
  };

  const fetchStudents = async () => {
    const response = await axios.get(`${STUD_URL}`); // returns Promise

    console.log(response.data);
    setStudents(response.data);
  };

  const deleteStudent = async (studentId) => {
    await axios.delete(`${STUD_URL}/${studentId}`);
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleClickDelete = (studentId) => {
    deleteStudent(studentId);
  }

  const columns = [
    { field: 'studentId', headerName: 'Student ID', width: 120, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'name', headerName: 'Name', width: 180, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'major', headerName: 'Major', width: 180, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'year', headerName: 'Year', width: 80, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    {
      field: 'edit',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      headerClassName: 'custom-header',
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) =>
        <EditStudent studentData={params.row} setStudents={setStudents} />
    },
    {
      field: 'delete',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      headerClassName: 'custom-header',
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
        <Tooltip data-testid={`delete-button-row-${params.row.studentId}`} title="Delete Student">
          <IconButton aria-label="delete" size="small" onClick={() => handleClickDelete(params.row.studentId)}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  return (
    <div className="bg-container">

      <h1> Student Table Management </h1>

      <div className="tbl-container">

        {/* Filters on every keystroke */}
        <SearchBox value={search.query} onChange={(e) => search.setQuery(e.target.value)} />

      <div className="btn-container">
        <AddStudent setStudents={setStudents}/>
          {/* Clears the JWT and returns to the Login page */}
        <Button data-testid="sign-out-button" variant="outlined" sx={{ textTransform: 'none' }}
         onClick={handleSignOut} disabled={loggingOut}>
          Sign Out
         </Button>
        <Snackbar open={loggingOut} message="Logging out" />
        </div>

        <DataGrid data-testid="student-table"
          rows={search.filteredRows}
          columns={columns}
          disableRowSelectionOnClick={true}
          getRowId={row => row.studentId}
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? 'hot' : 'cold'
          }

    // Extra Feature:
    // built-in toolbar quick filter that debounces searches instead of by keystroke
          slots={{ toolbar: GridToolbar }}
                slotProps={{
                toolbar: {
                    showQuickFilter: true,
                    quickFilterProps: { debounceMs: 500 }, // delays the search execution 
                },
                }}
          sx={{
            boxShadow: 2,
            '& .MuiDataGrid-cell:hover': {
              color: 'primary.main',
            },
            '& .cold': {
              backgroundColor: '#e7f0f7',
              color: 'black',
            },
            '& .hot': {
              backgroundColor: '#ccdfef',
              color: 'black',
            },
          }}

        />
      </div>
    </div>
  );
}

export default StudentTable;