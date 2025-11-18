import React, { useState } from 'react';

function Usestatemode (){
    const[mode,setMode]=useState()
    const x="dark";
    const y="light";
    return(
      <div className={`page ${mode}`}>
          <h1>change the mode</h1>
          <p>current mode:{mode}</p>
          <button onClick={()=> setMode(x)}>Dark mode</button>
          <button onClick={()=> setMode(y)}>Light mode</button>
        </div>
    );

}

export default Usestatemode;