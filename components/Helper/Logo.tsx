import React from 'react'
import { BiSolidBusiness } from 'react-icons/bi'

export const Logo = () => {
  return (
    <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-[#b69974] rounded-full flex items-center justify-center flex-col">
                    <BiSolidBusiness className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl hidden sm:block md:text-2xl font-bold text-[#d5b68c]">Tiikey</h1>
            </div>
  )
}
