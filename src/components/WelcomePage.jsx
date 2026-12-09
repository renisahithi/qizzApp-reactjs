import React from 'react'
import { useState } from 'react'

function WelcomePage(props) {
    const [name, setName] = useState("")


function inputName(e){
    setName(e.target.value)
    console.log(name)
}

    
  return (
   
    <div className='flex  flex-col border rounded p-10 items-center bg-[#F5F5F5] gap-1'>
        <h1 className='font-semibold'>Welcome to Quizz</h1>
        <p>Enter your Name to start quizz </p>


        <div className='flex flex-col gap-3'>
      <label htmlFor='name'
      className="text-[9px] font-semibold text-gray-700">
   Name
</label>
            <input  id="name" type='text' placeholder='Ex.Sahithi' onChange={inputName} value={name}
             className=' px-4 border rounded hover:text-gray-900  border-neutral-300 hover:border-neutral-100 focus:ring-1 focus:outline-indigo-400'/>
      
        <button className='border  rounded text-white bg-indigo-500 w-full '
        onClick={props.onstart}
          
          >start quizz </button>
    </div>
      </div>
  
  )
}

export default WelcomePage