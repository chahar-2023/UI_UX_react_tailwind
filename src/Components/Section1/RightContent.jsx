import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id="right" className='h-full flex rounded-4xl overflow-x-auto flex-nowrap gap-10 w-2/3 p-6'>
     {props.users.map((ele,idx) => {
      return <RightCard key={idx} id={idx} img = {ele.img} tag = {ele.tag} /> 
     })}
    </div>
  )
}

export default RightContent