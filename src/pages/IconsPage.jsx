import React from 'react'
import { BsAirplaneFill } from 'react-icons/bs'
import { VscMicFilled } from "react-icons/vsc";

export default function IconsPage() {
  return (
    <div className='container'>    
        <h2>Icons of react</h2>
        <BsAirplaneFill style={{color:"red",fontSize:"4em",border:"2px soild red",padding:"8px",borderRadius:"50%",background:"aqua"}} />
        <VscMicFilled style={{color:"blue",fontSize:"6em"}} />
    </div>
  )
}
