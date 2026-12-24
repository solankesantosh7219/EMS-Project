import { useState } from 'react'
import Home from './pages/Home';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import Dashboard from './Compoents/Dashboard';
import './App.css'


import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';

function App() {
   
    return (
      <BrowserRouter>
       <Routes>
        <Route path="/" element={<Dashboard/>}>

        <Route index element={<Home/>}/>

        <Route path="employees" element= {<EmployeeList/>}/>

        <Route path="add-employee" element={<AddEmployee/>}/>

        </Route>
        
        <Route path="*" element={<Navigate to="/" />}/>

       </Routes>
      </BrowserRouter>

    );
}

export default App;

