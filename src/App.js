import { useState } from "react";
import "./App.css";

function App() {
 
  const[count, setCount] = useState(0);
 
  function decreaseHandler(){
   setCount(count-1);

}
  function increaseHandler(){
   setCount(count+1);
}

  function resetHandler(){
   setCount(0);
}
  return (
   <div className="w-[100vw] h-[100vh] flex justify-center items-center bg-[#344151] flex-col gap-6 ">
    <div className=" font-medium text-2xl text-white">Increment & Decrement</div>
    <div className="bg-white flex justify-center gap-12 py-3 px-6 rounded-sm text-[25px] text-[#344151]">
      
      <button onClick={decreaseHandler} className="border-r-2 text-center w-20 border-[#bfbfbf] text-5xl">
        -
      </button>
      <div className="font-bold text-5xl gap-12">
      {count}
      </div>
      <button onClick={increaseHandler} className="border-l-2 text-center w-20 border-[#bfbfbf] text-5xl">
        +
      </button>
    </div>
    <button onClick={resetHandler} className="mt-4 px-4 py-2 bg-[#0398d4] text-white rounded">
      Reset
      </button>
   </div>
  );
}

export default App;
