import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Filmes from "./Components/Filmes";
import Interestelar from "./components/Interestelar";
import Oppenheimer from "./components/oppenheimer";
import Spiderman from "./components/spiderman";

export default function App() {
  return (
    <div
      style={{
        backgroundColor: "#000",
        minHeight: "100vh",
        color: "white",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/filmes" replace />} />
        <Route path="/filmes" element={<Filmes />} />
        <Route path="/filmes/interestelar" element={<Interestelar />} />
        <Route path="/filmes/oppenheimer" element={<Oppenheimer />} />
        <Route path="/filmes/spiderman" element={<Spiderman />} />
      </Routes>
    </div>
  );
}

