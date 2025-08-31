import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeaveService from '../service/LeaveService';

function Login() {
  const [login, setLogin] = useState({ empId: '', password: '', role: 'EMPLOYEE' });
  const service = LeaveService();
  const navigate = useNavigate();

  const onInputChange = (obj) => {
    setLogin({ ...login, [obj.target.name]: obj.target.value });
  }

  const onSubmit = (e) => {
    e.preventDefault();
    if (!login.empId || !login.password) {
      alert("Employee ID and Password cannot be empty");
      return;
    }
    service.loginValidate(login)
      .then((response) => {
        sessionStorage.setItem("role", response.data.role);
        sessionStorage.setItem("empId", response.data.empId);
        sessionStorage.setItem("loginstatus", true);
        if (response.data.role === "EMPLOYEE") navigate("/employee/dashboard");
        else navigate("/manager/dashboard");
      })
      .catch(() => alert("Invalid credentials"));
  };

  return (
    <div className="container mt-5">
      <h1>Login</h1>
      <form>
        <div className="form-group">
          <label>Employee ID</label>
          <input type="text" name="empId" value={login.empId}
            onChange={onInputChange} className="form-control" />

          <label>Password</label>
          <input type="password" name="password" value={login.password}
            onChange={onInputChange} className="form-control" />

          <label>Role</label>
          <select name="role" value={login.role} onChange={onInputChange} className="form-control">
            <option value="EMPLOYEE">Employee</option>
            <option value="MANAGER">Manager</option>
          </select>

          <button className="btn btn-primary mt-3" onClick={onSubmit}>Login</button>
        </div>
      </form>
    </div>
  );
}

export default Login;
