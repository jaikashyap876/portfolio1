import React from "react";
import "./App.css";
import Header from "../components/Header";
import Home from "../components/Home";
import About from "../components/About";
import Project from "../components/Project.jsx";
import Contact from "../components/Contact";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProjectUrl from "../components/Projecturl.jsx";
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Header/><Home/></>}/>
        <Route path="/about" element={<><Header/><About/></>}/>
        <Route path="/contact" element={<><Header/><Contact/></>}/>
        <Route path="/project" element={<><Header/><Project/></>}/>
        <Route path="/projecturl" element={<><Header/><ProjectUrl/></>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
