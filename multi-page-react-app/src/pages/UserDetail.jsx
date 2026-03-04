import { useParams, Link } from "react-router-dom";

const users = [
  { id: 1, name: "rasika", email: "rasika111097@gmail.com" },
  { id: 2, name: "ranjith", email: "ranjith09@gmail.com" },
  { id: 3, name: "thiru", email: "thiru09@gmail.com" },
  { id: 4, name: "gugan", email: "gugan09@gmail.com" },
  { id: 5, name: "rishmitha", email: "rishmitha09@gmail.com" }
];

function UserDetail() {
  const { id } = useParams();
  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="text-center mt-10 text-red-500">
        User Not Found
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">
        User Detail
      </h1>

      <p className="mb-2">
        <span className="font-semibold">Name:</span> {user.name}
      </p>

      <p className="mb-4">
        <span className="font-semibold">Email:</span> {user.email}
      </p>

      <Link
        to="/users"
        className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
      >
        Go Back
      </Link>
    </div>
  );
}

export default UserDetail;