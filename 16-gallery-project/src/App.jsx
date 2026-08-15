import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import Card from './Component/Card'


const App = () => {
const [userdata, setUserdata] = useState([])

const [index, setIndex] = useState(1)

const getdata= async() =>{
  const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
  setUserdata(response.data)
}


useEffect(function(){
  getdata();
},[index])


let PrintUserData=<h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>loading...</h3>
if(userdata.length>0){
  PrintUserData=userdata.map(function(elem,idx){
    return <div key={idx}>
      <Card elem={elem}/>
    </div>
  })
}


  return (
    <div className='bg-black overflow-auto h-screen text-white p-4'>  
    
      <div className='flex h-[82%] flex-wrap gap-4 p-2'>
        {PrintUserData}
      </div>

      <div className='flex items-center justify-center p-4'>
        <button
        style={{opacity:index==1? 0.5 :1}}
        className='text-black bg-amber-400 cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold'
        onClick={()=>{
          if(index>1){
          setIndex(index-1)
        }
        setUserdata([])
        }}
        >prev</button>
        <h4>page{index}</h4>
        <button className='text-black bg-amber-400 cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold'
        onClick={()=>{
          setUserdata([])
          setIndex(index+1)
        }}
        >Next</button>
      </div>
      
    </div>
  )
}

export default App
