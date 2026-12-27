import { useState } from "react";
import { register } from "../services/authApi";
import "./LoginForm.css";
import { Link, useNavigate } from "react-router-dom";

// Creates a user account and routes back to login after registration.
export function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    const res = await register({ username, email, password });

    if (!res.success) {
      setError(res.err);
      return;
    }

    navigate("/login");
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
              <h1 className="form-card-title">Create an account</h1>
              <p className="form-card-description">
                Enter your details to create your account.
              </p>
            </div>
            <Link className="form-card-action" to="/login">
              Log In
            </Link>
          </header>
          <div className="form-card-content">
            {error && <p className="form-error">{error}</p>}
            <div className="form-card-fields">
              <div className="form-field">
                <label htmlFor="register-username">Username</label>
                <input
                  id="register-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="register-email">Email</label>
                <input
                  id="register-email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="register-password">Password</label>
                <input
                  id="register-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <footer className="form-card-footer">
              <button className="form-submit" type="submit">
                Register
              </button>
            </footer>
          </div>
        </form>
      </div>
    </main>
  );
}
