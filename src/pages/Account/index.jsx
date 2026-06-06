import { useLocation, useNavigate } from "react-router-dom";
import "./styles.css";


const AVATAR_URL = "https://i.pravatar.cc/150?img=47";

export default function AccountPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const userData = location.state?.userData;
  const name  = userData?.name  || "Marry Doe";
  const email = userData?.email || "Marry@Gmail.Com";

  return (
    <div className="screen account-screen">


      <div className="account-header">

        <h2 className="account-heading">Account Settings</h2>
        <svg
          className="home-icon"
          onClick={() => navigate("/")}
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="#6C25FF"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      </div>



      <div className="account-profile-block">
        <div className="avatar-container">
          <img
            className="avatar-photo"
            src={AVATAR_URL}
            alt={`${name} profile photo`}
          />

          <span className="avatar-badge" aria-label="Change profile photo">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="4" stroke="white" strokeWidth="2" />
            </svg>
          </span>
        </div>

        <div className="profile-text">

          <p className="profile-name">{name}</p>

          <p className="profile-email">{email}</p>
        </div>
      </div>


      <div className="account-bio">
        <p className="bio-text">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </div>

      <hr className="dashed-sep" />


      <div className="account-body" />

      <hr className="dashed-sep" />
    </div>
  );
}
