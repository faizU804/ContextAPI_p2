import React, { useEffect, useState } from "react";
import { TodoProvider } from "./context";
import { TodoForm, TodoItem } from "./components";




function App() {

  // we take a state that hold the value which come from context and then we hold here and change the UI

  const [todos , setTodos] = useState([])

  
      // we define the functionalites here for each function 

    const addTodo = (todo) => {
      setTodos( (prev) => [{id : Date.now() , ...todo},...prev] )
    }

    const updateTodo = (id , todo) => {
      setTodos((prev) => prev.map( (prevTodo) => (prevTodo.id === id ? todo : prevTodo) ))
    }


    const deleteTodo = (id) => {
      setTodos( (prev) => prev.filter( (todo) => todo.id !== id ) )
    }

    const toggleComplete = (id) => {

      setTodos( (prev) => prev.map( (prevTodo) => prevTodo.id === id ? {...prevTodo , completed : !prevTodo.completed} : prevTodo ) )
    
    }


    // local storage we start here know we do this in givevn below .  we use until we react use directly
    
    
    useEffect(()=> {
       const todos =  JSON.parse(localStorage.getItem("todos"))

       if(todos && todos.length > 0) 
        {
          setTodos(todos)
        } 
    } ,[])

    
    useEffect( () => {
      localStorage.setItem("todos" , JSON.stringify(todos))
    } ,[todos])




  return (
    <TodoProvider value={{todos , addTodo , deleteTodo ,updateTodo ,toggleComplete}}>
    <div className="bg-[#172842] min-h-screen py-8">
      <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
        <h1 className="text-2xl font-bold text-center mb-8 mt-2">
          Manage Your Todos
        </h1>
        <div className="mb-4">
          {/* Todo form goes here */}
          <TodoForm />
          </div>
        <div className="flex flex-wrap gap-y-3">
          {/*Loop and Add TodoItem here */}
          {todos.map( (todo) => (
            <div className="w-full" key={todo.id}>
              <TodoItem todo={todo} />
            </div>
          ) )}
        </div>
      </div>
    </div>
    </TodoProvider>
  );
}

export default App;
