import React from 'react';
import './navbar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
    
      <div className="Navbar container-fluid row g-0 d-none d-xl-flex">

        <div className="logo-con col-3 ps-xl-4 ps-3 d-flex gap-3">
          <div className="logo"></div>
          <h3 className='text-dark fs-4'>Kairos Watches</h3>
        </div>

        <div className="pages-con col-6 d-flex gap-3">
         <Link to="/" style={{textDecoration: "none",}}> <div className='home-page text-dark fs-5'>Home</div></Link>
         <Link to="/arrival"  style={{textDecoration: "none",}}> <div className='arrivals-page text-dark fs-5'>New arrivals</div></Link>
         <Link to="/collection"  style={{textDecoration: "none",}}> <div className='collections-page text-dark fs-5'>Collections</div></Link>
         <Link to="/about"  style={{textDecoration: "none",}}> <div className='about-page text-dark fs-5'>About us</div></Link>
         <Link to="/contact"  style={{textDecoration: "none",}}> <div className='contact-page text-dark fs-5'>Contact us</div></Link>
        </div>

        <div className="basketUser-con col-3 text-secondary d-flex gap-3 pe-4">
        <Link to="/order" style={{textDecoration: "none",color:"grey",}}>  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-handbag" viewBox="0 0 16 16">
            <path d="M8 1a2 2 0 0 1 2 2v2H6V3a2 2 0 0 1 2-2m3 4V3a3 3 0 1 0-6 0v2H3.36a1.5 1.5 0 0 0-1.483 1.277L.85 13.13A2.5 2.5 0 0 0 3.322 16h9.355a2.5 2.5 0 0 0 2.473-2.87l-1.028-6.853A1.5 1.5 0 0 0 12.64 5zm-1 1v1.5a.5.5 0 0 0 1 0V6h1.639a.5.5 0 0 1 .494.426l1.028 6.851A1.5 1.5 0 0 1 12.678 15H3.322a1.5 1.5 0 0 1-1.483-1.723l1.028-6.851A.5.5 0 0 1 3.36 6H5v1.5a.5.5 0 1 0 1 0V6z" />
          </svg></Link>
         <Link to="/sign" style={{textDecoration: "none",color:"grey",}}><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
            <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
            <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
          </svg></Link> 
        </div>

      </div>


     
      <nav className="navbar mobile-navbar bg-body-tertiary fixed-top d-xl-none">
        <div className="container-fluid h-100 d-flex align-items-center justify-content-between">
          
          <a className="navbar-brand text-dark fs-4 m-0 fw-bold" href="#">Kairos Watches</a>
          
         
          <div className="mobile-icons-group d-flex align-items-center gap-3">
            
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="bi bi-handbag text-secondary" viewBox="0 0 16 16">
              <path d="M8 1a2 2 0 0 1 2 2v2H6V3a2 2 0 0 1 2-2m3 4V3a3 3 0 1 0-6 0v2H3.36a1.5 1.5 0 0 0-1.483 1.277L.85 13.13A2.5 2.5 0 0 0 3.322 16h9.355a2.5 2.5 0 0 0 2.473-2.87l-1.028-6.853A1.5 1.5 0 0 0 12.64 5zm-1 1v1.5a.5.5 0 0 0 1 0V6h1.639a.5.5 0 0 1 .494.426l1.028 6.851A1.5 1.5 0 0 1 12.678 15H3.322a1.5 1.5 0 0 1-1.483-1.723l1.028-6.851A.5.5 0 0 1 3.36 6H5v1.5a.5.5 0 1 0 1 0V6z" />
            </svg>
            
           
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="bi bi-person-circle text-secondary" viewBox="0 0 16 16">
              <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
              <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1" />
            </svg>

      
            <button className="navbar-toggler border-0 ps-2" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
          
          <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
              <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3 gap-2">
                <li className="nav-item">
                 <Link to="/" style={{textDecoration: "none",}}> <div className="nav-link active text-dark fs-5" aria-current="page" >Home</div></Link>
                </li>
                <li className="nav-item">
                 <Link to="/arrival"  style={{textDecoration: "none",}}><div className="nav-link text-secondary fs-5">New arrivals</div></Link> 
                </li>
                <li className="nav-item">
                <Link to="/collection"  style={{textDecoration: "none",}}>  <div className="nav-link text-secondary fs-5">Collections</div></Link>
                </li>
                <li className="nav-item">
                <Link to="/about"  style={{textDecoration: "none",}}> <div className="nav-link text-secondary fs-5" >About us</div></Link> 
                </li>
                <li className="nav-item">
                 <Link to="/contact"  style={{textDecoration: "none",}}> <div className="nav-link text-secondary fs-5">Contact us</div></Link>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </nav>
    </>
  );
}

export default Navbar;