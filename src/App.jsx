import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/AboutUs";
import Services from "./Components/Services";
import ContactUs from "./Components/ContactUs";


function App() {
 

  return (
   <div>
    <Router>
      <Navbar />
      <div className=""> {/* space for fixed navbar */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </div>
    </Router>
   
   </div>
  )
};

export default App


