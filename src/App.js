import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Proposal from "./pages/Proposal";
import Success from "./pages/Success";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proposal/:name" element={<Proposal />} />
        <Route path="/yes" element={<Success />} />
      </Routes>
    </Router>
  );
}
export default App;
