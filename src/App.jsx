import WelcomePage from "./components/WelcomePage"
import { useState } from "react"
import QuizzPage from './components/QuizzPage'
import ScorePage from "./components/ScorePage"
function App() {
  const [page, setPage] = useState("welcome")




  function invokeQuizz() {
    setPage("quiz")
  }
  function retakeTask(){
  setPage('welcome')
}

  if (page === "welcome") {
    return (
      <div className="min-h-screen flex flex-col justify-between items-center bg-gray-800 p-10">
        <WelcomePage onstart={invokeQuizz} />
      </div>
    )  }

  if (page === "quiz") {
   return (
    <div className="  min-h-screen ">
      <div className="border min-h-screen px-2 flex flex-col justify-between items-center  ">
        <QuizzPage retakeTask={retakeTask} className='min-h-screen bg-gray-800 flex flex-col justify-between items-center p-10'
        />
      </div>
      </div>
    )
  }
  

  return (
    <div className=" flex flex-col justify-between items-center bg-gray-800 p-10 h-72">
      <WelcomePage />
     
    </div>
  )

}

export default App

