import React from "react";
import Paper from '@mui/material/Paper';
import EmployeeSkills from "./EmployeeSkills";
import Badge from "@mui/material/Badge";
import LockIcon from '@mui/icons-material/Lock';
function EmployeeCard({ employee }) {
    return (
        <>


            <div aria-label="show 4 unread messages" style={{ bordercolor: "black 5px", margin: "100px", marginTop: "50px", Align: "center" }}>
                <Badge badgeContent={4} color="primary">
                    <Paper elevation={16} style={{ width: '400px', Align: "center", padding: '10', textAlign: 'center' }}>

                        <h2>Employee Details</h2>
                        <p>Name: {employee.name}</p>
                        <p>Role: {employee.role}</p>
                        <p>Salary: ₹{employee.salary}</p>

                        <EmployeeSkills skills={employee.skills} />

                    </Paper>
                </Badge>
            </div >


        </>
    );
}

export default EmployeeCard;