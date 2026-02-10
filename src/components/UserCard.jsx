import UserDetails from "./UserDetails";

function UserCard({ user }) {
  return (
    <div>
      <h3>UserCard</h3>
      <UserDetails user={user} />
    </div>
  );
}

export default UserCard;
