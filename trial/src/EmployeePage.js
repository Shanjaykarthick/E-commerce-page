import React from "react";

import EmployeeCard from "./EmployeeCard";

function EmployeePage({ employee }) {
    return <EmployeeCard employee={employee} />;
}

export default EmployeePage;