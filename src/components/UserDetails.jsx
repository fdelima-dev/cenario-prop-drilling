import UserName from "./UserName";

function UserDetails({ user }) {
  return (
    <div>
      <h4>UserDetails</h4>
      <UserName user={user} />
    </div>
  );
}

export default UserDetails;
