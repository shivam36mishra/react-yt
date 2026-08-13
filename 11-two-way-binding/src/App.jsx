import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  const submitHandler=(e)=>{
    e.preventDefault()
    console.log('form submit by',title);
    settitle('');
  }
  return (
    <div>
     <form onSubmit={(e)=>{
      submitHandler(e)
     }}>
      <input type='text' placeholder='enter naam' value={title}
       onChange={(e)=>{
        settitle(e.target.value);
      }} />
      <button>submit</button>
     </form>
    </div>
  )
}

export default App
