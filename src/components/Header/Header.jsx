import React from "react";
import logo from "../../assets/imgs/logo.png"
import Button from "../Button/Button";
import { Link } from "react-router-dom";
//import { Link as sLink} from "react-scroll";

const Header = () => {
  return (
    <>
      <div className="flex flex-row justify-between w-full p-[20px]  ">
        <div>
          <img src={logo} width={200} alt="logo"  />
        </div>

       
          {/* MENU */}

          <div className="flex items-center rounded-full shadow-2xl shadow-blue-500 p-[10px_100px]">
            <ul className="flex space-x-4 list-none text-[18px]">
              <li><Link to="/">Home</Link></li>
              <li> <Link to ="/about">  About </Link> </li>
              <li>   How to it Works?  </li>
              <li> <Link to='/contact'>Contact</Link> </li>
            </ul>
          </div>

          {/* BUTTON */}

          <div className="flex items-center">

            <Button btnText="Start Quiz" link="/quiz"/>
           
          </div>
        </div>
      
    </>
  );
};

export default Header;
