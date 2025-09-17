import { useState } from "react"

export default function Input(){
    const [text, setText]= useState("")
    const handle = (e)=> {
       setText(e.target.value)
    }
    return (
        <div>
             <h2>You typed: {text}</h2>
             <input
             type="text"
             onChange={handle}
             placeholder="Type something..."
              />
        </div>
    )
}