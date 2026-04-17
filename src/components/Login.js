import { useState } from "react";
import { useNavigate } from "react-router-dom";
import  axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";


function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const response = await axiosInstance.post("/login", { email, password });
            
            // Use AuthContext's login function
            login(response.data.token);
            
            // Navigate using React Router (no page reload!)
            navigate("/todos");
        } catch (err) {
            // Show error to user
            setError(err.response?.data?.error || "Login failed. Please try again.");
            console.error("Login error:", err);
        } finally {
            setLoading(false);
        }
    }


    return (
        <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ 
                        display: "block", 
                        width: "100%", 
                        padding: "10px", 
                        marginBottom: "10px",
                        border: "1px solid #ccc",
                        borderRadius: "4px"
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ 
                        display: "block", 
                        width: "100%", 
                        padding: "10px", 
                        marginBottom: "10px",
                        border: "1px solid #ccc",
                        borderRadius: "4px"
                    }}
                />

                {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

                <button 
                    type="submit" 
                    disabled={loading}
                    style={{ 
                        padding: "10px 20px", 
                        cursor: loading ? "not-allowed" : "pointer",
                        backgroundColor: loading ? "#ccc" : "#007bff",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        width: "100%",
                        fontSize: "16px"
                    }}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
            <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px" }}>
    Don't have an account? <Link to="/signup">Sign Up</Link>
</p>
        </div>

    )
}

export default Login;