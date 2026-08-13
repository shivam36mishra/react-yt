import React, { useState } from 'react';

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault();
    const copyTask=[...task];
    copyTask.push({title,details})
    setTask(copyTask); 
    console.log(task);

    setTitle('')
    setDetails('')
  }

  const deletenode=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <h1 className='text-3xl font-bold'>Add Notes</h1>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex flex-col items-start  gap-4 p-10 lg:w-1/2'>
        {/*pahla input for heading */}
        <input type='text' placeholder='enter notes heading' className='font-medium px-5 w-full py-2p border-2 rounded outline-none'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}></input>


        {/*detailed vala input */}
        <textarea type='text' placeholder='write details here' className='font-medium px-5 w-full h-32 py-2p border-2 rounded outline-none'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        ></textarea>


        <button className='bg-white text-black active:scale-95 px-5 py-2 w-full rounded font-medium'>Add Notes</button>
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem,idx){
            return <div key={idx} className="flex justify-between items-start flex-col relative h-52 w-40 rounded-xl text-black px-4 py-7.5 pb-4 bg-cover bg-[url(https://www.nicepng.com/png/detail/67-679001_notes-document-notepad-office-reminder-sticky-note-paper.png)]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deletenode(idx)
              }} className='w-full bg-red-500 cursor-pointer active:scale-95 text-white py-1 text-xs rounded font-bold'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App