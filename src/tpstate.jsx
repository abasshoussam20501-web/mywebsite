import { useState } from 'react'

function Child ({Rmsg}){
    return(
    <>
    <button onClick={()=>Rmsg("Message de button 1")}>B1</button>
    <button onClick={()=>Rmsg("Message de button 2")}>B2</button>
    <button onClick={()=>Rmsg("Message de button 3")}>B3</button>
    </>
    )
}
function App(){
 const [m,setM]=useState("");  
 const  Em =(d)=>{setM(d)} ;
return(
<>
<Child Rmsg={Em}/>
<p>le message:{m}</p>
</>
)
}
export default App