import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Registry = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState({ text: "", type: "" }); // type: "success" | "error"
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async () => {
        setLoading(true);
        setMessage({ text: "", type: "" });

        try {
            const response = await fetch("http://localhost:8080/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password, email }),
            });

            const data = await response.json();

            if (!response.ok || data.status === "error") {
                throw new Error(data.message || "Registrierung fehlgeschlagen.");
            }

            setMessage({ text: "Registrierung erfolgreich!", type: "success" });

            // Weiterleitung nach kurzem Delay
            setTimeout(() => {
                navigate("/Verify");
            }, 2000);

        } catch (err) {
            setMessage({ text: err.message || "Fehler beim Registrieren. Bitte versuche es erneut.", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <h2 className="login-title">Register</h2>

                {message.text && (
                    <p className={message.type === "error" ? "error" : "success"}>
                        {message.text}
                    </p>
                )}

                <input
                    className="login-inputs"
                    type="email"
                    placeholder="E-Mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    className="login-inputs"
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    className="login-inputs"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button className="login-Button" onClick={handleRegister} disabled={loading}>
                    {loading ? "Registrierung..." : "Registrieren"}
                </button>
            </div>
        </div>
    );
};

export default Registry;
