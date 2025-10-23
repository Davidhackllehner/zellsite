import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';  // Behalte das gleiche CSS bei

const Verify = () => {
    const [email, setEmail] = useState('');
    const [token, setToken] = useState('');
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleVerify = async () => {
        setMessage({ text: '', type: '' });
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8080/api/auth/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, token })
            });
            
            const data = await response.json();

            if (!response.ok) throw new Error(data.message || "Verifizierung fehlgeschlagen!");

            setMessage({ text: "Verifizierung erfolgreich!", type: "success" });
            setTimeout(() => navigate('/LoginPage'), 2000);  
        } catch (err) {
            setMessage({ text: err.message || "Fehler bei der Verifizierung.", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <h2 className="login-title">E-Mail Verifizierung</h2>  

                {message.text && (
                    <p className={message.type === "error" ? "error" : "success"}>
                        {message.text}
                    </p>
                )}

                <input
                    className="login-inputs" 
                    type="email"  
                    placeholder="E-Mail-Adresse"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    className="login-inputs"  
                    type="text"  
                    placeholder="Token"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                />
                <button
                    className="login-Button"
                    onClick={handleVerify}
                    disabled={loading}
                >
                    {loading ? "Verifizieren..." : "Verifizieren"}
                </button>
            </div>
        </div>
    );
};

export default Verify;
