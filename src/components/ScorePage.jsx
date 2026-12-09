import React from 'react'

function ScorePage(props) {
  return (
    <div className='flex flex-col justify-between items-center border rounded bg-gray-800 text-white w-80 h-72 shadow-2xl '>   
    <div className='items-center justify-between flex flex-col p-12 gap-10  '>
     <h1>quizz finished...!</h1>
     <p >you score is:{props.score}/{props.total}</p>
     <div className='w-full'>
     <button className='border rounded  px-20 hover:bg-green-300' onClick={ props.onRetake}>retake</button>
     </div>
     </div>
    </div>
  )
}

export default ScorePage