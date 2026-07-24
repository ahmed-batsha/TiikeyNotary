"use client";
import { useState } from "react";
import MobileNav from "./MobileNav";
import Nav from "./Nav";

const NavContainer = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Function to toggle the mobile navigation menu open
  const openNavHandler = () => setIsOpen(true);
  // Function to toggle the mobile navigation menu closed
  const closeNavHandler = () => setIsOpen(false);
  return (
    <div>
      <Nav openNav={openNavHandler} />
      <MobileNav isOpen={isOpen} closeNav={closeNavHandler} />
    </div>
  );
};

export default NavContainer;
