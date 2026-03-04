import { Link } from "react-router-dom";

function About() {
  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        About This App
      </h1>
      <p className="text-gray-600 mb-6">
        This application demonstrates routing, navigation,
        and dynamic user pages using React Router.
      </p>

      <Link
        to="/"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Go Back Home
      </Link>
    </div>
  );
}

export default About;