// import logo from './logo.svg';
import React, { useState, useEffect } from "react";

import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import AboutMe from './components/AboutMe';
import ContactUs from './components/ContactUs';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import PortfolioSection from './components/PortfolioSection';

function App() {
  
  const [menuActive, setMenuActive] = useState(false);
  const [navbarScrolled, setNavbarScrolled] = useState(false);

  // Handle navbar scroll effect
  useEffect(() => {
    const onScroll = () => {
      setNavbarScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -80px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("animate");
      });
    }, observerOptions);

    document
      .querySelectorAll(".fade-in, .slide-in-left, .slide-in-right")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Smooth scroll for anchor links
  useEffect(() => {
    const anchors = document.querySelectorAll('a[href^="#"]');
    const smoothScroll = (e) => {
      e.preventDefault();
      const target = document.querySelector(e.currentTarget.getAttribute("href"));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
      }
    };
    anchors.forEach((a) => a.addEventListener("click", smoothScroll));
    return () => anchors.forEach((a) => a.removeEventListener("click", smoothScroll));
  }, []);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuActive ? "hidden" : "auto";
  }, [menuActive]);


  return (
    <>
        <Header />
        <NavBar />
        <HeroSection />
        <AboutMe />
        <PortfolioSection />
        <ContactUs />
        <Footer />
    </>
  );
}

export default App;
