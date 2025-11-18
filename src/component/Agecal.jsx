import React ,{useState} from "react";
import { data } from "react-router-dom";

function Agecal() {
   const [dob,setdob]=useState();
   const[age,setage]=useState(null);

   const handlevalue=(e)=>{
    setdob(e.target.value);
   };

const calage=()=>{
    const today=new Date();
    const dateofb=new Date(dob);
    let age=today.getFullYear()-dateofb.getFullYear();
    const monthdiff=today.getMonth()-dateofb.getMonth();

    if(monthdiff<0||(monthdiff===0 && today.getDate()<dateofb.getDate()
    )){
     age--;}
     setage(age);
};

   return(
    <div> 
      <div id="age">
     <h2>Age calculator</h2>
     <label>Enter Date of birth:</label>
     <input type="date" value={dob} onChange={handlevalue}required></input><br/>
     <button onClick={calage}>Calculate age</button>
     <p>Your age is:{age}</p>
     </div>
     </div>
   );
}

export default Agecal;