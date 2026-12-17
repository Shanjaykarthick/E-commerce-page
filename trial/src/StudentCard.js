import React from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import './StudentCard.css'

function StudentCard({ student }) {


    return (

        <div className='stu'>



            <div style={{ marginLeft: "450px", marginTop: "50px" }}>
                <Paper elevation={24} style={{ width: '400px', Align: "center", padding: '10', textAlign: "center" }}>



                    <h2>Student Information</h2>
                    <p>Name: {student.name}</p>
                    <p>Username: {student.username}</p>
                    <p>Email: {student.email}</p>

                </Paper>
            </div>


        </div>

    )
}

export default StudentCard