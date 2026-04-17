import { createContext, useContext, useState } from "react";
import useTodos from "../hooks/useTodos";

const TodoContext = createContext();

export function TodoProvider({children}){
  const { todos, loading,loadTodos, addTodo, deleteTodoHandler, updateTodoText, toggleComplete, setTodos } = useTodos();
  const[filter,setFilter] = useState("all");
  const[searchQuery,setSearchQuery] = useState("");

   const toggleEdit = (id) => {
    const UpdateTodos = todos.map((todo) => 
      todo.id === id ? {...todo,isEditing: !todo.isEditing} : todo)
    setTodos(UpdateTodos)
  }

  const clearCompleted = () => {
    const activeTodos = todos.filter(todo => !todo.completed);
    setTodos(activeTodos);
  }

  const filterTodos = todos.filter(todo => {
      if (filter === "active") return !todo.completed;
      if(filter === "completed") return todo.completed;
      if(searchQuery && !todo.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
  });

  
  const hasCompleted = todos.some(todo => todo.completed);
  const sortedTodos = [...filterTodos].sort((a,b) => a.completed - b.completed);
  const activeCount = todos.filter(todo => !todo.completed).length;

  return(
    <TodoContext.Provider value = {{
      todos,
      sortedTodos,
      loading,
      loadTodos,
      filter,
      setFilter,
      searchQuery,      
      setSearchQuery,
      addTodo,
      deleteTodoHandler,
      updateTodoText,
      toggleComplete,
      toggleEdit,
      clearCompleted,
      activeCount,
      hasCompleted
    }}>
        {children}
    </TodoContext.Provider>

  )
}

export function useTodoContext(){
    const context = useContext(TodoContext);
    if (!context) {
        throw new Error("useTodoContext must be used within TodoProvider");
    }
    return context;
}






export default TodoContext;