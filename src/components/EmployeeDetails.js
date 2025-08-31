import React, { useEffect, useState } from 'react';
import LeaveService from '../service/LeaveService';

function EmployeeDetails() {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const service = LeaveService();

  useEffect(() => {
    service.getEmployees().then(res => setEmployees(res.data));
  }, []);

  const viewLeaves = (empId) => {
    setSelected(empId);
    service.getLeaveHistory(empId).then(res => setLeaves(res.data));
  };

  return (
    <div className="container">
      <h2>Employees</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Employee ID</th><th>Name</th><th>Manager ID</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.empId}>
              <td>{emp.empId}</td>
              <td>{emp.name}</td>
              <td>{emp.managerId}</td>
              <td><button className="btn btn-info" onClick={() => viewLeaves(emp.empId)}>View Leaves</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="mt-4">
          <h3>Leaves for {selected}</h3>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th><th>From</th><th>To</th><th>Status</th><th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map(l => (
                <tr key={l.id}>
                  <td>{l.id}</td><td>{l.fromDate}</td><td>{l.toDate}</td><td>{l.leaveStatus}</td><td>{l.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default EmployeeDetails;
