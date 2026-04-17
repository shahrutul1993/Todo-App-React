import axiosInstance from "./api/axios";

const TODOS_PATH = "/todos";
const BASE_URL = "http://localhost:3000/todos";

export const fetchTodos = async () => {
    const {data} = await axiosInstance.get(TODOS_PATH);
    return data;
    // fetch(BASE_URL).then(res => res.json());
}



export const createTodo = async (task) =>
    {
        const {data} = await axiosInstance.post(TODOS_PATH, {
            todo: { title: task, completed: false }
        })
        return data;
    }
    // fetch(BASE_URL,{
    // method: "POST",
    // headers: {"Content-Type": "application/json"},
    // body: JSON.stringify({
    //   todo: {
    //     title: task,
    //     completed: false
    //   }
    //   })
    // })
    // .then(res =>res.json())

export const updateTodo = async (id,updates) => {
    const { data } = await axiosInstance.patch(`${TODOS_PATH}/${id}`, {
        todo: updates
    });
    return data;
}
  //   fetch(`${BASE_URL}/${id}`, {
  //   method: "PATCH",
  //   headers: {
  //     "Content-Type": "application/json"
  //   },
  //   body: JSON.stringify({
  //     todo: updates
  //   })
  // }).then(res => res.json())

export const deleteTodo = async (id) => {
    await axiosInstance.delete(`${TODOS_PATH}/${id}`);
}
    // fetch(`${BASE_URL}/${id}`,{method: "DELETE"})