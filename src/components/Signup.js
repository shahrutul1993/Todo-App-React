import { use, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Signup() {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();
    const handlesignup = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try{
            const response = await axiosInstance.post("/signup", { email, password });
            login(response.data.token);
            navigate("/todos");
        } catch (err) {
            setError("Signup failed. Please try again.");
        } finally {
            setLoading(false);

        }

    };

    return(
<div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
    <h2>Sign Up</h2>
    <form onSubmit={handlesignup}>
         <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ display: "block", width: "100%", padding: "10px", marginBottom: "10px", border: "1px solid #ccc", borderRadius: "4px" }}
                />
        <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ display: "block", width: "100%", padding: "10px", marginBottom: "10px", border: "1px solid #ccc", borderRadius: "4px" }}
                />
                {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}
        <button type="submit"
                    disabled={loading}
                    style={{
                        padding: "10px 20px",
                        cursor: loading ? "not-allowed" : "pointer",
                        backgroundColor: loading ? "#ccc" : "#4CAF50",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        width: "100%",
                        fontSize: "16px"
                    }}
                >
                    {loading ? "Signing up..." : "Sign Up"}
                </button>
    </form>
    <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px" }}>
                Already have an account? <Link to="/login">Login</Link>
            </p>
</div>
    );
}
export default Signup;