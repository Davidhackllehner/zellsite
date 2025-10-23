import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import { Link } from 'react-router-dom';

const LoginPage = () => {
    const [identifier, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState({ text: '', type: '' }); // "error" oder "success"
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async () => {
        setMessage({ text: '', type: '' });
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ identifier, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login fehlgeschlagen!");
            }

            localStorage.setItem("token", data.token); // Token speichern

            setMessage({ text: "Login erfolgreich!", type: "success" });

            setTimeout(() => {
                navigate('/');
            }, 1000); // Kleine Verzögerung für Feedback
        } catch (err) {
            setMessage({ text: err.message || "Fehler bei der Anmeldung! Versuchen Sie es erneut!", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <h2 className='login-title'>Login</h2>

                {message.text && (
                    <p className={message.type === "error" ? "error" : "success"}>
                        {message.text}
                    </p>
                )}

                <input
                    className='login-inputs'
                    type="text"
                    placeholder="Username"
                    value={identifier}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    className='login-inputs'
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    className='login-Button'
                    onClick={handleLogin}
                    disabled={loading}
                >
                    {loading ? "Einloggen..." : "Login"}
                </button>
                <p className="register-link">
                    Noch kein Konto? <Link to='/Registry'>Hier registrieren</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
