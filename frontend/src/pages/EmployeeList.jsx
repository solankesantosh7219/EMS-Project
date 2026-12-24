
import { useOutletContext } from "react-router-dom";
import EmployeeTable from "../Compoents/EmployeeTable";

function EmployeeList() {
    const {employees} =useOutletContext();

    return (
        <div>
            <h1>Employees</h1>
            <p>Manage all your employee here.</p>

            <EmployeeTable employees={employees}/>
        </div>
    );
}

export default EmployeeList;