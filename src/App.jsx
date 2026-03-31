import { useState } from "react";
import Assignment from "./Components/Assignment";
import Assignment2 from "./Components/Assignment2";
import Assignment3 from "./Components/Assignment3";
import Assignment4 from "./Components/Assignment4";
import Assignment5 from "./Components/Assignment5";
import Assignment6 from "./Components/Assignment6";
import Assignment7 from "./Components/Assignment7";
import Assignment8 from "./Components/Assignment8";
import Assignment9 from "./Components/Assignment9";

function App() {
  const [active, setActive] = useState("a1");

  return (
    <div>
      <button onClick={() => setActive("a1")}>
        Assignment 1
      </button>

      <button onClick={() => setActive("a2")}>
        Assignment 2
      </button>
      <button onClick={() => setActive("a3")}>
        Assignment3
      </button>
      <button onClick={() => setActive("a4")}>
        Assignment4
      </button>

<button onClick={() => setActive("a5")}>
        Assignment5
      </button>


<button onClick={() => setActive("a6")}>
        Assignment6
      </button>


<button onClick={() => setActive("a7")}>
        Assignment7
      </button>

<button onClick={() => setActive("a8")}>
        Assignment8
      </button>

<button onClick={() => setActive("a9")}>
        Assignment9
      </button>







      <hr />

      {active === "a1" && <Assignment />}
      {active === "a2" && <Assignment2 />}
      {active === "a3" && <Assignment3/>}
      {active === "a4" && <Assignment4/>}
      {active === "a5" && <Assignment5/>}
      {active === "a6" && <Assignment6/>}
       {active === "a7" && <Assignment7/>}
       {active === "a8" && <Assignment8/>}
        {active === "a9" && <Assignment9/>}
    </div>
  );
}

export default App;