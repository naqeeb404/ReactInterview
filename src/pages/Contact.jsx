import React from "react";
import Header from '../components/Header/Header'
import Pagetop from '../components/Pagetop/Pagetop'
import Footer from '../components/Footer/Footer'
import Card from '../components/Card/Card'

const Contact = () => {
  return (
    <>
      <Header />
      <Pagetop pTitle={"Contact us"} />
      <div className="p-12 text-[20px] text-center">
        <p>
          If any mistake found Or you have any suggestion you can contact us. Happy to hear from you
        </p>

        <div className="flex flex-row gap-5 justify-center mt-12">

          <Card num={1} title={"Email"} description={"reach.naqeeb@gmail.com"}/>
          <Card num={2} title={"LinkedIn"} description={"linkedIn.com/in/naqeeb-nazir"}/>
          <Card num={3} title={"X(twitter)"} description={"x.com/NaqeebNazirDev"}/>

        </div>

        
      </div>

      <Footer />
    </>
  );
};

export default Contact;
