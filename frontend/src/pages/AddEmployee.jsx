
import { useLocation, useNavigate, useOutletContext } from "react-router-dom";
import EmployeeForm from "../Compoents/EmployeeForm";


function AddEmployee( ){

    const {addEmployee , updateEmployee} = useOutletContext();

    const navigate = useNavigate();
    const location = useLocation();
    
    //Check whether employee data was passed for editing
    const employeeData = location.state?.employeeData;
    const isEdit = Boolean(employeeData);

    const handleSave = async  (employee) => {

        let success;

        if(isEdit){
            success = await updateEmployee(
                employeeData.empId,
                employee
            );
        }else {
            success = await addEmployee(employee);
        }
         
        
        if(success){
            navigate('/employees');
        }
    };

    return (
        <div>
            <h1>{isEdit ? "Edit Employee" : "Add New Employee"}</h1>
            <p>
                {isEdit
                    ? "Update employee details below."
                    : "Enter employee details below."}
            </p>

            <EmployeeForm 
            onSave={handleSave}
            employeeData={employeeData}
            isEdit={isEdit}
            />
        </div>
    );
}

export default AddEmployee;