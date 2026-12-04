import React from 'react'

const MyButton = ({text,dosomething}) => {
  
  return (
    <>
   <button onClick={dosomething} >{text}</button>
    </>
  )
}

export default MyButton