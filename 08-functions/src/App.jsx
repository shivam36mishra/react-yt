import React from 'react'

const App = () => {
  function btnclick() {
    console.log('button is click');
  }
  function inputchanging(val){``
    console.log(val);
  }
  function pageScrolling(elem){
    if(elem>0){
      console.log('sedha scrolling');
    }
    else{
      console.log('ulta scrolling');
    }
  }

  return (
    <div>
      <h1>hello shivam</h1>
      {/*<button onClick={btnclick}>change user</button>
      <button onDoubleClick={btnclick}>change user</button>
      <button onMouseEnter={btnclick}>change user</button>
      <button onClick={function(){
        console.log('btn is click');
      }}>change user</button>
      <input onChange={inputchanging} type='text' placeholder='enter name'></input>
      <input onChange={function(){
        console.log(elem);
      }} type='text' placeholder='enter naam'></input>*/}
      {/*<input onChange={function(elem){
        inputchanging(elem.target.value);
      }} type='text' placeholder='enter naam'></input>
      <div onMouseMove={function(elem){
        console.log(elem.clientX)
      }} className='box'></div>*/}
      <div onWheel={(elem)=>{
        //console.log(elem.deltaY);
        pageScrolling(elem.deltaY);
      }}>
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
      </div>
    </div>
  )
}

export default App
