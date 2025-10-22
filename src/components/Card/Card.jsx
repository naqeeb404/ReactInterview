import React from 'react'

const Card = ({num,title,description}) => {
  return (

    <>
    <div className='flex flex-col rounded-2xl shadow-xl shadow-blue-300 p-[30px]'>

      <p className='text-xl font-semibold mb-[10px]'>{num}</p>
      <h3 className='text-lg font-bold'>{title}</h3>
      <p>{description}</p>

    </div>
    </>
  
  )
}

export default Card
