
import { useOutletContext, useNavigate } from "react-router-dom";
function EmployeeTable({employees = []}){
   
    const {deleteEmployee} = useOutletContext();
    const navigate = useNavigate();

    return(

        <table className="employee-table">
            <thead>
                <tr>
                    <th>ID</th>
                     <th>Name</th>
                      <th>Salary</th>
                       <th>Contact</th>
                        <th>Email</th>
                         <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {employees.map((emp)=>(
                <tr key={emp.empId}>
                    
                    <td>{emp.empId}</td>
                    <td>{emp.empName}</td>
                    <td>₹{Number(emp.empSalary).toLocaleString('en-IN')}</td>
                    <td>{emp.empContactNumber}</td>
                    <td>{emp.empEmailId}</td>
                     
                     <td>
                    <button 
                    className="edit-btn"
                    onClick={()=>
                        navigate("/add-employee", {
                            state: {employeeData:emp}
                        })
                    }
                    >Edit
                    </button>

                    <button className="delete-btn"

                    onClick={()=>{
                        if(window.confirm(`Are you sure you want to delete ${emp.empName}?`)){
                                 deleteEmployee(emp.empId);
                         }
                        }}>
                    Delete
                    </button>
                </td>

                </tr>

                ))}
            </tbody>
        </table>
    );
}

export default EmployeeTable;