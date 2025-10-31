import React,{useState,useEffect} from "react";
function Hooksexample() {
    const[count, setCount]= useState(0);
    useEffect(() => {
        console.log("redered");
      }, [count]); 

return(
    <div id  = "count">
        <p>welocome to React Hooks {count}</p>
        <button onClick={()=>setCount(count+1)}>Add by 1</button>
        <button onClick={()=> setCount(count*3)}>Multiply by 3</button>

    </div>
);
} 
export default Hooksexample;