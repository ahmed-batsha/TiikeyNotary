import Image from "next/image";
import React from "react";
import AboutProgress from "./AboutProgress";

const About = () => {
  return (
    <div className="pt-16 pb-16 bg-white">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/*Image Content*/}

        <div
          data-aos="zoom-in"
          data-aos-anchor-placement="top-center"
          className="relative flex justify-center items-center"
        >
          {/*Image*/}
          <Image
            src="/images/a3.png"
            alt="About Image"
            width={500}
            height={500}
            className=" animate-spin [animation-duration:20s] "
          />
          {}
          <Image
            src="/images/a4.png"
            alt="About Image"
            width={350}
            height={350}
            className=" absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-lg md:ml-4 w-[200px] h-[200px] md:w-[350px] md:h-[350px]  "
          />
        </div>
        {/*Text Content*/}
        <div className="flex flex-col justify-center ">
          <h1
            data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay="150"
            className="text-[24px] sm:text-[30px] md:text-[36px] lg:text-[42px] font-bold text-[#1f242c] ml-5"
          >
            About Us
          </h1>

          {/*Text Description*/}
          <h1
            data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay="300"
            className="text-3xl md:text-5xl font-bold mt-4 ml-5"
          >
            Innovative solutions for digital success
          </h1>
          {/*Text Description*/}
          <p
            data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay="450"
            className=" ml-0 md:ml-12 md:mt-10 mt-5  text-sm  md:text-base font-semibold leading-loose text-[#1f242c]   "
          >
            Payment solutions enable businesses to accept payments Payment
            solutions enable businesses to accept payments from customers
            conveniently securely from customers conveniently and securely.
          </p>
          {/*progress */}
          <AboutProgress />
        </div>
      </div>
    </div>
  );
};

export default About;
