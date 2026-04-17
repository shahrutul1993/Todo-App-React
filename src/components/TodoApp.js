import { useState,useEffect } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import { useTodoContext } from "../context/TodoContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


function TodoApp() {
    const[task, setTask] = useState("");
    const { logout } = useAuth();
    const navigate = useNavigate();
    const {
        todos, 
        sortedTodos, 
        activeCount, 
        hasCompleted, 
        filter, 
        setFilter,
        searchQuery, 
        setSearchQuery,
        loadTodos, 
        addTodo, 
        clearCompleted 
  } = useTodoContext();

   useEffect(() => {
    loadTodos();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  // Styles
    const styles = {
        container: {
            maxWidth: "800px",
            margin: "0 auto",
            padding: "20px",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        },
        header: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
            padding: "20px",
            backgroundColor: "#4CAF50",
            borderRadius: "12px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        },
        title: {
            margin: 0,
            color: "white",
            fontSize: "32px",
            fontWeight: "600"
        },
        logoutButton: {
            padding: "10px 20px",
            backgroundColor: "white",
            color: "#4CAF50",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "600",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            transition: "all 0.2s ease"
        },
        statsContainer: {
            display: "flex",
            gap: "15px",
            marginBottom: "20px",
            flexWrap: "wrap"
        },
        statCard: {
            flex: "1",
            minWidth: "150px",
            padding: "15px 20px",
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
            border: "2px solid #e0e0e0",
            textAlign: "center"
        },
        statNumber: {
            fontSize: "28px",
            fontWeight: "bold",
            color: "#333",
            margin: "0 0 5px 0"
        },
        statLabel: {
            fontSize: "14px",
            color: "#666",
            margin: 0
        },
        filterContainer: {
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            flexWrap: "wrap",
            alignItems: "center"
        },
        filterButton: {
            padding: "10px 20px",
            border: "2px solid #e0e0e0",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            backgroundColor: "white",
            transition: "all 0.2s ease"
        },
        filterButtonActive: {
            backgroundColor: "#4CAF50",
            color: "white",
            borderColor: "#4CAF50"
        },
        clearButton: {
            padding: "10px 20px",
            border: "2px solid #f44336",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
            backgroundColor: "white",
            color: "#f44336",
            transition: "all 0.2s ease",
            marginLeft: "auto"
        }
    };

  return(
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Todo App</h1>
        <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
      </div>

      <TodoInput 
      task={task}
      setTask={setTask}
      addTodo= {() => {
          addTodo(task);
          setTask("");
      }}
      />
      
 {/* Statistics Cards */}
            <div style={styles.statsContainer}>
                <div style={styles.statCard}>
                    <p style={styles.statNumber}>{todos.length}</p>
                    <p style={styles.statLabel}>Total Tasks</p>
                </div>
                <div style={styles.statCard}>
                    <p style={styles.statNumber}>{todos.filter(todo => todo.completed).length}</p>
                    <p style={styles.statLabel}>Completed</p>
                </div>
                <div style={styles.statCard}>
                    <p style={styles.statNumber}>{activeCount}</p>
                    <p style={styles.statLabel}>{activeCount === 1 ? "Active Task" : "Active Tasks"}</p>
                </div>
            </div>
       {/* Filter Buttons */}
            <div style={styles.filterContainer}>
                <button 
                    onClick={() => setFilter("all")}
                    style={{
                        ...styles.filterButton,
                        ...(filter === "all" ? styles.filterButtonActive : {})
                    }}
                >
                    All
                </button>
                <button 
                    onClick={() => setFilter("active")}
                    style={{
                        ...styles.filterButton,
                        ...(filter === "active" ? styles.filterButtonActive : {})
                    }}
                >
                    Active
                </button>
                <button 
                    onClick={() => setFilter("completed")}
                    style={{
                        ...styles.filterButton,
                        ...(filter === "completed" ? styles.filterButtonActive : {})
                    }}
                >
                    Completed
                </button>
                
                {hasCompleted && (
                    <button 
                        onClick={clearCompleted}
                        style={styles.clearButton}
                        onMouseOver={(e) => {
                            e.target.style.backgroundColor = "#f44336";
                            e.target.style.color = "white";
                        }}
                        onMouseOut={(e) => {
                            e.target.style.backgroundColor = "white";
                            e.target.style.color = "#f44336";
                        }}
                    >
                        Clear Completed
                    </button>
                )}
            </div>


            <input
                type="text"
                placeholder="Search todos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                    width: "100%",
                    padding: "12px 16px",
                    marginBottom: "20px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "8px",
                    fontSize: "16px",
                    outline: "none",
                    boxSizing: "border-box"
                }}
            />
      <TodoList 
        todos={sortedTodos}
        />
     
    </div>
  )
}
export default TodoApp;