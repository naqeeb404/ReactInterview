import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Button from "../components/Button/Button";

const Notfound = () => {
  return (
    <>
      <Header />

      <div className="flex flex-col text-center items-center justify-center p-10 mt-10">
        <h1 className="text-2xl font-bold">404</h1>
        <h2 className="text-xl">Page Not Found</h2>
        <p className="mb-10">The page you’re looking for doesn’t exist.</p>

        <Button btnText={"Go to Home"} link={"/"}/>

        
      </div>

      <Footer />
    </>
  );
};

export default Notfound;
