import { Link } from "react-router-dom";

function UserCard({ user }) {
  return (
    <Link to={`/users/${user.id}`} className="user-card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.company.name}</p>
    </Link>
  );
}

export default UserCard;