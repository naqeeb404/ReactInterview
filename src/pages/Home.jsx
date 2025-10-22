import React from "react";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import Card from "../components/Card/Card";
import Cta from "../components/CTA/Cta";
import Footer from "../components/Footer/Footer";
import { Element } from "react-scroll";

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <Element name="work"> {/*react-scroll not active yet*/}
        <div className="flex flex-col items-center mt-[50px]  text-center">
          <h1 className="text-5xl mb-9">How it Works?</h1>
          <p className="w-[40%] text-2xl text-center mb-9">
            Practice real React interview questions and test your knowledge
            before the big day.
          </p>
        </div>
      </Element>{/*react-scroll not active yet*/}
      <div className="grid grid-cols-3 p-[40px] gap-6">
        <div>
          <Card
            num="1"
            title="Start Quiz"
            description="Just click on start quiz button and evaluate your skills"
          />
        </div>
        <div>
          <Card
            num="2"
            title="Attempt Quiz"
            description="Just click on start quiz button and evaluate your skills"
          />
        </div>
        <div>
          <Card
            num="3"
            title="Get Result"
            description="Just click on start quiz button and evaluate your skills"
          />
        </div>
      </div>

      <div>
        <div className="flex flex-col items-center mt-[50px]  text-center">
          <h1 className="text-5xl mb-9">Why Practice With Us?</h1>
          <p className="w-[60%] text-xl text-center mb-9">
            Our quizzes are carefully crafted based on real interview
            experiences. From React basics like components and props to advanced
            concepts like hooks, context, and performance optimization, you’ll
            strengthen your skills and feel confident in interviews.
          </p>
        </div>
      </div>
      <Cta/>
      <Footer/>
    </>
  );
};

export default Home;
