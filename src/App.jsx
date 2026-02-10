import UserProfile from "./components/UserProfile";

function App() {
  const user = {
    name: "Maria",
    email: "maria@email.com"
  };

  return (
    <div>
      <h1>App</h1>
      <UserProfile user={user} />
    </div>
  );
}

export default App;