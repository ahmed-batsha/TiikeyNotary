import { NAVLINKS } from "@/constant/constant";
import Link from "next/link";
import React from "react";
import { CgClose } from "react-icons/cg";

type Props = {
  isOpen: boolean;
  closeNav: () => void;
};
const MobileNav = ({ isOpen, closeNav }: Props) => {

  const navOpenStyle = isOpen ? "translate-x-0" : "-translate-x-full";

  return (
    <div>
      {/*overlay*/}

      <div className={`fixed ${navOpenStyle}  inset-0 transform transition-all duration-500 z-1002 bg-black opacity-70 w-full h-screen `}></div>
      {/*NAVLINKS*/}
      <div className={`text-white top-0 fixed  justify-center flex  flex-col  h-full transform transition-all duration-500 delay-300 w-[80%] bg-[#9f7c4e] space-y-6 z-1050 ${navOpenStyle}`}>
        {NAVLINKS.map((link) => (
          <Link key={link.id} href={link.url}>
            <p className="text-white w-fit text-[20px] ml-12 border-b-[1.5px] border-white pb-2 sm:text-[30px]">
              {" "}
              {link.label}
            </p>
          </Link>
        ))}
        {/* close button */}
        <CgClose onClick={closeNav} className="absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6 cursor-pointer" />
      </div>
    </div>
  );
};

export default MobileNav;
