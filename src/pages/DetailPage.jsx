import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUser } from "../services/api";

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    getUser(id)
      .then((data) => {
        if (!ignore) setUser(data);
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
  }, [id, reloadKey]);

  function handleRetry() {
    setLoading(true);
    setError("");
    setReloadKey((key) => key + 1);
  }

  return (
    <div className="page">
      <button className="btn btn-secondary" onClick={() => navigate("/users")}>
        ← Back to users
      </button>

      {loading && <p className="status">Loading user...</p>}

      {!loading && error && (
        <div className="error-box">
          <p className="error">{error}</p>
          <button className="btn" onClick={handleRetry}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && user && (
        <div className="detail-card">
          <h1>{user.name}</h1>
          <p className="muted">@{user.username}</p>

          <h2>Contact</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>

          <h2>Address</h2>
          <p>
            {user.address.street}, {user.address.suite}
          </p>
          <p>
            {user.address.city} {user.address.zipcode}
          </p>

          <h2>Company</h2>
          <p><strong>{user.company.name}</strong></p>
          <p className="muted">{user.company.catchPhrase}</p>
        </div>
      )}
    </div>
  );
}

export default DetailPage;                                  