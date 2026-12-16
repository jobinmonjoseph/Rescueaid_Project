import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Profile from "./pages/profile.jsx";
import HumanReport from "./pages/humanreport.jsx";
import AnimalReport from "./pages/animalreport.jsx";
import MyReports from "./pages/myreports.jsx";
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

      </Routes>
    </BrowserRouter>
  );
}

export default App;