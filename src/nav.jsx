import React from "react"
import './navbar.css'
function Navbar() {
  return (
    <>

      <div className="top">
        <nav className="navbar">

          <img className="logo" src="logo.jpeg" alt="Tourism Logo" />
          <a href='#' className='l1'>TourVista</a>

          <div className="navlinks">
            <a href="#home">Home</a>
            <a href="#destinations">Destinations</a>
            <a href="#travelguide">Travel Guide</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          <button className="plantrip">Plan Your Trip</button>

        </nav>
      </div>
    </>
  )
}

export default Navbar