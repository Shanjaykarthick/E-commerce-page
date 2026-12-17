import React from 'react'
import { useState, useEffect } from 'react'
import LockIcon from '@mui/icons-material/Lock';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
const Login = () => {
    return (
        <div style={{ marginLeft: "450px", marginTop: "50px" }}>
            <Paper style={{ width: '400px', Align: "center", padding: '10' }}>
                <form style={{ textAlign: "center", gap: "30px", flexdirection: "column", width: '100', padding: '10px' }}>
                    <TextField id="standard-basic" label="Username" variant="standard" helperText="username required" /><br></br><br></br>
                    <TextField id="standard-basic" label="Password" variant="standard" helperText="password required" /><br></br>
                    <div style={{ marginTop: "25px", marginBottom: "25px" }}>
                        <Button variant='contained'>Sign Up</Button>
                    </div>
                </form>
            </Paper>


        </div>
    )
}

export default Login

//https://dummyjson.com/c/e2d7-5698-4370-bbf7
//379704