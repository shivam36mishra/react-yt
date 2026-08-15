import React, { useEffect, useState } from 'react'

const App = () => {
{/*const [num, setNum] = useState(0)
const [num2, setNum2] = useState(100)

  useEffect(function(){
    console.log('useeffect running')
  }, [num])*/}

const [a, setA] = useState(0)
const [b, setB] = useState(0)
function achanging(){
  console.log('A ke value change ho gae')
}

function bchanging(){
  console.log('B ke value change ho gae')
}

useEffect(function(){
  achanging()
  console.log('use effect is running...');
},[a])

useEffect(function(){
  bchanging()
  console.log('use effect is running...');
},[b])


  return (
    <div>
      {/*<h1>value of num is {num}</h1>
      <h1>value of num2 is {num2}</h1>
      <button onMouseEnter={()=>{
        setNum(num+1 )
      }} onMouseLeave={()=>{
        setNum2(num2+10)
      }}>click</button>*/}


      <h1>A is {a}</h1>
      <h1>B is{b}</h1>

      <button onClick={()=>{
        setA(a+1)
      }}>changeA</button>
      <button onClick={()=>{
        setB(b-1)
      }}>changeB</button>



    </div>
  )
}

export default App
