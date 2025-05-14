// import { useState } from 'react'  // used for hooks
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
// useState

// // let counter =15 // without used hook then it is used

// // Without using Hook  we can not updating the UI .
// // updated inside the UI you will not decide it is decide React ( via variable update )
// // using hooks update the data
// const addValue =()=>{
//   // console.log("Value Added",Math.random());  // it is only just try or demo
//   console.log("clicked",counter);
//   counter =counter+1;
// This method is not update the Vaue it is only 1 time increment 16 then 17 then so on 
// counter =counter+1;
// counter =counter+1;
// counter =counter+1;
// counter =counter+1;
// }
// const removeval=()=>{
//   console.log("clicked",counter);
//   counter =counter-1;
// }
//   return (
//     <>
//     <h1>Chai aur React </h1>
//     <h2>Counter Value : {counter}</h2>

//     <button onClick={addValue}
//     >Add Value</button>
//     <br/>
//     <button onClick={removeval}
//     >Remove Value </button>
//     </>
//   )
// }

// export default App

// using Hooks
import { useState } from "react"; // used for hooks
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
 
  // HOOKS  
 let [counter,setCounter] = useState(15); //() In the argument we can give something  (true), (false) ,([]),(default value ) means kuxbhi
  // let counter = 15;
  // here setCounter is the Method  it is only reference counter we can give something 

  const addValue = ()=>{
    // interview question 
    // here it is propogate corectly  and it is update the valu directly 16 to 19 directly  
  setCounter((preCounter)=>preCounter +1);
  setCounter((preCounter)=> preCounter+1);
  setCounter((preCounter)=> preCounter+1);
  setCounter((preCounter)=> preCounter+1);
    // if(preco>=20) return preco;
  // return preco+1;
  
  };
   
  const removeval = ()=>{
  //   setCounter(preco=> {
  // if(preco<=0) return preco;
  // return preco-1;
  // });

  // it is subtract the 15 -3 =12 directly got it 
  setCounter((preCounter)=> preCounter-1);
  setCounter((preCounter)=> preCounter-1);
  setCounter((preCounter)=> preCounter-1);
  };

  return (
    <>
      <h1>Chai aur React </h1>
      <h2>Counter Value : {counter}</h2>

      <button onClick={addValue}>Add Value:</button>
      <br />
      <button onClick={removeval}>Remove Value: </button>
      <p>Footer : {counter}</p>
    </>
  );
}

export default App;

