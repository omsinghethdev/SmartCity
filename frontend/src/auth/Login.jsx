import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import AuthShell from "./AuthShell";

export default function Login() {
  const { login, isAuthenticated, role } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={role === "ADMIN" ? "/admin" : "/citizen"} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const path = await login(email, password);
      navigate(path, { replace: true });
    } catch (err) {
      setError(err.data?.detail || err.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell>
      <h1>Login</h1>
      <p>Sign in to your account</p>
      <form onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <div className="auth-footer">
        <p className="auth-link">
          No account? <Link to="/signup">Sign up</Link>
        </p>
        <p className="auth-link">
          📊 <Link to="/transparency">See how your city is performing</Link>
        </p>
      </div>
    </AuthShell>
  );
}
