import React from "react";
import logo from "../../assets/logo.png";
import user from "../../assets/user.png"

function Nav({ setSidebar }) {
  return (
    <>
      <nav className="w-full flex justify-between items-center px-[15px] py-[10px] sticky left-0 top-0 z-50 shadow-[0_0_10px_rgba(0,0,0,0.2)] bg-white">
        <div className="flex items-center gap-x-[15px]">
          <a href="#!"onClick={() => setSidebar(prev => prev == true ? false : true)} >
            <i className="fas fa-bars fa-2x" ></i>
          </a>
          <img src={logo} alt="Logo" />
        </div>
        <div className="flex w-[156px] md:w-[400px] py-[8px] px-[12px] border border-[#ccc] rounded-[25px]">
          <input
            type="text"
            className="border-0 w-full focus:border-transparent focus:outline-none focus:ring-0"
            placeholder="Search"
          />
          <i className="fas fa-search fa-2x text-[#ccc]"></i>
        </div>
        <div className="flex items-center gap-x-[20px]">
          <a href="" className="hidden md:block">
            <i className="fas fa-video fa-2x hidden md:block"></i>
          </a>
          <a href="" className="hidden md:block">
            <i className="fas fa-th-large fa-2x hidden md:block"></i>
          </a>
          <a href="" className="hidden md:block">
            <i className="fas fa-bell fa-2x hidden md:block"></i>
          </a>
          <img
            src={user}
            alt=""
            className="w-[50px] rounded-full cursor-pointer"
          />
        </div>
      </nav>
    </>
  );
}

export default Nav;
