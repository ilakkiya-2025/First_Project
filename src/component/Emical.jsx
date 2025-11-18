import React ,{useState} from "react";

function Emical(){
    const[pamt,setPamt]=useState("");
    const[intr,setIntr]=useState("");
    const[year,setYear]=useState("");
    const[emi,setEmi]=useState(null);
 
  
  const calemi=()=>{
      const p=parseFloat(pamt);
      const r=parseFloat(intr)/(12*100);
      const y=parseFloat(year)*12;

      if(p && r && y){
        const emivalue= (p * r * Math.pow( 1 + r , y ))/ (Math.pow(1 + r , y ) - 1 );
        setEmi(emivalue.toFixed(2));
      }else{
        setEmi(0);
      }
  };
  return(
    <div>
      <div id="emi">
         <h2>EMI calculation</h2>
        <label>Principal Amount</label> <br/>
        <input type="number" value={pamt} onChange={(e)=>setPamt(e.target.value)}/> <br/>
        <label>Intrest Rate</label>  <br/>
        <input type="number" value={intr} onChange={(e)=>setIntr(e.target.value)} />  <br/>
        <label> Tenure Year</label>  <br/>
        <input type="number" value={year}  onChange={(e)=>setYear(e.target.value)} />  <br/><br/>
    
       <button onClick={calemi}>Calculate EMI</button> <br/>
       <p>The EMI amount is = {emi}</p>

    </div>
    </div>
  );
}

export default Emical;