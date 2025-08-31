import { Link } from "react-router-dom";

function ManagerDashboard() {
  return (
    <div className="container mt-4">
      <h2>Manager Dashboard</h2>
      <ul className="list-group">
        <li className="list-group-item"><Link to="/manager/employees">View Employee Details & Leaves</Link></li>
        <li className="list-group-item"><Link to="/manager/verify">Verify Leave Requests</Link></li>
        <li className="list-group-item"><Link to="/holidays">View Public Holidays</Link></li>
      </ul>
    </div>
  );
}

export default ManagerDashboard;
