import React, { useState } from 'react'

const App = () => {
  /*const [num, setNum] = useState('shivam')
  const [userName, setuserName] = useState('sonam')
  const [users, setusers] = useState([10,20,30])
  function changeNum(){
    setNum('mishra')
    setuserName('mishra')
    setusers([40,50,60])
  }*/
  /*const [num, setnum] = useState(0)
  function increaseNum(){
    setnum(num+1)
  }
  function decreaseNum(){
    setnum(num-1);
  }
  function jumpBy5(){
    setnum(num+5);
  }
  function decreseBy5(){
    setnum(num-5);
  }*/
  /*const [num, setnum] = useState(10)
  const btnclick=()=>{
    setnum(20)
    console.log(num)
  }*/
 /*const [num, setnum] = useState({user:'shivam',age:22})
 const btnclick=()=>{
  const newNum={...num};
  newNum.user='mishra'
  newNum.age=20;
  setnum(newNum);}*/
  /*const [num, setnum] = useState([10,20,30])
  const btnclick=()=>{
    const newNum=[...num]
    newNum.push(99)
    setnum(newNum)
  }*/
 /*const [num, setnum] = useState({user:'shivam',age:22})
 const btnclick=()=>{
  setnum(prev=>({...prev,age:20}))
 }*/
const [num, setnum] = useState(10)
const btnclick=()=>{
  setnum(prev=>(prev+1))
  setnum(prev=>(prev+1))
  setnum(prev=>(prev+1))
}
  return (
    <div>
      {/*<h1>value of num is {num} <br/> value of user is {userName}<br/> {users}  </h1>
      <button onClick={changeNum}>click</button>*/}
      <h1>{num}</h1>
      {/*<button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={jumpBy5}>jumb by 5</button>
      <button onClick={decreseBy5}>reduce by 5</button>*/}
      <button onClick={btnclick}>click</button>
    </div>
  )
}

export default App
