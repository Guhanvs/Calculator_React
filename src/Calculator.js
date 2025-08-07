import React, { use, useState } from 'react'

function Calculator () {
    const[num1,setnum1] = useState("");
    const[num2,setnum2] = useState("");
    const[result,setresult]=useState(null);
const  handleAddition = () => {
    setresult(Number(num1)+Number(num2));
}
const  handleSubtraction = () => {
   setresult(Number(num1)-Number(num2));
}
const  handleMultiplication = () => {
    setresult(Number(num1)*Number(num2));
}
const  handleDivision = () => {
    if(num2!=0){
    setresult(Number(num1)/Number(num2));
    }
    else{
        setresult("Cannot Divide any number with zero");
    }
};
const clearAll=()=>{
    setnum1("");
    setnum2("");
    setresult(null);
};
return(
    <div style={{textAlign:"center"}}>
        <h1>Calculator App</h1>
        <input 
        type="number"
        value={num1}
        onChange={(e)=>setnum1(e.target.value)}
        placeholder='Enter Number 1:'/>
        <br></br>
        <input 
        type="number"
        value={num2}
        onChange={(e)=>setnum2(e.target.value)}
        placeholder='Enter Number 2:'/>
        <br></br>
        <button onClick={handleAddition}>+</button>
        <button onClick={handleSubtraction}>-</button>
        <button onClick={handleMultiplication}>*</button>
        <button onClick={handleDivision}>/</button>
        <button onClick={clearAll}>Clear</button>
        <h3>Result:{result!==null ? result:"--"}</h3>
    </div>
)
};



export default Calculator