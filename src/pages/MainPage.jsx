import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MainPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div>
      <h1>Main Page</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default MainPage;