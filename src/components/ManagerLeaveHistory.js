import React, { useEffect, useState } from 'react';
import LeaveService from '../service/LeaveService';

function ManagerLeaveHistory() {
  const [history, setHistory] = useState([]);
  const service = LeaveService();
  const managerId = sessionStorage.getItem("empId");

  useEffect(() => {
    service.getManagerLeaveHistory(managerId)
      .then(res => setHistory(res.data))
      .catch(err => alert(err?.response?.data?.message || "Failed to load leave history"));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Leave History of Employees</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th><th>Emp ID</th><th>From</th><th>To</th><th>Status</th><th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {history.map(req => (
            <tr key={req.id}>
              <td>{req.id}</td>
              <td>{req.empId}</td>
              <td>{req.fromDate}</td>
              <td>{req.toDate}</td>
              <td>{req.leaveStatus}</td>
              <td>{req.remarks || '-'}</td>
            </tr>
          ))}
          {history.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">No history found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManagerLeaveHistory;
