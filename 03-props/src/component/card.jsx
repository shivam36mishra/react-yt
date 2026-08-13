import React from 'react'

function Card(props){
    console.log(props)
    return <div className="card"> 
        <img
  src={props.img}
  alt="Beach chair"
  width="500"></img>
        <h1>{props.user}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum autem minima perspiciatis ut unde minus.</p>
        <button>view profile</button>
      ''
</div>
}

export default Card
