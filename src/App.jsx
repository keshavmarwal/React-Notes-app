import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  
 

  const btnClicked = (e) => {
    e.preventDefault()
    // console.log("ADD NOTE CLICKED")
    const copyTask = [...task]
    
    copyTask.push({ title, details })

    setTitle('')
    setDetails('')
    title === '', details === '' ? console.log("Add Somthing") : setTask(copyTask);
    
     
  }

  function deleteNote(id) {
    const copyTask = [...task]
    //  console.log("Deleted: ",copyTask[id])
    copyTask.splice(id, 1)
    setTask(copyTask)
   

  }

  return (
    <>
      <div className='bg-black text-white h-screen w-full   lg:flex  overflow-auto'>
        <div className='lg:grow py-5  px-5 lg:w-1/2' >
          <h1 className='text-4xl my-5 '>Add Nots</h1>
          <hr />
          <form className='my-5 flex flex-col gap-2 w-[100%] text-black items-start justify-start p-4 border-2' onSubmit={(e) => { btnClicked(e) }} >
            <input type="text" placeholder='Enter Nots' className='px-5 py-2 w-[100%] text-2xl rounded-xl' onChange={(change) => {
              setTitle(change.target.value)
            }} value={title} />
            <textarea type="text" placeholder='Write Details' className='px-5 py-2  text-2xl h-[26vh]  w-[100%] rounded-xl ' onChange={(change) => {
              setDetails(change.target.value)

            }}
              value={details} />
            <button className='bg-white text-black w-[100%] py-2 rounded-xl active:bg-gray-200'  >Add Note</button>
          </form>
        </div>
        <div className='lg:grow h-1/2 lg:border-l-2 lg:h-full lg:w-1/2 p-5'>
          <h1 className='text-4xl my-5 '>Recent Nots</h1>
          <hr />
          <div className='border-2 my-5 h-[70%]  lg:h-[80%] flex flex-col align-top justify-center lg:flex lg:flex-row flex-wrap  overflow-auto'>

            {task.map((data, id) => {
              return <div key={id} className='bg-white h-[70%] w-[80%] lg:w-[40%] lg:h-[30%] grow m-5 rounded-xl text-black p-2 overflow-y-auto overflow-x-hidden
 relative' >
                <div className='h-auto w-full flex justify-between mx-1'><h1 className='text-2xl w-[80%] break-words whitespace-normal'>{data.title}</h1>
                  <button className=' active:bg-red-900 rounded-full w-10 h-10  ' onClick={() => {
                    deleteNote(id);
                  }}>X</button></div>
                <hr />
                <h4 className='my-2 break-words whitespace-normal'> {data.details}</h4>

              </div>
            })

            }





          </div>

        </div>
      </div>
    </>
  )
}

export default App
