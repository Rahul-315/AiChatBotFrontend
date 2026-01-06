import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/chat");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      {error && <div style={styles.error}>{error}</div>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
        <button type="submit" style={styles.button}>Login</button>
      </form>
      <p>
        New user? <span onClick={() => navigate("/register")} style={styles.link}>Register here</span>
      </p>
      <p>
        <span onClick={() => navigate("/forgot-password")} style={styles.link}>Forgot Password?</span>
      </p>
    </div>
  );
};

const styles = {
  container: { maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px", textAlign: "center" },
  form: { display: "flex", flexDirection: "column" },
  input: { margin: "8px 0", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  button: { marginTop: "10px", padding: "10px", backgroundColor: "#4CAF50", color: "white", border: "none", cursor: "pointer", borderRadius: "4px" },
  error: { color: "red", marginBottom: "10px" },
  link: { color: "blue", cursor: "pointer", textDecoration: "underline" }
};

export default Login;
