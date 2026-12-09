import { questions } from '../data/questions'
import { useState } from 'react'
import ScorePage from './ScorePage'
function QuizzPage(props) {
  const [select, setSelect] = useState(null)
const [currentQuestion, setcurrentQuestion] = useState(0)
const [score, setscore] = useState(0)
const [finish, setFinish] = useState(false)


 if(finish){

         return  <ScorePage score={score} total= {questions.length} onRetake={props.retakeTask}
           />
          
         }
         

  return (
    <div className=' min-h-screen  w-full flex flex-col justify-center items-center bg-gray-800  gap-1 px-2 text-left '>
    <div className='flex flex-col h-72 rounded-xl shadow-2xl bg-transparent text-white w-full max-w-md'>
      <h2>{questions[currentQuestion].question}</h2>
      <aside className='flex flex-col gap-2 p-4  text-left  '>
      {questions[currentQuestion].options.map((option, index) => (
        <button
          onClick={() => setSelect(index)}
          key={index}
         
              className={`border rounded mt-2 ${select==null ? 'bg-gray-800 text-white border rounded' :index===questions[currentQuestion].answer ? 'text-white border-green-300 '  : index===select ? 'bg-red-300': ' text-neutral'}`}
              >
          {option}
        </button>
      ))}
      </aside>
      <div className='justify-between flex p-2 w-full items-center'>
      <p>selected: {select=== null ? 'none':  select+1}</p>

      {select !== null  && <button onClick={()=>{

        if(select===questions[currentQuestion].answer){
          setscore(score+1)
        }
       
       

         if(currentQuestion===questions.length-1){
          setFinish(true)
          
         }
        
         else{
           setcurrentQuestion(currentQuestion+1) 
           setSelect(null)
         }
      }
      }

       className='border px-3 rounded items-left px-4 py-2 '>Next➡️</button>}
       <p> score : {score} </p>
      
      </div>
    </div>
    </div>
  )
}

export default QuizzPage