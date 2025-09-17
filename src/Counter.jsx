
import { useState } from 'react';
export default function Counter(){
    const [count, setCount]= useState(0)
    const [click, setclick]= useState(0)
  
    const increseHndle =() => {
      if(count< 20){
    //    const increse = count + 1;
       setCount(count + 1)
       setclick(click + 1)
      }
        
    }
    
        const decreseHandle = ()=>{
       if(count> 0){
        //  const decrese = count - 1;
         setCount(count -1)
         setclick(click + 1)
       }
    }
    
     const conterStyle = {
    border: '2px solid red',
    padding: '10px',
    margin: '10px',
    width: '200px',
    textAlign: 'center',
  };
    return (
        <div style={conterStyle}>
            <h1>conter:{count}</h1>
            <h4>total click :{click}</h4>
            <button onClick={increseHndle}>increse</button>
            <button onClick={decreseHandle}>decrese</button>
            
        </div>
    )
}