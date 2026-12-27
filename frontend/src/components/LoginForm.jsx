import { useState } from "react";
import { login } from "../services/authApi";
import "./LoginForm.css";
import { Link, useNavigate } from "react-router-dom";

// Signs in a user and routes to the shelf after successful authentication.
export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const res = await login({ username, password });

    if (!res.success) {
      setError(res.err);
      return;
    }

    navigate("/home");
  }

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <header className="auth-brand">
          <span className="auth-brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <div>
            <p className="auth-brand-name">Kabinet</p>
            <p className="auth-brand-tagline">Your personal bookshelf</p>
          </div>
        </header>

        <form className="form-card" onSubmit={handleSubmit}>
          <header className="form-card-header">
            <div className="form-card-heading">
              <h1 className="form-card-title">Login to your account</h1>
              <p className="form-card-description">
                Enter your username and password to log in.
              </p>
            </div>
            <Link className="form-card-action" to="/register">
              Sign Up
            </Link>
          </header>
          <div className="form-card-content">
            {error && <p className="form-error">{error}</p>}
            <div className="form-card-fields">
              <div className="form-field">
                <label htmlFor="login-username">Username</label>
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <footer className="form-card-footer">
              <button className="form-submit" type="submit">
                Log In
              </button>
            </footer>
          </div>
        </form>
      </div>
    </main>
  );
}
