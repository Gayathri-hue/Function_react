import React from "react";
import { Routes, Route } from "react-router-dom";

import "antd/dist/reset.css";

import FirstCard from "./Demo/FirstCard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<FirstCard />} />
      </Routes>
    </>
  );
}

export default App;
