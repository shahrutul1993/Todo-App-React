import { useState,useEffect } from "react";
import { fetchTodos, createTodo, updateTodo, deleteTodo } from "../api";


export default function useTodos() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);


    const loadTodos = () => {
      setLoading(true);
      return fetchTodos()
            .then(data => {
                const todoWithUIState = data.map(todo => ({ ...todo, isEditing: false }));
                console.log("API DATA:", data);
                setTodos(todoWithUIState);
            })
            .catch(err => console.error("Error loading todos:", err))
            .finally(() => setLoading(false));
    };
    

    const addTodo = (task) => {        
        return createTodo(task).then(newTodo => {
        setTodos(prev => [...prev, { ...newTodo, isEditing: false }]);
      });
    }

    const deleteTodoHandler = (id) => {
        return deleteTodo(id).then(() => {
          setTodos(prev => prev.filter(todo => todo.id !== id));
        })
      }
    
    const toggleComplete = (id,currentStatus) => {
        return updateTodo(id, { completed: !currentStatus }).then(updatedTodo => {
        setTodos(prev =>
        prev.map(todo =>
            todo.id === id
            ? { ...updatedTodo, isEditing: false }
            : todo
        )
        );
    });
    }

  const updateTodoText = (id,newText) => {
     if (!newText.trim()) return; 
     return updateTodo(id, { title: newText }).then(updatedTodo => {
      setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? { ...updatedTodo, isEditing: false }
          : todo
      )
    );
    });
  }

  return {
    todos,
    loading,
    loadTodos,
    addTodo,
    deleteTodoHandler,
    toggleComplete,
    updateTodoText,
    setTodos
  }

}