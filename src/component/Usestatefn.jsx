import React, { useState } from 'react';

function Usestatefn() {
    const[count,setCount]=useState(0)

  return (
    <div>
        <h1>UseState Task</h1>
        <p>{count}</p>
        <button onClick={()=>setCount((count)+1)}>Increase</button>
        <button onClick={()=>setCount((count)-1)}>Decrease</button>
    </div>
  )
}



export default Usestatefn;