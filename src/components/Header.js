import { Link, useNavigate } from "react-router-dom";

function Header() {
  const loginstatus = sessionStorage.getItem("loginstatus");
  const role = sessionStorage.getItem("role");
  const navigate = useNavigate();

  const logout = (e) => {
    e.preventDefault();
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div className="ui large menu" style={{ backgroundColor: 'silver', padding: '10px' }}>
      <h2 style={{ color: 'blue' }}>Leave Management System</h2>
      <div className="right menu">
        {!loginstatus && <Link className="item" to="/login">Login</Link>}
        {loginstatus && role === "EMPLOYEE" && (
          <Link className="item" to="/employee/dashboard">Employee Dashboard</Link>
        )}
        {loginstatus && role === "MANAGER" && (
          <Link className="item" to="/manager/dashboard">Manager Dashboard</Link>
        )}
        {loginstatus && <button onClick={logout} className="ui button red">Logout</button>}
      </div>
    </div>
  );
}

export default Header;
