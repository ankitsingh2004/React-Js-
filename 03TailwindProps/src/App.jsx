import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from './component/card';

function App() {
  const [count, setCount] = useState(0);
let myObj={
  username:"Ankit Singh",
  age :20
}
let newArr =[1,2,3,4]

  return (
    <>
      <h2 className="bg-green-400 text-black padding p-4 rounded-xl mb-4">
        Tailwind test
      </h2>
       <Card username ="chaiAurCode" btnText="click me" />
       <br />
      <Card username ="Ankit" btnText ="visit me"/>
       {/* <Card/> two time come */} 
        {/* <Card channel ="chaiAuerCode" someObj ={newArr}/> */}
       
         </>
  );
}

export default App;
