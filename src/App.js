import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Login from "./components/Login";
import EmployeeDashboard from "./components/EmployeeDashboard";
import ManagerDashboard from "./components/ManagerDashboard";
import ApplyLeave from "./components/ApplyLeave";
import LeaveHistory from "./components/LeaveHistory";
import VerifyLeave from "./components/VerifyLeave";
import EmployeeDetails from "./components/EmployeeDetails";
import Holidays from "./components/Holidays";

function App() {
  const loginstatus = sessionStorage.getItem("loginstatus");
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />

        {loginstatus && (
          <>
            {/* Employee */}
            <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
            <Route path="/employee/apply" element={<ApplyLeave />} />
            <Route path="/employee/history" element={<LeaveHistory />} />

            {/* Manager */}
            <Route path="/manager/dashboard" element={<ManagerDashboard />} />
            <Route path="/manager/verify" element={<VerifyLeave />} />
            <Route path="/manager/employees" element={<EmployeeDetails />} />

            {/* Common */}
            <Route path="/holidays" element={<Holidays />} />
          </>
        )}

        {!loginstatus && <Route path="*" element={<Navigate to="/login" />} />}
      </Routes>
    </Router>
  );
}

export default App;
