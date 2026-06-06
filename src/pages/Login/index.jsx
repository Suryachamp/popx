import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFilled = email.trim().length > 0 && password.trim().length > 0;

  function handleLogin() {
    if (!isFilled) return;
    navigate("/account", {
      state: {
        userData: {
          name: "Marry Doe",
          email: email,
        }
      }
    });
  }

  return (
    <div className="screen login-screen">
      <div className="login-content">

        <h1 className="title-28">
          Signin to your<br />
          PopX account
        </h1>


        <p className="subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <div className="login-form">

          <div className="input-group">
            <span className="floating-label">Email Address</span>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>


          <div className="input-group">
            <span className="floating-label login-label-alt">Password</span>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {isFilled ? (
            <button className="btn-purple login-btn" onClick={handleLogin}>
              Login
            </button>
          ) : (
            <button className="btn-disabled login-btn" disabled>
              Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
