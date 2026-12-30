import  React from 'react'
// import UserContext from './UserContext';


const UserContext = React.createContext();


//we can write this into js beacuse here we can create only the context and it does not
// return any jsx
//but in UserContextProvider we can write the jsx beause it that file we retunr the jsx
//which is dispplay in ui


export default UserContext;