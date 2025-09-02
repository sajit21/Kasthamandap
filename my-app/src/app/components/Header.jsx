import React from "react";

const Header = () => {
  return (
    <div className="bg-white border-b  z-50 ">
      <div
        className="header-custom max-w-7xl mx-auto flex justify-between items-center px-4 py-2  text-xs sm:text-sm md:text-base 
"
      >
        {/* Logo */}
        <div className="">
         <img src="/icons/icon.png" alt="iconImg" className="w-[13rem] h-[3rem] " />
        </div>

        <div className="flex  gap-6 text-gray-700">
          <div className="flex items-center gap-2 ">
            <img
              src="/icons/call.svg"
              alt="Phone"
              className="w-[2rem] h-[2rem] text-primary inline-block"
            />
            <span>
              <strong>EMERGENCY</strong> <br /> (237) 681-812-255
            </span>
          </div>

          <div className="flex items-center gap-2">
            <img
              src="/icons/clock.svg"
              alt="clockimg"
              className="w-[2rem] h-[2rem] text-primary inline-block"
            />
            <span>
              <strong>WORK HOUR</strong>
              <br /> 09:00 - 20:00
            </span>
          </div>
          <div className="flex items-center gap-2">
            <img
              src="/icons/location.svg"
              alt="locationimg"
              className="w-[2rem] h-[2rem] text-primary inline-block"
            />
            <span>
              <strong>LOCATION</strong>
              <br /> 0123 Some Place
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
