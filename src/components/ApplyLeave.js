import React, { useState } from 'react';
import LeaveService from '../service/LeaveService';
import { useNavigate } from 'react-router-dom';

function ApplyLeave() {
  const service = LeaveService();
  const [leave, setLeave] = useState({
    empId: sessionStorage.getItem("empId") || '',
    fromDate: '',
    toDate: '',
    leaveType: "CASUAL",
    remarks: ''
  });
  const navigate = useNavigate();

  const changeData = (obj) =>{
     setLeave({ ...leave, [obj.target.name]: obj.target.value });
  }

  const submitData = (e) => {
    e.preventDefault();
    service.applyLeave(leave)
      .then(() => navigate("/employee/history"))
      .catch(err => alert(err?.response?.data?.message || "Failed to apply leave"));
  };

  return (
    <div className="container">
      <h1>Apply Leave</h1>
      <form>
        <label>From Date</label>
        <input type="date" name="fromDate" value={leave.fromDate}
          onChange={changeData} className="form-control" />
        <label>To Date</label>
        <input type="date" name="toDate" value={leave.toDate}
          onChange={changeData} className="form-control" />
        <label>Leave Type</label>
        <select className="form-select" name="leaveType" value={form.leaveType} onChange={onChange}>
            <option value="CASUAL">CASUAL</option>
            <option value="MEDICAL">MEDICAL</option>
        </select>
        <label>Reason</label>
        <input type="text" name="remarks" value={leave.remarks}
          onChange={changeData} className="form-control" />
        <button className="btn btn-success mt-3" onClick={submitData}>Apply</button>
      </form>
    </div>
  );
}

export default ApplyLeave;
