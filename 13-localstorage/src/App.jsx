import React from 'react'

const App = () => {
  {/*}
  localStorage.setItem('age','18')
  const age=localStorage.getItem('age')
  const user=localStorage.getItem('user')
  console.log(age,user)*/}
  {/*}
  localStorage.removeItem('user')*/}
  {/*const user={
    username:'shivam',
    age:18,
    city:'delhi'
  }
  console.log(user);
  localStorage.setItem('user',JSON.stringify(user));*/}
  
  const user=JSON.parse(localStorage.getItem('user'))
  return (
    <div>
      App
    </div>
  )
}

export default App
