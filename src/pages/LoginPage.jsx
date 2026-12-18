import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { isLoggedIn, login } = useAuth();

  if (isLoggedIn) {
    return <Navigate to="/users" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const value = phone.trim();

    if (value === "") {
      setError("Phone number is required");
      return;
    }
    if (!value.startsWith("+")) {
      setError("Start with a country code, e.g. +254");
      return;
    }
    if (value !== "+254712345678") {
      setError("Invalid phone number");
      return;
    }

    setError("");
    login();
    navigate("/users");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>
      <label htmlFor="phone">Phone number</label>
      <input
        id="phone"
        type="tel"
        placeholder="+254712345678"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      {error && <p>{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}

export default LoginPage;