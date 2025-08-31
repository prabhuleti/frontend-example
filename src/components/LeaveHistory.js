import React, { useEffect, useState } from 'react';
import LeaveService from '../service/LeaveService';

function LeaveHistory() {
  const [leaves, setLeaves] = useState([]);
  const service = LeaveService();
  const empId = sessionStorage.getItem("empId");

  useEffect(() => {
    service.getLeaveHistory(empId)
      .then(res => setLeaves(res.data))
      .catch(err => alert(err?.response?.data?.message || "Failed to load history"));
  }, []);

  const withdrawLeave = (id) => {
    service.withdrawLeave(id, empId)
      .then(() => window.location.reload())
      .catch(err => alert(err?.response?.data?.message || "Cannot withdraw"));
  };

  const cancelLeave = (id) => {
    service.cancelLeave(id, empId)
      .then(() => window.location.reload())
      .catch(err => alert(err?.response?.data?.message || "Cannot cancel"));
  };

  return (
    <div className="container">
      <h2>Leave History</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th><th>From</th><th>To</th><th>Status</th><th>Remarks</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(l => (
            <tr key={l.id}>
              <td>{l.id}</td><td>{l.fromDate}</td><td>{l.toDate}</td><td>{l.leaveType}</td><td>{l.leaveStatus}</td><td>{l.remarks}</td>
              <td>
                {l.leaveStatus === 'APPLIED' && (
                  <button onClick={() => withdrawLeave(l.id)} className="btn btn-warning">Withdraw</button>
                )}
                {l.leaveStatus === 'APPROVED' && (
                  <button onClick={() => cancelLeave(l.id)} className="btn btn-danger">Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeaveHistory;
