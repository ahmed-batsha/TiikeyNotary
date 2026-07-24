import React from "react";
import { FaArrowRight } from "react-icons/fa6";


const Contacts = () => {
  return (
    <div className="pt-16 pb-16 bg-gray-200">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-[90%] items-center mx-auto mt-16">
        <div  data-aos="zoom-in" data-aos-anchor-placement="top-center" data-aos-delay="0" className="lg:col-span-2 bg-gray-900 rounded-xl p-6">
          <input
            type="text"
            placeholder="Name*"
            className="border-2   border-gray-600 w-full px-6 py-3 text-white rounded-full  mb-6 placeholder:text-white outline-none"
          />
           <input
            type="text"
            placeholder="Email*"
            className="border-2   border-gray-600 w-full px-6 py-3 text-white rounded-full  mb-6 placeholder:text-white outline-none"
          /> <input
            type="text"
            placeholder="Subject*"
            className="border-2   border-gray-600 w-full px-6 py-3 text-white rounded-full  mb-6 placeholder:text-white outline-none"
          />
          <textarea
            rows={3}
            placeholder="Comments*"
            className="border-2   border-gray-600 w-full px-6 py-3 text-white rounded-3xl  mb-6 placeholder:text-white outline-none"
          />
          <button className="w-full px-6 py-3 bg-[#b69974] uppercase cursor-pointer rounded-full text-white">Submit</button>
        </div>
        <div  data-aos="zoom-out" data-aos-anchor-placement="top-center" data-aos-delay="2gi00" className="lg:col-span-1">
            <div className="p-6 bg-blue-800 flex items-center space-x-4">
                <div className="w-15 h-15 rounded-full bg-[#d8ff36] flex items-center justify-center flex-col">
                    <FaArrowRight className="text-blue-800" />
                </div>
                <div>
                    <h1 className="text-white text-sm font-semibold">Call now</h1>
                    <h1 className="text-[20px] font-bold text-white">123455</h1>
                </div>
            </div>
            <div className="p-6 bg-blue-800 mt-4 mb-4 flex items-center space-x-4">
                <div className="w-15 h-15 rounded-full bg-[#d8ff36] flex items-center justify-center flex-col">
                    <FaArrowRight className="text-blue-800" />
                </div>
                <div>
                    <h1 className="text-white text-sm font-semibold">Email </h1>
                    <h1 className="text-[20px] font-bold text-white">aagabi2025@gmailcom</h1>
                </div>
            </div>
            <div className="p-6 bg-blue-800 flex items-center space-x-4">
                <div className="w-15 h-15 rounded-full bg-[#d8ff36] flex items-center justify-center flex-col">
                    <FaArrowRight className="text-blue-800" />
                </div>
                <div>
                    <h1 className="text-white text-sm font-semibold">Address</h1>
                    <h1 className="text-[20px] font-bold text-white">Warta Nabadda, Calikamiin</h1>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
