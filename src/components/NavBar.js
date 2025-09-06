// import logo from './logo.svg';
// import './App.css';
import React, { useState, useEffect } from "react";

function handleClcik(name) {

  let message;

  if(name == 'home'){
    message = `Menuclick ${name}`;
  }else{
    message = `okokokoko`;
  }
  alert(message);
}
  
// function handleInput(event) {
//   console.log(event.target.value); // Input's current value
// }

function Counter() {
  // Initialize state with 0
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`Count changed to ${count}`);
  }, [count]);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

function NavBar() {
  return (
    <>
      {/* Navigation */}
      <nav id="navbar">
      <Counter />
        <div className="nav-container">
          <div className="logo">Personal Shape</div>
          <ul className="nav-links">
            
            <li><a onClick={(e) => {
              e.preventDefault();
              handleClcik("home");
            }} 
            href="http://localhost:3000/">Home</a></li>
            
            <li><a onClick={(e) => {
              e.preventDefault();
              handleClcik("about");
            }}  href="http://localhost:3000/">About</a></li>

            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="mobile-menu-toggle" id="mobileMenuToggle">
            <div className="hamburger"></div>
            <div className="hamburger"></div>
            <div className="hamburger"></div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className="mobile-menu" id="mobileMenu">
        <ul className="mobile-nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

    </>
  );
}

export default NavBar;
