import Navbar from "./components/Navbar";
import {Route, Routes} from "react-router"
import Welcame from "./pages/welcame/Welcame";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Home from "./pages/home/Home";

function App() {
 
  return (
    <>
     <Navbar />
     <Routes>
      <Route path="/"element={<Welcame />} />
      <Route path="/login"element={<Login />}/>
      <Route path="/register"element={<Register />}/>
      <Route path="/home"element={<Home />}/>
     </Routes>
     

    </>
  )
}

export default App
