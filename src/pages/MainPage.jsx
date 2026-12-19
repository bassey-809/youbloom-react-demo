import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUsers } from "../services/api";
import UserCard from "../components/UserCard";

function MainPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let ignore = false;

    getUsers()
      .then((data) => {
        if (!ignore) setUsers(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  function handleRetry() {
    setLoading(true);
    setError("");
    setReloadKey((key) => key + 1);
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  const query = search.trim().toLowerCase();
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
  );

  return (
    <div className="page">
      <header className="header">
        <h1>Users</h1>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="search">
        <label htmlFor="search">Search users</label>
        <input
          id="search"
          className="input"
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p className="status">Loading users...</p>}

      {!loading && error && (
        <div className="error-box">
          <p className="error">{error}</p>
          <button className="btn" onClick={handleRetry}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filteredUsers.length === 0 && (
        <p className="status">No users found</p>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <div className="user-list">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MainPage;