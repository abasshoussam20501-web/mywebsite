import { useState } from "react"
function App(){
const [nom,setNom]=useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [genre, setGenre] = useState("");
const [pays, setPays] = useState("");
const [abonne, setAbonne] = useState(false);
const [commentaire, setCommentaire] = useState("");
const [nomenvoyer,setNomEnvoyer]=useState("");
const Traitment=(e)=>{e.preventDefault(nom);}

//const togglCheck=(e)=>{setCheck(e.target.checked)}

console.log("nom :", nom);
console.log("email :", email);
console.log("mot de passe :", password);
console.log("Genre :", genre);
console.log("pays :", pays);
console.log("abonne :", abonne);
console.log("commentaire :", commentaire);

return( <form>
    <label >nom: </label>
    <input type="text" name="nom" value={nom} onChange={(e)=>setNom(e.target.value)}/> <br/>

    

    <label>email:</label>
    <input type="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)}/> <br/>

    <label>Mot de passe :</label>
    <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} /> <br/>

    <label>Genre :</label>

<input type="radio" name="genre" value="homme" checked={genre==="homme"} onChange={(e) => setGenre(e.target.value)}/>homme    
<input type="radio" name="genre" value="femme" checked={genre==="femme"} onChange={(e) => setGenre(e.target.value)}/>femme <br/> 

<label>Pays :</label>
<select  value={pays}  onChange={(e) => setPays(e.target.value)} > 


<option value="Algérie">Algeria</option>
<option value="France">France</option>
<option value="qatar">Qatar</option>
</select> <br/>


<input type="checkbox" value={abonne} onChange={(e) => setAbonne(e.target.value)}/> <label>Abonne </label><br/>


<label>Commentaire :</label>
 <textarea value={commentaire} onChange={(e) => setCommentaire(e.target.value)} /> <br/>

<button type="button">envoyer</button>
<p></p>
</form>

);
}
export default App