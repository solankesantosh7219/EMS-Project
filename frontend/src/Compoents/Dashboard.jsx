import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';



function Dashboard() {

const [employees,setEmployees] =useState([]);

//Step 1 Fetch employees when page loads
useEffect(() => {
           fetchEmployees();
},[]);

//Step 2 GET API

const fetchEmployees  = async () => {
    try {
        const response = await axios.get(
            'http://localhost:8000/employees/findall'
        );
        setEmployees(response.data);
    }catch(error){
        console.log("Error fetching employees:",error);
    }
};

// POST API
const addEmployee = async (employee) => {

    try {
              const payload = {
               ...employee,
               empSalary: Number(employee.empSalary),
               empAge:employee.empAge === "" ? null : Number(employee.empAge),
               empContactNumber: employee.empContactNumber
            };
        

        //step 2 Check data in console
        console.log("Sending employee:",payload);

        //Step 3: Send request to Spring Boot
        const response = await axios.post(

            'http://localhost:8000/employees/signup',
            payload
        );
        //step 4 Update employee list
        setEmployees(prevEmployees => [...prevEmployees,response.data]);


        alert('Employee saved successfully!');

        return true;

    }catch(error){
        console.log('Backend response:',error.response?.data);
        
        alert('Failed to save employee');

        return false;
    }
};

//DELETE API
const deleteEmployee = async(empId) => {
    try {
        await axios.delete(
            `http://localhost:8000/employees/deletebyid/${empId}`
        );

        setEmployees(prevEmployees=>
            prevEmployees.filter(emp=> emp.empId !== empId)
        );

        alert('Employee deleted successFully!');
        return true;

    }catch(error){
        console.log('Delete error:',error);
        alert('Failed to delete employee');
        return false;
    }
};

//UPDATE API

const updateEmployee = async (empId,employee) => {
    try {
        const payload = {
            ...employee,
            empSalary:Number(employee.empSalary),
            empAge: employee.empAge === "" ? null : Number(employee.empAge),
            empContactNumber: employee.empContactNumber
        };
        const response = await axios.put(
            `http://localhost:8000/employees/update/${empId}`,
            payload
        );
        setEmployees(prevEmployees=> 
            prevEmployees.map(emp => 
                emp.empId === empId ? response.data:emp
            )
        );

        alert("Employee updated successfully!");
        return true;
    }catch (error) {
        console.log("Update error:", error.response?.data);
        alert("Failed to update employee");
        return false;
    }
};


  return (
    <div className="app-layout">
      
        <Sidebar/>
      
      <main className="main-content">
        <Outlet context={{
            employees,
            addEmployee,
            fetchEmployees,
            deleteEmployee,
            updateEmployee
        }}/>

      </main>

    </div>
  );
}

export default Dashboard;
