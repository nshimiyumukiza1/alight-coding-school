import { Routes, Route } from "react-router";
import Welcome from "./pages/welcome/Welcome";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Home from "./pages/home/Home";
import Dashboard from "./pages/admin/Dashboard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Application from "./pages/admin/Application";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/applications/:id" element={<Application />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
