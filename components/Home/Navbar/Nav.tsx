import { Logo } from "@/components/Helper/Logo";
import { NAVLINKS } from "@/constant/constant";
import Link from "next/link";
import React from "react";
import { HiBars3BottomRight } from "react-icons/hi2";

type Props = {

    openNav: () => void; 
}
const Nav = ({ openNav }: Props) => {
  return (
    <div className="h-[12vh] relative z-10  lg:mt-8">
      <div className="flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto">
        {/* Logo */}
        <Logo />
        {/* Nav Links */}
        <div className="hidden lg:flex bg-white h-[10vh] md:pl-4 items-center space-x-10">
            {NAVLINKS.map((link) => (
                <Link href={link.url} key={link.id} className="text-black hover:text-[#9f7c4e] font-semibold transition-all duration-200" >
                    <p>{link.label}</p>
                
                </Link> 
            ),
            )}
            {/* button */}
            <button className="bg-[#9f7c4e] h-full p-3 cursor-pointer font-bold text-white hover:bg-[#b69974] transition-all duration-200">
                Get Started
            </button>
        </div>
        {/* Mobile Nav */}
        <div className="lg:hidden" onClick={openNav}>
            <HiBars3BottomRight className="w-8 h-8 text-[#dfc39f] cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default Nav;
