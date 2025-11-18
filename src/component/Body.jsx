import React from 'react';
import { useNavigate } from 'react-router-dom';


function Body() {
  let navigate=useNavigate()
  navigate('/head')
  return (
    <div>
      <div className='pp'>
        
        <h3>Name</h3>
        <p>CEO & Founder</p>
      </div>
      
    </div>
  );
}

export default Body;