/*
The root component that arranges the major piecesa nd defines routes
*/

import Lab from "./pages/Lab.jsx";
import Hub from "./pages/Hub.jsx";
import Writeup from "./pages/Writeup.jsx";
import { Navigate, Route, Routes } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/lab/:demoId?" element={<Lab />} />
      <Route path="/projects/:demoId" element={<Writeup />} />
      <Route path="*" element={<Navigate to="/lab" replace />} />
      <Route path="/" element={<Hub />} />
    </Routes>
  )
}

export default App