import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <>
      <div className="flex justify-between items-center h-[80px]">
        <img src="/Logo.png" alt="Logo" className="h-[250%]" />
        <nav>
          <ul className="flex gap-6 mr-6 text-xl font-normal items-center">
            <li className="relative after:absolute after:h-[2px] after:w-0 after:content-[''] after:bottom-0 after:left-0 after:bg-[#183F6B] after:rounded-xl after:transition-all after:duration-300 hover:after:w-full hover:scale-[1.1]  hover:duration-500">
              <Link href="#">Services</Link>
            </li>
            <li className="relative after:absolute after:h-[2px] after:w-0 after:content-[''] after:bottom-0 after:left-0 after:bg-[#183F6B] after:rounded-xl after:transition-all after:duration-300 hover:after:w-full hover:scale-[1.1] hover:duration-500">
              <Link href="#">About</Link>
            </li>
            <li className="bg-[#234A76] pr-8 pl-8 pt-1 pb-2 rounded-3xl text-white hover:scale-[1.05] transition-all duration-300 cursor-pointer hover:bg-[#0C4A91] hover:drop-shadow-lg/30">
              <Link href="#">Login</Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Header;
