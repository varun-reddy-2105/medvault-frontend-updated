import { useNavigate } from "react-router-dom";
import "./Homepage.css";

export default function Homepage() {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      <div className="homepage-overlay">
        <div className="homepage-content">
          <span className="homepage-badge">
            Enterprise Healthcare Platform
          </span>

          <h1>
            Secure Medical Records <br />
            for Modern Hospitals
          </h1>

          <p>
            Manage patients, doctors, appointments, prescriptions, and payments
            with enterprise-grade security and performance.
          </p>

          <div className="homepage-actions">
            <button
              className="btn-primary"
              onClick={() => navigate("/login")}
            >
              Login / Register
            </button>

            <button className="btn-secondary">
              View Features
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
