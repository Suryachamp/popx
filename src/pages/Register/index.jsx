import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const [errors, setErrors] = useState({});

  function updateField(key) {
    return (e) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: null }));
    };
  }

  function handleCreate() {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if (!form.fullName.trim()) newErrors.fullName = "this field is required";

    if (!form.phone.trim()) {
      newErrors.phone = "this field is required";
    } else if (!phoneRegex.test(form.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = "invalid phone format";
    }

    if (!form.email.trim()) {
      newErrors.email = "this field is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "invalid email format";
    }

    if (!form.password.trim()) newErrors.password = "this field is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTimeout(() => setErrors({}), 3000);
      return;
    }

    navigate("/account", {
      state: {
        userData: {
          name: form.fullName,
          email: form.email,
        }
      }
    });
  }

  return (
    <div className="screen register-screen">
      <div className="register-top">

        <h1 className="title-28">
          Create your<br />
          PopX account
        </h1>

        <div className="register-form">

          <div className="input-group">
            <span className="floating-label">Full Name<span className="asterisk">*</span></span>
            <input
              type="text"
              placeholder="Marry Doe"
              value={form.fullName}
              onChange={updateField("fullName")}
            />
            {errors.fullName && <div className="error-text">{errors.fullName}</div>}
          </div>


          <div className="input-group">
            <span className="floating-label">Phone number<span className="asterisk">*</span></span>
            <input
              type="tel"
              placeholder="Marry Doe"
              value={form.phone}
              onChange={updateField("phone")}
            />
            {errors.phone && <div className="error-text">{errors.phone}</div>}
          </div>


          <div className="input-group">
            <span className="floating-label">Email address<span className="asterisk">*</span></span>
            <input
              type="email"
              placeholder="Marry Doe"
              value={form.email}
              onChange={updateField("email")}
            />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>


          <div className="input-group">
            <span className="floating-label">Password<span className="asterisk">*</span></span>
            <input
              type="password"
              placeholder="Marry Doe"
              value={form.password}
              onChange={updateField("password")}
            />
            {errors.password && <div className="error-text">{errors.password}</div>}
          </div>


          <div className="input-group">
            <span className="floating-label reg-label-company">Company name</span>
            <input
              type="text"
              placeholder="Marry Doe"
              value={form.company}
              onChange={updateField("company")}
            />
          </div>


          <div className="agency-wrap">
            <p className="agency-question">Are you an Agency?<span className="asterisk">*</span></p>
            <div className="radio-row">
              <label className="radio-label">
                <span
                  className={`radio-circle ${form.agency === "yes" ? "radio-checked" : ""}`}
                  onClick={() => setForm((p) => ({ ...p, agency: "yes" }))}
                />
                Yes
              </label>
              <label className="radio-label">
                <span
                  className={`radio-circle ${form.agency === "no" ? "radio-checked" : ""}`}
                  onClick={() => setForm((p) => ({ ...p, agency: "no" }))}
                />
                No
              </label>
            </div>
          </div>
        </div>
      </div>


      <div className="register-footer">
        <button className="btn-purple" onClick={handleCreate}>
          Create Account
        </button>
      </div>
    </div>
  );
}
