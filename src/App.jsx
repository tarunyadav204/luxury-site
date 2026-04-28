import { Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import Philosophy from "./pages/Philosophy";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Navbar />

      <div className="pt-[80px]">
        <Routes>
   ///hero section
          <Route path="/" element={<Home/>} />
          <Route path="/philosophy" element={<Philosophy />} />
        </Routes>
      </div>
    </>
  );
}

export default App;