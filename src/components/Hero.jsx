import { FiSearch, FiCode, FiBarChart2, FiGithub } from "react-icons/fi";

function Hero({ onSearch }) {
  const suggestions = ["torvalds", "gaearon", "yyx990803"];

  return (
    <div className="max-w-6xl mx-auto mt-12 px-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center">

        <FiGithub className="mx-auto text-6xl text-slate-800 mb-6" />

        <h2 className="text-3xl md:text-5xl font-bold">
          Welcome to GitHub Developer Dashboard
        </h2>

        <p className="mt-5 text-slate-600 text-base md:text-lg max-w-3xl mx-auto">
          Search and analyze GitHub developer profiles with real-time data.
          Explore repositories, developer statistics, programming languages,
          recent searches, and profile insights through a modern dashboard.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">

          <div className="bg-slate-100 rounded-xl p-5">
            <FiSearch className="mx-auto text-3xl text-blue-600" />
            <p className="mt-3 font-semibold">Profile Search</p>
          </div>

          <div className="bg-slate-100 rounded-xl p-5">
            <FiCode className="mx-auto text-3xl text-green-600" />
            <p className="mt-3 font-semibold">Repositories</p>
          </div>

          <div className="bg-slate-100 rounded-xl p-5">
            <FiBarChart2 className="mx-auto text-3xl text-orange-500" />
            <p className="mt-3 font-semibold">Statistics</p>
          </div>

          <div className="bg-slate-100 rounded-xl p-5">
            <FiGithub className="mx-auto text-3xl text-slate-800" />
            <p className="mt-3 font-semibold">Languages</p>
          </div>

        </div>

        <div className="mt-10">
          <p className="font-semibold mb-4">
            Try searching
          </p>

          <div className="flex flex-wrap justify-center gap-3">

            {suggestions.map((user) => (
              <button
                key={user}
                onClick={() => onSearch(user)}
                className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                {user}
              </button>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Hero;