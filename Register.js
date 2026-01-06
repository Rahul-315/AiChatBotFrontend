import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await api.post("/api/auth/register", { email, password });
            alert("Registration successful, please login.");
            navigate("/login");
        } catch {
            setError("User already exists or invalid input");
        }
    };

    return (
        <div style={styles.container}>
            <h2>Register</h2>
            {error && <div style={styles.error}>{error}</div>}
            <form onSubmit={handleRegister} style={styles.form}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
                <button type="submit" style={styles.button}>Register</button>
            </form>
        </div>
    );
};

const styles = {
    container: { maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px", textAlign: "center" },
    form: { display: "flex", flexDirection: "column" },
    input: { margin: "8px 0", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
    button: { marginTop: "10px", padding: "10px", backgroundColor: "#2563eb", color: "white", border: "none", cursor: "pointer", borderRadius: "4px" },
    error: { color: "red", marginBottom: "10px" }
};

export default Register;
