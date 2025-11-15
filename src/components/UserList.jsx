function UserList({ users }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-3">Saved Users</h2>

      {users.length === 0 && <p>No users found</p>}

      {users.map((u, index) => (
        <div key={index} className="border p-3 rounded mb-3">
          <p><strong>Name:</strong> {u.name}</p>
          <p><strong>Email:</strong> {u.email}</p>
          <p><strong>Address:</strong> {u.address}</p>
          <p><strong>Phone:</strong> {u.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;
