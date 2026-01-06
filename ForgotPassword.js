import React, { useState } from "react";
import api from "../api/axiosConfig";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [password, setPassword] = useState("");
    const [step, setStep] = useState(1);
    const [msg, setMsg] = useState("");
    const [error, setError] = useState("");

    const sendOtp = async () => {
        try {
            await api.post("/api/password/send-otp", { email });
            setStep(2);
            setError("");
        } catch {
            setError("Email not registered");
        }
    };

    const resetPassword = async () => {
        try {
            const res = await api.post("/api/password/reset", { email, otp, password });
            setMsg(res.data);
            setError("");
        } catch {
            setError("Error resetting password");
        }
    };

    return (
        <div className="container mt-5 col-md-4">
            <div className="card p-4">
                <h3 className="text-center">Reset Password</h3>
                {msg && <div className="alert alert-success">{msg}</div>}
                {error && <div className="alert alert-danger">{error}</div>}

                {step === 1 && (
                    <>
                        <input className="form-control mb-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        <button className="btn btn-warning w-100" onClick={sendOtp}>Send OTP</button>
                    </>
                )}

                {step === 2 && (
                    <>
                        <input className="form-control mb-2" placeholder="OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
                        <input className="form-control mb-3" placeholder="New Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                        <button className="btn btn-success w-100" onClick={resetPassword}>Reset Password</button>
                    </>
                )}
            </div>
        </div>
    );
};

export default ForgotPassword;
