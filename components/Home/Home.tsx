"use client";
import { useEffect } from "react";
import About from "./About/About";
import Blog from "./Blog/Blog";
import Contacts from "./Contacts/Contacts";
import Hero from "./Hero/Hero";
import Project from "./Project/Project";
import Services from "./Services/Services";
import WorkProcess from "./WorkProcess/WorkProcess";
import AOS from "aos";
import "aos/dist/aos.css"; // You can also use <link> for styles
const Home = () => {
  useEffect(() => {
    const initAos = async () => {
      await import("aos");
      AOS.init({
        duration: 1000,
        easing: "ease",
        once: true,
        anchorPlacement: "top-bottom",
      });
    };
    initAos();
  }, []);
  return (
    <div className="overflow-hidden">
      <Hero />
      <About />
      <Services />
      <WorkProcess />
      <Project />
      <Blog />
      <Contacts />
    </div>
  );
};

export default Home;
