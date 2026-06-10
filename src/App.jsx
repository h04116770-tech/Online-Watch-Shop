import React from 'react';
import './App.css';
import Navbar from './components/navbar/navbar.jsx';
import Home from './components/home/home.jsx';
import Arrival from './components/new-arrivals/arrival.jsx';
import Footer from './components/footer/footer.jsx'
import Collection from './components/collection/collection.jsx'
import About from './components/about-us/about.jsx'
import Contact from './components/contact-us/contact.jsx'
import { Routes, Route } from "react-router-dom";
import Order from "./components/order-page/order.jsx"
import Sign from "./components/sign-in/sign.jsx"

function HomePage() {
  return (
    <>
      <Home />
      <Arrival />
      <About />
      <Contact />
    </>
  );
}

function App() {
  return (
    <div className="App">

      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/arrival" element={<Arrival />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="/order" element={<Order />} />
         <Route path="/sign" element={<Sign />} />
      </Routes>

      <Footer />

    </div>
  );
}

export default App;