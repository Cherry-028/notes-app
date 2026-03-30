import React, { useState } from 'react'

const App = () => {

  const [title,setTitle] = useState('')
  const [detail,setDetail] = useState('')
  
  const [task, setTask] = useState([])
  
  const submitHandler=(e)=>{
    e.preventDefault()
    
    const copyTask = [...task];
    copyTask.push({ title, detail })

    setTask(copyTask)
    setTitle('')
    setDetail('')
  }
   const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }

  return (

    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 flex-col  p-10 items-start gap-4'>
     <h1 className='text-4xl font-bold'>add notes</h1>

    {/*title*/}

       <input type="text" placeholder='enter notes heading' className='font-medium w-full px-5 py-2 outline-none border-2 rounded'
       value={title}
       onChange={(e)=>{
        setTitle(e.target.value)
       }} />

   {/*details*/}

        <textarea type="text" placeholder='write details' className='font-medium w-full px-5 h-32 py-2 items-start flex-row border-2 outline-none rounded' value={detail}
       onChange={(e)=>{
        setDetail(e.target.value)
       }} />
      <button className='font-medium bg-white text-black px-5 py-2 w-full rounded '>Add note</button>
      </form>
       <div className='lg:w-1/2 lg:border-l-2  p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {task.map(function (elem, idx) {

            return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div id='right' className='overflow-auto'>
                <h3 className='leading-tight text-lg font-bold break-all'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600 break-all'>{elem.detail}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
