import { useState } from "react";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 👈 CRITICAL: Tells the browser to save the session cookie
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Invalid credentials");
      }

      // Login successful, cookie is now stored in the browser automatically
      window.location.href = "/profile"; 

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "sans-serif" }}>
      <h2>Welcome Back to Aarambh Studio</h2>
      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="email" name="email" placeholder="Email" required onChange={handleChange} style={{ padding: "10px" }} />
        <input type="password" name="password" placeholder="Password" required onChange={handleChange} style={{ padding: "10px" }} />
        
        <button type="submit" disabled={loading} style={{ padding: "10px", background: "#000", color: "#fff", cursor: "pointer" }}>
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>

      <hr style={{ margin: "20px 0" }} />

      <a href="http://localhost:8080/api/auth/google" style={{ display: "block", textAlign: "center", padding: "10px", background: "#4285F4", color: "white", textDecoration: "none" }}>
        Sign in with Google
      </a>
      <p>Don't have an account? <a href="/register">Sign up</a></p>
    </div>
  );
}