import React from 'react'
import { useNavigate } from 'react-router-dom'

const Button = ({btnText, link}) => {
  const navigate = useNavigate();


  const handleNavigate = ()=>{
    navigate(link);
  }
  return (
    <>

        <button className="bg-blue-500 rounded-full p-[10px_30px] text-[18px] text-amber-50"
        onClick={handleNavigate}
        >
              {btnText}
        </button>
    </>
  )
}

export default Button
