import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import HumanReport from "./pages/HumanReport.jsx";
import AnimalReport from "./pages/animalreport.jsx";
import MyReports from "./pages/MyReports.jsx";
import VolunteerDashboard from "./pages/VolunteerDashboard.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />

        {/* Rescue Report Routes */}
        <Route path="/report/human" element={<HumanReport />} />
        <Route path="/report/animal" element={<AnimalReport />}/>
        <Route path="/my-reports" element={<MyReports />} />
        <Route path="/volunteer-dashboard" element={<VolunteerDashboard />}/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:uidb64/:token" element={<ResetPassword />}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;