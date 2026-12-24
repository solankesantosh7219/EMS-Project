
import { useOutletContext } from "react-router-dom";

function Home(){

    const {employees} = useOutletContext();

    const totalSalary = employees.reduce(
        (total,emp) => total + Number(emp.empSalary || 0),
        0
    );

    return (
        <div className="home-page">

            <h1>Dashboard</h1>
            <p>Welcome to Employee Mangement System</p>

            <div className="stats-container">
                <h3>Total Emplotees</h3>
                <h2>{employees.length}</h2>
            </div>

            <div className="stat-card">
                <h3>Total Salary</h3>
                <h2>₹{totalSalary.toLocaleString('en-IN')}</h2>

            </div>
        </div>
       
       
    );
}

export default Home;