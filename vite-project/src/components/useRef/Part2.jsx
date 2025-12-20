import React from 'react'
import { useRef } from 'react'

export default function Part2() {
  const inputRef = useRef (null)

  const inputhandler = ()=>{
    inputRef.current.focus();
    inputRef.current.style.color ='red';
    inputRef.current.value ="krishna verma"
    inputRef.current.style.border = "2px solid red";

  }


  return (
    <div>
      <input ref={inputRef} type="text" name="" id=""  placeholder='enter your first name '/>
      <button onClick={inputhandler}>click</button>
    </div>
  )
}
