import { useState,useEffect } from "react";
import { useTodoContext } from "../context/TodoContext";
function TodoItem({todo}) {

    const {
        deleteTodoHandler, toggleComplete, toggleEdit, updateTodoText 
    } = useTodoContext();
    const [editText,setEditText] = useState(todo.title);

     useEffect(() => {
    setEditText(todo.title);
    }, [todo.title]);
  
     // Styles
    const styles = {
        todoItem: {
            display: "flex",
            alignItems: "center",
            padding: "12px 16px",
            marginBottom: "8px",
            backgroundColor: todo.completed ? "#f8f9fa" : "#ffffff",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            transition: "all 0.2s ease"
        },
        checkbox: {
            width: "20px",
            height: "20px",
            marginRight: "12px",
            cursor: "pointer",
            accentColor: "#4CAF50"
        },
        todoText: {
            flex: 1,
            fontSize: "16px",
            textDecoration: todo.completed ? "line-through" : "none",
            color: todo.completed ? "#9e9e9e" : "#333",
            transition: "all 0.2s ease"
        },
        input: {
            flex: 1,
            padding: "8px 12px",
            fontSize: "16px",
            border: "2px solid #4CAF50",
            borderRadius: "4px",
            outline: "none",
            marginRight: "8px"
        },
        button: {
            padding: "6px 12px",
            marginLeft: "6px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            transition: "all 0.2s ease"
        },
        editButton: {
            backgroundColor: "#2196F3",
            color: "white"
        },
        editButtonHover: {
            backgroundColor: "#1976D2"
        },
        saveButton: {
            backgroundColor: "#4CAF50",
            color: "white"
        },
        saveButtonDisabled: {
            backgroundColor: "#cccccc",
            cursor: "not-allowed"
        },
        cancelButton: {
            backgroundColor: "#ff9800",
            color: "white"
        },
        deleteButton: {
            backgroundColor: "#f44336",
            color: "white"
        }
    };
    return(
        <li style={styles.todoItem}>
            <input type="checkbox" checked={todo.completed} 
            onChange={() => toggleComplete(todo.id,todo.completed)}
            style={styles.checkbox}
            />

            {todo.isEditing ? (
                <>
                    <input value={editText} onChange={(e) => setEditText(e.target.value)} style={styles.input}/>
                    <button onClick={() => updateTodoText(todo.id,editText)} disabled={editText === todo.title} style={{...styles.button, ...styles.saveButton, ...(editText === todo.title ? styles.saveButtonDisabled : {})}}>Save</button>
                    <button onClick={() => toggleEdit(todo.id)} style={{...styles.button, ...styles.cancelButton}}>Cancel</button>

                </>
            ) : (
                <>
                    <span style={{ textDecoration: todo.completed ? "line-through" : "none",
                        color: todo.completed ? "gray" : "black"}}>

                        {todo.title}
                    </span>
                    <button onClick={() => toggleEdit(todo.id)}  style={{...styles.button, ...styles.editButton}}

                        onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            updateTodoText(todo.id, editText);
                        }
                        }}>Edit</button>
                </>
            )
            }
           
          <button onClick={() => deleteTodoHandler(todo.id)} style={{...styles.button, ...styles.deleteButton}}>Delete</button>
        </li>
       
    );
}

export default TodoItem;