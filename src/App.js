
import './App.css';
import React from 'react';
import Agecal from './component/Agecal';
import Head from './component/Head';
import Body from './component/Body';
import Usestatefn from './component/Usestatefn';
import Usestatemode from './component/Userstatemode';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';  
import Usereffect from './component/Usereffect';
import Home from './component/Home';
import Emical from './component/Emical';
import Stopwatch from './component/Stopwatch';



function App() {
  return (
    <div>
    <Router>
    <nav>
      <Link to="/">Age calculation</Link>|{" "}
      <Link to="/body">Body</Link>|{" "}
      <Link to="/head">Head</Link>|{" "}
      <Link to="/home">Home</Link>|{" "}
      <Link to="/usereffect">Usereffect</Link>|{" "}
      <Link to="/userstatemode">Userstatemode</Link>|{" "}
      <Link to="/usestatefn">Usestatefn</Link>|{" "}
      <Link to="/emical">Emical</Link>|{" "}
      <Link to="/stopwatch">Stopwatch</Link>|{" "}
      

    </nav>

     <Routes>
        <Route path="/" element={<Agecal/>}> </Route>
        <Route path="/body" element={< Body/>}> </Route>
        <Route path="/head" element={<Head />}> </Route>
        <Route path="/home" element={<Home/>}></Route>
         <Route path="/usereffect" element={<Usereffect/>}></Route>
         <Route path="/userstatemode" element={<Usestatemode/>}></Route>
         <Route path="/usestatefn" element={<Usestatefn/>}></Route>
         <Route path="/emical" element={<Emical/>}></Route>
         <Route path="/stopwatch"element={<Stopwatch/>}></Route>
      </Routes>
    
    </Router>
   

    </div>
  );
}
export default App;
