
import { useState } from "react"

import img from "./assets/img.png"

function ButtonColor ({setC}){
    return(
    <>
      <button onClick={() => setC("red")}>rouge </button>
     
      <button onClick={() => setC("green")}> vert </button>
       
      <button onClick={() => setC("blue")}>  Blue </button>
      </>
      );
    }
      
    function App() {
  const [color,setC] = useState("");

  return(
    <>
    
    <ButtonColor setC={setC}/>
 
 <p style={{color:color} }>color</p>
<img src={img} alt="React Logo" width="400" height="400" />  

<img src="/img1.jpg" alt="Image publique" width="400" height="200" /> 
    </>
  )
}

export default App 
