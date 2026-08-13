import React from 'react'
import {Bookmark} from 'lucide-react'
const Card = (props) => {
  console.log(props.company)
  return (
    <div>
      <div className="card">
        <div>
          <div className="top">
          <img src='data:image/png;base64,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'></img>
          <button>save <Bookmark  size={12}/> </button>
        </div>
        <div className="center">
          <h3>{props.company}<span>{props.datePosted}</span></h3>
          <h2>{props.post}</h2>
          <div className='tag'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        </div>
        <div className="bottom">
            <div><h3>{props.pay}
              </h3>
              <p>mumbai,India</p>
              </div>
              <button>Apply Now</button>
        </div>
        </div>
      
    </div>
  )
}

export default Card
