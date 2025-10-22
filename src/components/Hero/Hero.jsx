import React from 'react'
import Button from '../Button/Button'

const Hero = () => {
  return (

    <>
       <div className="flex flex-col w-full text-center ">

        <div className='flex flex-col items-center mt-[150px] mb-[100px] text-center'>

        <h1 className='text-5xl mb-9'>Ace Your React Interview with Confidence</h1>
        <p className='w-[40%] text-2xl text-center mb-9'>Practice real React interview questions and test your knowledge before the big day.</p>
        <Button btnText="Let's Start" link={"/quiz"}/>

        </div>



        </div>
    </>
  
  )
}

export default Hero
