import React from 'react'

const Content = () => {
 
    function handleNameChange(){
    const names = ["love","hate","hug"];
    const int = Math.floor(Math.random()*3);
    return names[int];
  
  }
  return(
    <p style={{textAlign:'center'}}>I {handleNameChange()} You</p>

  );

}
    

export default Content