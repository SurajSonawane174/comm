import { useState } from "react";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", phone: "" });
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
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 👈 CRITICAL for session cookies
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      // Registration successful and session established
      window.location.href = "/profile"; // Redirect to profile page
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "sans-serif" }}>
      <h2>Create an Account</h2>
      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} style={{ padding: "10px" }} />
        <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} style={{ padding: "10px" }} />
        <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} style={{ padding: "10px" }} />
        <input type="password" name="password" placeholder="Password" required onChange={handleChange} style={{ padding: "10px" }} />
        
        <button type="submit" disabled={loading} style={{ padding: "10px", background: "#000", color: "#fff", cursor: "pointer" }}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <hr style={{ margin: "20px 0" }} />

      {/* Google OAuth triggers a direct page navigation to your backend route */}
      <a href="http://localhost:8080/api/auth/google" style={{ display: "block", textAlign: "center", padding: "10px", background: "#4285F4", color: "white", textDecoration: "none" }}>
        Continue with Google
      </a>
      <p>Already have an account? <a href="/login">Log in</a></p>
    </div>
  );
}