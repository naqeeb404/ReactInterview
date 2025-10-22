import React, { useState } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import useFetch from "../hooks/useFetch";

const Quiz = () => {
 

  const questions = useFetch("/data/questions.json")

  console.log(questions)



  return (
    <>
      <div>
        <Header />

        <div className="p-10 flex flex-row justify-center">
          <div className="p-7 shadow-xl w-[50%] rounded-2xl">
            <form>
              <h2 className="text-xl mb-5">What is a react.js?</h2>
              <label className="flex flex-row p-4 shadow-xl gap-2 rounded mb-3 bg-gray-100">
                <input type="radio" name="q1" value="london" id="1" />
                <span>Library </span>
              </label>

              <label className="flex flex-row p-4 shadow-xl gap-2 rounded mb-3 bg-gray-100">
                <input type="radio" name="q1" value="london" id="2" />
                <span>Framework</span>
              </label>

              <label className="flex flex-row p-4 shadow-xl gap-2 rounded mb-3 bg-gray-100">
                <input type="radio" name="q1" value="london" id="3" />
                <span>Database</span>
              </label>
            </form>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Quiz;
