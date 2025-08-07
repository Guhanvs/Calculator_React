import React, { useState } from 'react'

function CountApp(){
    const[count,setcount] = useState(0);
    const increase = () => setcount(count+1);
    const decrease = () => setcount(count-1);
    const reset = () => setcount(0);
return(
    <div style={{textAlign:"center"}}>
        <h1>{count}</h1>
        <button onClick={increase}>+</button>
        <button onClick={decrease}>-</button>
        <button onClick={reset}>reset</button>
    </div>
);
}
export default CountApp