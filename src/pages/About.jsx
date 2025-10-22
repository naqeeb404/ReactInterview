import React from 'react'
import Header from '../components/Header/Header'
import Pagetop from '../components/Pagetop/Pagetop'
import Footer from '../components/Footer/Footer'

const About = () => {
  return (

    <>

    <Header/>
    <Pagetop pTitle={"About us"}/>
    <div className='p-12 text-[20px]'>
      <p>
        Welcome — the ultimate destination for React and JavaScript learners, developers, and job seekers who want to test and strengthen their coding knowledge. Our platform offers a wide range of MCQs designed for all skill levels — from beginners just starting with JavaScript to professionals preparing for advanced React interviews.
      </p>

      <br/>

      <p>
        We believe that consistent practice is the key to mastering front-end development. Our quizzes are crafted to help you learn, revise, and apply core concepts like React hooks, components, lifecycle methods, ES6 features, async programming, and much more. Whether you’re preparing for a job interview or just want to sharpen your coding logic, our interactive quiz experience helps you learn smarter, not harder.
      </p>

      <br/>

      <p>
        Our mission is simple — to make learning React and JavaScript engaging, effective, and accessible for everyone. Join us today and take your first step toward becoming a confident front-end developer!
      </p>
    </div>

    <Footer/>

    
    </>
    
  )
}

export default About
