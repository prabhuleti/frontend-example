import axios from "axios";

const BASE_URL = "http://localhost:8080/api/leaves";
const LOGIN_URL = "http://localhost:8080/api/login";
const HOLIDAYS_URL = "http://localhost:8080/api/holidays";
const EMPLOYEES_URL = "http://localhost:8080/api/employees";

function LeaveService() {
  const getLeaveHistory = (empId) => {
    axios.get(`${BASE_URL}/history/${empId}`);
  }
  const applyLeave = (leave) => {
    axios.post(`${BASE_URL}/apply`, leave);
  }
  const withdrawLeave = (id, empId) => {
    axios.put(`${BASE_URL}/withdraw/${id}?empId=${empId}`);
  }
  const cancelLeave = (id, empId) => {
    axios.put(`${BASE_URL}/cancel/${id}?empId=${empId}`);
  }
  const getManagerLeaves = (managerId) =>{
    axios.get(`${BASE_URL}/manager/${managerId}`);
  }
  const verifyLeave = (id,action, remarks) =>{
    axios.put(`${BASE_URL}/verify/${id}?action=${action}&remarks=${encodeURIComponent(remarks || "")}`);
  }
  const getHolidays = () =>{
    axios.get(HOLIDAYS_URL);
  }
  const loginValidate = (credentials) => {
    axios.post(LOGIN_URL, credentials);
  }
  const getEmployees = () => {
    axios.get(EMPLOYEES_URL);
  }

  return Object.freeze({
    getLeaveHistory,
    applyLeave,
    withdrawLeave,
    cancelLeave,
    getManagerLeaves,
    verifyLeave,
    getHolidays,
    loginValidate,
    getEmployees,
  });
}

export default LeaveService;
