import React from 'react'
import {toast} from "react-toastify"
export default function About() {
  return (
    <div className='container'>
      <h2>About</h2>
      <button onClick={()=>{
        toast.success("Toast message work")
      }}>Show message</button>
       <a href='http://google.co.il' data-tooltip-id="my-tooltip" data-tooltip-content="Hello world! 3333">Google site</a>
    </div>
  )
}