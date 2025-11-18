import React,{useState, useEffect} from "react";


function Usereffect(){
    const[count,setcount]=useState();

 useEffect(()=>{
    setTimeout(()=>{
        setcount((count)=>count+1);
    },3000);
 });
 return <h1>{count}</h1>
}

export default Usereffect;