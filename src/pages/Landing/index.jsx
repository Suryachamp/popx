import { useNavigate } from "react-router-dom";
import "./styles.css";

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="screen landing-screen">

      <div className="landing-hero" aria-hidden="true" />


      <div className="landing-content">
        <h1 className="title-28">Welcome to PopX</h1>

        <p className="subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <div className="landing-btns">
          <button
            className="btn-purple"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>

          <button
            className="btn-ghost-purple"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
