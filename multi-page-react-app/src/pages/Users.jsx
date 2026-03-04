import { Link } from "react-router-dom";

const users = [
   { id: 1, name: "Rasika", email: "rasika111097@gmail.com" },
  { id: 2, name: "Ranjith", email: "ranjith09@gmail.com" },
  { id: 3, name: "Thiru", email: "thiru09@gmail.com" },
  { id: 4, name: "Gugan", email: "gugan09@gmail.com" },
  { id: 5, name: "Rishmitha", email: "rishmitha09@gmail.com" },
  
];

function Users() {
  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Users List
      </h1>

      <div className="grid gap-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="p-4 bg-white shadow-md rounded-lg flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold text-lg">
                {user.name}
              </h2>
              <p className="text-gray-500 text-sm">
                {user.email}
              </p>
            </div>

            <Link
              to={`/users/${user.id}`}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              View
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;