import { useState } from "react";
import "./index.css";
import LandingPage from "./pages/Landing";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import AccountPage from "./pages/Account";

export default function App() {
  const [page, setPage] = useState("landing");
  const [userData, setUserData] = useState(null);

  function navigate(target, data) {
    if (data) setUserData(data);
    setPage(target);
  }

  return (
    <div className="phone-shell">
      {page === "landing"  && <LandingPage navigate={navigate} />}
      {page === "login"    && <LoginPage navigate={navigate} />}
      {page === "register" && <RegisterPage navigate={navigate} />}
      {page === "account"  && <AccountPage userData={userData} navigate={navigate} />}
    </div>
  );
}
