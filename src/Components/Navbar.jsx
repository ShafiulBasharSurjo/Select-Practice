import React from "react";
import logoimg from "../assets/logo.png";

const Navbar = ({ Coin }) => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm container mx-auto">
        <div className="flex-1">
          <img src={logoimg} alt="" />
        </div>
        <div>{Coin} Coins</div>
      </div>
    </div>
  );
};
export default Navbar;
