import { FiAlertCircle } from "react-icons/fi";

function Error({ message }) {
  return (
    <div className="max-w-md mx-auto mt-10 bg-red-100 border border-red-300 rounded-xl p-6 text-center">
      <FiAlertCircle className="text-red-600 text-5xl mx-auto mb-4" />

      <h2 className="text-xl font-bold text-red-700">
        Oops!
      </h2>

      <p className="text-red-600 mt-2">
        {message}
      </p>
    </div>
  );
}

export default Error;