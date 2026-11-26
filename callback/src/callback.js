import React, {useState} from "react";
// Child 
const callback =({getColor})=>{
    const [activecolor, setActiveColor]=useState
    const handleChange =(e) =>{
        const {value} =e.target;
        setActiveColor(value);
        getColor(value);

    };
    return (
        <input 
        type="text"
        id="input"
        aria-activedescendant="label="input

onChange={handleChange}   
value={activecolor}
/>
 );
};
export default callback;
