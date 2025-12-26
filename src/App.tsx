import { useState } from "react";
import "./App.css";
import { Counter } from "./components/Counter";
import { constans } from "./assets/constants";


function App() {
	
   const [count, setCount] = useState(0)

   const incrementBtn = () => {
	 if (count < constans.MAX_VALUE) {
		setCount(count + 1)
	 }
   }

   const resetBtn = () => {
	setCount(constans.MIN_VALUE);
   }

   return (
       <div className="App">
           <Counter
               count={count}
               increamentBtn={incrementBtn}
               resetBtn={resetBtn}
           />
       </div>
   );


}

export default App;

