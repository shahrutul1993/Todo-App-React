import TodoItem from "./TodoItem";


function TodoList({ todos }) {
const styles = {
        todoList: {
            listStyle: "none",
            padding: 0,
            margin: "20px 0",
            maxWidth: "800px"
        },
        emptyState: {
            textAlign: "center",
            padding: "40px",
            color: "#999",
            fontSize: "18px"
        }
    };
     if (todos.length === 0) {
        return <p style={styles.emptyState}>No todos yet. Add one above! 🚀</p>;
    }
  return (
   
    <ul style={styles.todoList}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
    </ul>

  );
}

export default TodoList;