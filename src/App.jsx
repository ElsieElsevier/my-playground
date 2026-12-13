/*
The root component that arranges the major pieces and defines routes
*/

import { Navigate, Route, Routes } from "react-router";
import Lab from "./pages/Lab.jsx";
import Hub from "./pages/Hub.jsx";
import Writeup from "./pages/Writeup.jsx";
import About from "./pages/About.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Hub />} />
      <Route path="/about" element={<About />} />
      <Route path="/lab/:demoId?" element={<Lab />} />
      <Route path="/projects/:demoId" element={<Writeup />} />
      <Route path="*" element={<Navigate to="/lab" replace />} />
    </Routes>
  )
}

export default App