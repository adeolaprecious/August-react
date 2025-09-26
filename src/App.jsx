import React from "react";
import Navbar from './components/Navbar'
import Herosection from './pages/Herosection'
import Cardsection from './components/Cardsection'
import Footer from './components/Footer'
import Newsection from "./components/Newsection"
import Signup from "./pages/Signup"
import Signin from "./pages/Signin";
import Products from "./components/Products"
// import Signup from "./components/Signup"
import './App.css'
import { Routes, Route, Navigate } from "react-router-dom";   
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Notfound from "./pages/Notfound";
import Api from "./pages/Api"; 
import Form from "./pages/Form"




const App = () => {
  let token = localStorage.getItem("token");
//  let token = localStorage.token
  return (
  <>
      <div>
        <Navbar />
        <Routes>
          {/* <Route path="/dashboard" element={<PrivateRoute><Herosection /></PrivateRoute>} /> */}
          <Route path="/dashboard" element={token?<Herosection />:<Navigate to="/signin"/>} />
          <Route path="/my-about" element={<About />} />
          <Route path="/about" element={<Navigate to="/my-about" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup/>} />
          <Route path= "/signin" element ={<Signin/>}/>
          <Route path="/services" element={<Services />} />
          <Route path="*" element={<Notfound/>} />
          <Route path = "/api" element= {<Api/>}/>
          <Route path = "/form" element= {<Form/>}/>

        </Routes>
      {/* <Herosection />
      <Cardsection />
      <Footer /> */} 
      {/* <Newsection/> */}
      {/* <Products/> */}
      {/* <Signup/> */}
    </div>
  </>
  )
}

export default App
