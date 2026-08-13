import React from 'react'
import Card from './component/card'
const App = () => {
  return (
    <div className='parent'>
      <Card user='aman' age={18} img ="https://unsplash.com" />
      <Card user='shivam' age={18} />
      </div>
  )
}
 
export default App