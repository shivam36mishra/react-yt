import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.elem.url} target='_black'>
        <div className='h-40 w-44 rounded-xl overflow-hidden'>
        <img className='h-full w-full object-cover' src={props.elem.download_url} alt=''></img>
        </div>
        <h3 className='font-bold text-lg'>{props.elem.author}</h3>
      </a>
    </div>
  )
}

export default Card
