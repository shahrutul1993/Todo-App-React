function TodoInput({task,setTask,addTodo}){
    return(
        <div>
            <input placeholder="Enter Task" value={task} onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {if (e.key == 'Enter') {
                addTodo();
                }}}>
            </input>
            <button onClick={addTodo} disabled={task.trim() === ""}>Add Task</button>
            <button onClick={() => setTask("")}>Clear Task</button>
        </div>
    )
}
export default TodoInput;