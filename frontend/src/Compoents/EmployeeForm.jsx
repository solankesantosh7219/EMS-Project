import { useEffect, useState } from "react";

function EmployeeForm({onSave, employeeData,isEdit = false}) {


    const [employee, setEmployee] = useState({
          empName:"",
          empAddress:"",
          empSalary:"",
          empAge:"",
          empContactNumber:"",
          empEmailId:"",
          empPassword:""

    });

 //Load existing employee datails for editing

 useEffect(()=> {
    if(employeeData){
        setEmployee({
            empName:employeeData.empName||"",
            empAddress:employeeData.empAddress|| "",
            empSalary: employeeData.empSalary ?? "",
            empAge: employeeData.empAge??"",
            empContactNumber:  employeeData.empContactNumber || "",
            empEmailId: employeeData.empEmailId || "",
            empPassword: employeeData.empPassword || ""
        });
    }
 },[employeeData]
);
    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e)=> {
        e.preventDefault();
        onSave(employee);
    };


    return(
        <div className="employee-from">

            <h2>{isEdit ? "Edit Employee" : "Add Employee"}</h2>
            
        <form onSubmit={handleSubmit}>
           
           <input
            type="text"
            name="empName"
            placeholder = "Employee Name"
            value={employee.empName}
            onChange={handleChange}
            />

           <input
            type="text"
            name="empAddress"
            placeholder = "Address"
            value={employee.empAddress}
            onChange={handleChange}
             />
      
            <input
            type="number"
            name="empSalary"
            placeholder = "Employee Salary"
            value={employee.empSalary}
            onChange={handleChange}
             />

             <input
            type="number"
            name="empAge"
            placeholder = "Age"
            value={employee.empAge}
            onChange={handleChange}
             />

            <input

            type="text"
            name="empContactNumber"
            placeholder = "Contact Number"
            value={employee.empContactNumber}
            onChange={handleChange}
            />

            <input
            type="email"
            name="empEmailId"
            placeholder = "Email Address"
            value={employee.empEmailId}
            onChange={handleChange}
            />

            <input
            type="password"
            name="empPassword"
            placeholder = "Password"
            value={employee.empPassword}
            onChange={handleChange}
            />
            
            <button type="submit">
                {isEdit ? " Update Employee " : "Save Employee"}
             </button>

        </form>
        </div>
    );
}


export default EmployeeForm;