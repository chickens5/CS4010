// Gabriel J 12/6/26 ~ 1600

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import axios from 'axios';
import { useState } from 'react';
import { STUD_URL } from "../api/APIs";
import AddStudentDialogContent from './AddStudentDialogContent';

// POSTS a student and fetches fresh results using the API
function AddStudent({ setStudents }) {

    const [open, setOpen] = useState(false);
    const [student, setStudent] = useState({
        studentId: '',
        name: '',
        major: '',
        year: 0
    });

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        // Student ID and Year accept digits only
        if ((name === 'studentId' || name === 'year') && !/^\d*$/.test(value)) return;
        setStudent({ ...student, [name]: value });
    }

    const fetchStudents = async () => {
        const response = await axios.get(`${STUD_URL}`); // returns Promise

        console.log(response.data);
        setStudents(response.data);
    };

    const addStudent = async (student) => {
        await axios.post(`${STUD_URL}`, student);
        fetchStudents();
    };

    const handleSave = () => {
        addStudent(student);
        setStudent({ studentId: '', name: '', major: '', year: 0 });
        handleClose();
    }

// Add button and dialog for POST
    return (
        <>
            <Button data-testid="add-student-button"
                sx={{ textTransform: 'none' }}
                style={{ backgroundColor: '#156082', color: 'white' }}
                onClick={handleClickOpen}>
                Add Student
            </Button>
            <Dialog data-testid="add-student-dialog" open={open} onClose={handleClose}>
                <DialogTitle>New Student</DialogTitle>
                <AddStudentDialogContent student={student} handleChange={handleChange} />
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button data-testid="add-student-save" onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default AddStudent;