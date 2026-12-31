import { createContext, useContext } from "react";

//here we can create the Context : TodoContext
export const TodoContext= createContext({
 
    //Properties

    todos: [
        {
           id:1,
           todo : "Todo msg",
           completd : false,
        }
    ],
    //Functionalities

    //here addTodo function can pass the todo -> means todo msg :"Todo msg" from properties
    addTodo: (todo)=>{},
     updateTodo:(id, todo)=>{},
     deleteTodo:(id)=>{},

     toggleTodo:()=>{},
})


//we can create a custome useTodo hook 
export const useTodo=()=>{
   return useContext(TodoContext) // here we can return the TodoContext
}

export const TodoProvider= TodoContext.Provider 
