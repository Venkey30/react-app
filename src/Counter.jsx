import { useState, useEffect} from "react";

function Counter({a, s, p}){
    console.log("Counter Rendered");

    //console.log(x);

    var [count, setCountFn] = useState(a);

    function incCount(){
        //setCountFn(Date.now());
        //setCountFn("Hello");
        setCountFn(count + s);
    }


    function decCount(){
        setCountFn(count - s);
    }

    useEffect(()=>{
        console.log("Counter mounted");
    },[]);

    useEffect(()=>{
        console.log("Counter Updated");
    });
   
    return (
        <div className="border border-2 border-success p-2 m-2">
            <h1>Counter::{count}</h1>
            <button onClick={()=>{incCount()}}>Increment</button>
            <button onClick={()=>{decCount()}}>Decrement</button>

            <button onClick={()=>
                {p(count);
                }}>Alert</button>
        </div>
    );
}
export default Counter;