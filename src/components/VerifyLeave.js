import React, { useEffect, useState } from 'react';
import LeaveService from '../service/LeaveService';

function VerifyLeave() {
  const [requests, setRequests] = useState([]);
  const service = LeaveService();
  const managerId = sessionStorage.getItem("empId");

  useEffect(() => {
    service.getManagerLeaves(managerId)
      .then(res => setRequests(res.data))
      .catch(err => alert(err?.response?.data?.message || "Failed to load requests"));
  }, []);

  const verify = (id, action) => {
    const remarks = action === "REJECT" ? prompt("Enter rejection reason:") : "";
    service.verifyLeave(id,action, remarks)
      .then(() => window.location.reload())
      .catch(err => alert(err?.response?.data?.message || "Verification failed"));
  };

  return (
    <div className="container">
      <h2>Pending Leave Requests</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th><th>Emp ID</th><th>From</th><th>To</th><th>Status</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.filter(r => r.leaveStatus === 'APPLIED').map(req => (
            <tr key={req.id}>
              <td>{req.id}</td>
              <td>{req.empId}</td>
              <td>{req.fromDate}</td>
              <td>{req.toDate}</td>
              <td>{req.leaveStatus}</td>
              <td>
                <button className="btn btn-success" onClick={() => verify(req.id, "APPROVE")}>Approve</button>
                <button className="btn btn-danger ms-2" onClick={() => verify(req.id, "REJECT")}>Reject</button>
              </td>
            </tr>
          ))}
          {requests.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">No pending requests</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default VerifyLeave;
