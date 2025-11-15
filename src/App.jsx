import { useEffect, useState } from "react";
import RegistrationForm from "./components/RegistrationForm";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(savedUsers);
  }, []);

  return (
    <div className="max-w-xl mx-auto p-6">
      <RegistrationForm users={users} setUsers={setUsers} />
      <UserList users={users} />
    </div>
  );
}

export default App;
