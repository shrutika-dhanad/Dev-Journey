import { useState } from 'react'
import Logout from './Components/Logout';
import Login from './Components/Login';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [show, setShowed]=useState(true)

  const [para, setPara]= useState(true);

const age =17;
const isvisible=true;

return(
  <div>
{age>18 ? 
  (
    <h1>You are Eligible to vote.</h1>
  ):
  (
    <h1>You are not eligible</h1>
  )
}


{isvisible ? <h2>Hello react</h2> : <h2>Not Visible</h2>}


<button onClick={()=> setShowed(!show)}>
  show / hide
</button>
{show && <h2>hello shrutika</h2>}


<button onClick={()=>{setPara(para)}}>show</button>
{para && <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur, nesciunt.</p>}
<button onClick={()=>{setPara(!para)}}>Hide</button>


</div>
)




// if(!loggedIn){

//   return(
//     <div>
//     <h1> Login Page</h1>
//     <Login/>
//     </div>
//   )
// }
//   return(
//   <div>
//     <h1> Logout Page</h1>

// { loggedIn && <Logout/>}
//   </div>

//   )
// //   if(loggedIn){
// //   return(
// //     <Logout/>  
// //   )
// //   }else{
// //     return(
// //     <Login/>
// //     )
// //   }





}


export default App
