import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// ✅ Safe dynamic base URL (Vite / CRA / Direct Render Fallback)
const getApiBaseUrl = () => {
  if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  if (typeof process !== "undefined" && process.env && process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  return "https://travel-car-2.onrender.com";
};

const API_BASE_URL = getApiBaseUrl();

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const userName = form.name.trim();
    const userEmail = form.email.trim().toLowerCase();
    const userPassword = form.password;

    // FRONTEND VALIDATION
    if (!userName || !userEmail || !userPassword) {
      alert("Register Failed: All fields are required!");
      return;
    }

    const emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(userEmail)) {
      alert("Register Failed: Invalid Email Format!");
      return;
    }

    if (userPassword.length < 6) {
      alert("Register Failed: Password must be at least 6 characters!");
      return;
    }

    try {
      setLoading(true);

      // ✅ Dynamic URL API Request
      const res = await axios.post(`${API_BASE_URL}/api/auth/register`, {
        name: userName,
        email: userEmail,
        password: userPassword,
      });

      alert(res.data?.msg || res.data?.message || "Registered Successfully! 🎉");
      navigate("/login");
    } catch (error) {
      console.error(
        "❌ REGISTER ERROR:",
        error.response?.data?.message || error.response?.data?.msg || error.message || error
      );

      alert(
        error.response?.data?.message ||
          error.response?.data?.msg ||
          "Register Failed: Backend Network Error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        ...styles.wrapper,
        backgroundImage:
          "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1000')",
      }}
    >
      <form style={styles.form} onSubmit={handleSubmit} autoComplete="off">
        <h2 style={styles.title}>Register</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
          autoComplete="off"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
          autoComplete="off"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password (min 6 chars)"
          value={form.password}
          onChange={handleChange}
          style={styles.input}
          autoComplete="new-password"
          required
        />

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Registering..." : "Submit"}
        </button>

        <p style={{ textAlign: "center", marginTop: "5px", color: "black" }}>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer", fontWeight: "bold" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

// STYLES
const styles = {
  wrapper: {
    minHeight: "100vh",
    width: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  form: {
    width: "350px",
    background: "rgba(255, 255, 255, 0.85)",
    padding: "25px",
    borderRadius: "10px",
    backdropFilter: "blur(4px)",
    boxShadow: "0px 0px 15px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: {
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #666161ff",
  },
  button: {
    padding: "12px",
    background: "#ff9800",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
};