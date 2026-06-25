import { FiStar, FiGitBranch, FiBook } from "react-icons/fi";

function DeveloperStats({ stats }) {
  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold mb-6">
        Developer Statistics
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <FiStar className="mx-auto text-yellow-500 text-4xl" />
          <h3 className="mt-4 text-gray-500">Total Stars</h3>
          <p className="text-3xl font-bold">
            {stats.totalStars}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <FiGitBranch className="mx-auto text-blue-600 text-4xl" />
          <h3 className="mt-4 text-gray-500">Total Forks</h3>
          <p className="text-3xl font-bold">
            {stats.totalForks}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <FiBook className="mx-auto text-green-600 text-4xl" />
          <h3 className="mt-4 text-gray-500">Repositories</h3>
          <p className="text-3xl font-bold">
            {stats.totalRepos}
          </p>
        </div>

      </div>
    </div>
  );
}

export default DeveloperStats;