import React from "react";
import logoimg from "../assets/logo.png";

const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm container mx-auto">
        <div className="flex-1">
          <img src={logoimg} alt="" />
        </div>
        <div>
          <span>0 </span>
          <span>Coins</span>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
