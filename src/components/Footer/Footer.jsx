import React from "react";
import logo from "../../assets/imgs/logo.png";

const Footer = () => {
  return (
    <>
      <div className="w-full p-[20px]">
        <div className="flex flex-col gap-3 items-center text-center rounded-2xl shadow-xl shadow-blue-300 p-[60px] ">
          <div>
            <img src={logo} width={300} alt="logo" />
          </div>
          <div className="w-2xl mb-6">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo cupiditate 
              minima quos quasi hic explicabo facilis sequi, placeat eius repellendus 
              at magni veniam, voluptas consequatur sapiente vel, molestias commodi quidem!</p>
          </div>
          <hr className="w-full text-gray-300" />
          <div className="flex flex-row justify-between w-full">

            <div>
              <p>Develope for developer by Naqeeb</p>
            </div>


            <div className="flex flex-row gap-6">
              <a href=""><p>X.com</p></a>
              <a href=""><p>Linked</p></a>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
