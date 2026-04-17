
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import TodoApp from "./components/TodoApp";
import PrivateRoute from "./components/PrivateRoute";
import Signup from "./components/Signup";


function App() {

  const { isAuthenticated } = useAuth();


  return (
    <BrowserRouter>
    <Routes>  
      <Route path="/" element = {
        isAuthenticated ? <Navigate to="/todos" /> : <Navigate to="/login" />
      } />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/todos" element={
        <PrivateRoute>
          <TodoApp />
        </PrivateRoute>
      } />
    
    </Routes>
    </BrowserRouter>
  )

}

export default App;