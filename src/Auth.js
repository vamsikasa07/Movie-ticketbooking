import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Auth() {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setUsername("");
    setEmail("");
    setPassword("");
    setMessage("");
  }, [isRegister]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8088/api/users/login", {
        email,
        password,
      });
      setMessage(res.data);
      if (res.data === "Login successful") {
        navigate("/movies", { state: { userEmail: email } });
      }
    } catch (err) {
      console.log(err);
      setMessage("Error logging in");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8088/api/users/register", {
        username,
        email,
        password,
      });
      setMessage(res.data);
      if (res.data === "Registration successful") {
        navigate("/movies", { state: { userEmail: email } });
        setIsRegister(false);
        setUsername("");
        setPassword("");
      }
    } catch (err) {
      console.log(err);
      setMessage("Error registering user");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{isRegister ? "Register" : "User Login"}</h2>

        <form onSubmit={isRegister ? handleRegister : handleLogin} style={styles.form}>
          {isRegister && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={styles.input}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p style={styles.message}>{message}</p>

        <p
          style={styles.toggleText}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister
            ? "Already have an account? Login"
            : "Don't have an account? Register"}
        </p>

        {!isRegister && (
          <>
            <hr style={styles.divider} />
            <button
              onClick={() => navigate("/admin-login")}
              style={styles.adminButton}
            >
              Login as Admin
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
    textAlign: "center",
    width: "350px",
  },
  title: {
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
    transition: "0.3s",
  },
  button: {
    background: "#2575fc",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
  adminButton: {
    background: "#333",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%",
    transition: "0.3s",
    marginTop: "10px",
  },
  message: {
    color: "red",
    marginTop: "10px",
    minHeight: "20px",
  },
  toggleText: {
    color: "#2575fc",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "14px",
  },
  divider: {
    margin: "20px 0",
    border: "none",
    height: "1px",
    background: "#ddd",
  },
};

export default Auth;
