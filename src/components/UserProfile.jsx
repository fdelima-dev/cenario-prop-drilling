import UserCard from "./UserCard";

function UserProfile({ user }) {
  return (
    <div>
      <h2>UserProfile</h2>
      <UserCard user={user} />
    </div>
  );
}

export default UserProfile;
