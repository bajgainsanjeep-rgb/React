import React, { useMemo } from 'react'
import { useState } from 'react'

const MyMemo = () => {
  
  const [count, setCount] = useState(0);
  const [number,setnumber]=useState(10);
  const cal=useMemo(()=>{
    console.log("cal");
    return setnumber(number*2);
  },[])

    return (
  <>
  <h1>count:- {count}</h1>
  <h2>number:- {number}</h2>
  <button onClick={()=>{setCount(count+1)}}>count+1</button>
  </>
  )
}

export default MyMemo