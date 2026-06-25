function RepoList({ repos }) {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Latest Repositories
      </h2>

      <div className="grid gap-5">
        {repos.map((repo) => (
          <div
            key={repo.id}
            className="bg-white shadow-md rounded-xl p-5"
          >
            <h3 className="text-xl font-semibold text-blue-600">
              {repo.name}
            </h3>

            <p className="text-gray-600 mt-2">
              {repo.description || "No description available"}
            </p>

            <div className="flex gap-6 mt-4 text-sm text-gray-500">
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
              <span>💻 {repo.language || "N/A"}</span>
            </div>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-4 text-blue-600 hover:underline"
            >
              View Repository →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RepoList;