import { Link } from "react-router-dom";

function EmployeeDashboard() {
  return (
    <div className="container mt-4">
      <h2>Employee Dashboard</h2>
      <ul className="list-group">
        <li className="list-group-item"><Link to="/employee/apply">Apply Leave</Link></li>
        <li className="list-group-item"><Link to="/employee/history">View Leave History</Link></li>
        <li className="list-group-item"><Link to="/holidays">View Public Holidays</Link></li>
      </ul>
    </div>
  );
}

export default EmployeeDashboard;
