import React from "react";
import {Routes,Route} from "react-router-dom";
import Headers from "./Components/Headers.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Community from "./Pages/Community.jsx";
import Contact from "./Pages/Contact.jsx";
import Footer from "./Components/Footer.jsx";



function App() {
  return (
    <div>
    <Headers/>
    <Routes>
         <Route path="/" element={<Home/>}></Route>
         <Route path="/about" element={<About/>}></Route>
         <Route path="/community" element={<Community/>}></Route>
         <Route path="/contact" element={<Contact/>}></Route>
    </Routes>
    <Footer/>
    </div>
  );
}

export default App;
