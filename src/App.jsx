import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Page/Login/Login";
import Register from "./Page/Register/Register";
import Dashboard from "./Page/Dashboard/Dashboard";
import Layout from "./components/Layout/Layout";
import Transactions from "./Page/Transactions/Transactions";
import Profile from "./Page/Profile/Profile"; 
function App() {
  return (
    <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 
        <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/profile" element={<Profile />} />
        </Route>

    </Routes>
  );
}
export default App;