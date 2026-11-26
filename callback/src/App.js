import React , {useState} from "react";
import "./styles.css";
import callback from "./callback";
// Parent 
export default function App(){
  const [UIcolor, setUIColor]= useState(null);

  // Our callback function 
  const getColor =(color)=>{
    setUIColor(color);

  };
  return (
    <div className="App">
    <div className="App_color_container"
    style ={{background :`${UIcolor}`}}
    ></div>
    <callback getColor={getColor}/>
    </div>
  );
}