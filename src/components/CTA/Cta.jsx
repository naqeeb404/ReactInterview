import React from 'react'
import Button from '../Button/Button'
import ctaImg from '../../assets/imgs/reactExplain.png'
import ctaImg2 from '../../assets/imgs/reactExp.webp'

const Cta = () => {
  return (

    <>
    <div className='flex flex-row p-[40px] gap-[50px]'>

        <div className="basis-1/2 ">
        <img className="rounded-2xl" src={ctaImg2} alt="CTA image"  />
        </div>
        <div className="basis-1/2 p-[30px]">
        <h2 className='text-4xl mb-3'>Ready to Test Your React Knowledge?</h2>
        <p className='text-xl mb-9'>Take the quiz now and see how prepared you are for your next interview.</p>
        <Button btnText="Start Quiz Now" link={"/quiz"}/>
        </div>

    </div>
    </>
  
  )
}

export default Cta
