import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Mission from "./pages/Mission";
import Crew from "./pages/Crew";
import Involved from "./pages/Involved";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/crew" element={<Crew />} />
        <Route path="/get-involved" element={<Involved />} />
      </Routes>
    </>
  );
}

export default App;
