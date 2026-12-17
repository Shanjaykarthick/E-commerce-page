import React from "react";

import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import StudentCard from "./StudentCard";
function StudentList({ data }) {
    return (
        <>


            <form>

                <div style={{ marginLeft: "450px", marginTop: "50px" }}>
                    <Paper elevation={24} style={{ width: '400px', Align: "center", padding: '10' }}>

                        <form style={{ textAlign: "center", gap: "30px", flexdirection: "column", width: '100', padding: '10px' }}>


                            <TextField id="standard-basic" label="Username" variant="standard" helperText="username required" /><br></br><br></br>
                            <TextField id="standard-basic" label="Password" variant="standard" helperText="password required" /><br></br>
                            <div style={{ marginTop: "25px", marginBottom: "25px" }}>
                                <Button variant='contained'>Sign Up</Button>
                            </div>

                        </form>

                    </Paper>
                </div>
            </form>
            <div>

                {data.map((student) => (
                    <StudentCard student={student} />


                ))}
            </div>

        </>
    )
}
export default StudentList;
